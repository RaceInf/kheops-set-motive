'use strict';
/* ==========================================================================
   api/_mail.js — l'envoi d'e-mail : Resend ou Brevo, au choix.

   Pourquoi deux services ? Parce qu'ils n'ont pas la même règle au démarrage :

     · Resend, tant qu'aucun domaine n'est vérifié, n'écrit QU'À l'adresse du
       compte : les alertes arrivent, mais une réponse à un visiteur est
       refusée. Il faut un domaine (DNS) pour aller plus loin.
     · Brevo accepte d'écrire à n'importe qui dès qu'UNE adresse d'expéditeur
       est vérifiée (un simple clic dans leur interface, pas de DNS, gratuit
       300 e-mails par jour). C'est donc le chemin le plus court pour que la
       réponse d'un visiteur lui arrive vraiment.

   Le service est choisi tout seul : BREVO_API_KEY si elle existe, sinon
   RESEND_API_KEY. MAIL_PROVIDER force l'un des deux.

   Variables d'environnement :
     BREVO_API_KEY    clé v3 de Brevo (xkeysib-…)
     RESEND_API_KEY   clé de l'API Resend (re_…)
     MAIL_PROVIDER    « brevo » ou « resend » pour forcer
     CONTACT_EMAIL    l'adresse qui reçoit les alertes (une ou plusieurs,
                      séparées par une virgule)
     MAIL_FROM        l'expéditeur affiché (« Kheops Set <kheopset@gmail.com> »)
     MAIL_API_URL / BREVO_API_URL   surchargeables, pour les tests
     CONTACT_WEBHOOK_URL            facultatif : reçoit chaque message en JSON
   ========================================================================== */

const DESTINATAIRES = () => String(process.env.CONTACT_EMAIL || 'kheopset@gmail.com')
  .split(/[,;\s]+/).map((x) => x.trim()).filter((x) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(x));
const DESTINATAIRE = () => DESTINATAIRES()[0] || 'kheopset@gmail.com';

const fournisseur = () => {
  const force = String(process.env.MAIL_PROVIDER || '').trim().toLowerCase();
  if (force === 'brevo' && process.env.BREVO_API_KEY) return 'brevo';
  if (force === 'resend' && process.env.RESEND_API_KEY) return 'resend';
  if (process.env.BREVO_API_KEY) return 'brevo';
  if (process.env.RESEND_API_KEY) return 'resend';
  return null;
};

const configure = () => !!fournisseur();

/* L'expéditeur par défaut dépend du service : Brevo exige une adresse vérifiée
   chez lui (l'adresse de réception est le choix naturel), Resend fournit la
   sienne en attendant un domaine. */
const EXPEDITEUR = () => {
  const force = String(process.env.MAIL_FROM || '').trim();
  if (force) return force;
  return fournisseur() === 'brevo'
    ? 'Kheops Set <' + DESTINATAIRE() + '>'
    : 'Kheops Set <onboarding@resend.dev>';
};

/* « Nom <adresse> » → { name, email } ; accepte aussi une adresse seule. */
function decoupeAdresse(t) {
  const s = String(t || '').trim();
  const m = s.match(/^\s*(.*?)\s*<\s*([^>\s]+)\s*>\s*$/);
  if (m) return { name: (m[1] || '').replace(/^["']|["']$/g, '') || 'Kheops Set', email: m[2] };
  return { name: 'Kheops Set', email: s };
}

/* Peut-on écrire à un visiteur (donc lui répondre) ? Resend sans domaine non.
   Brevo : oui, si l'adresse d'expéditeur est vérifiée chez lui — on le saura
   au premier envoi, et l'erreur sera dite en clair. */
const peutEcrireAuxVisiteurs = () => {
  const f = fournisseur();
  if (!f) return false;
  if (f === 'brevo') return true;
  return !/resend\.dev/i.test(EXPEDITEUR());
};

/* Où ouvrir le tableau de bord depuis un e-mail. */
const TABLEAU = () => {
  const hote = String(process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'kheops-set-raceinferieure-3364s-projects.vercel.app').replace(/^https?:\/\//, '');
  return 'https://' + hote + '/admin#/messages';
};

const echappe = (t) => String(t == null ? '' : t)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/* Chaque service refuse pour ses propres raisons ; on explique quoi faire. */
function explique(raison, statut) {
  const r = String(raison || '');
  const f = fournisseur();
  /* les refus qui ont leur propre explication passent avant le code HTTP :
     Resend répond 403 aussi bien pour une adresse de test que pour une clé
     invalide, et les deux n'appellent pas la même correction. */
  if (/testing emails|own email address/i.test(r)) {
    return 'Resend n’accepte, sans domaine vérifié, que les envois vers l’adresse du compte Resend. Pour écrire aux visiteurs, le plus court est d’ajouter une clé Brevo (BREVO_API_KEY) et de valider une adresse d’expéditeur chez Brevo : gratuit, sans domaine.';
  }
  if (/sender|from.*(invalid|not allowed)|e-mail.*not valid|not verified/i.test(r)) {
    return f === 'brevo'
      ? 'L’adresse d’expéditeur n’est pas encore validée chez Brevo. Ouvrez Brevo → Senders & Domains → Senders, ajoutez ' + decoupeAdresse(EXPEDITEUR()).email + ' et cliquez sur le lien reçu par e-mail. Aucun domaine n’est nécessaire.'
      : 'Le domaine de MAIL_FROM n’est pas encore vérifié chez Resend. Vérifiez-le (DNS), ou passez à Brevo (BREVO_API_KEY) qui accepte une simple adresse vérifiée.';
  }
  if (/rate limit|too many|quota|limit exceeded|credit/i.test(r)) {
    return 'Trop d’e-mails d’un coup, ou crédit épuisé : le service limite le débit. Réessayez dans une minute.';
  }
  if (statut === 401 || statut === 403 || /api key|unauthorized|authentication|invalid key|key not found/i.test(r)) {
    return f === 'brevo'
      ? 'La clé BREVO_API_KEY est refusée. Vérifiez qu’elle est complète (elle commence par xkeysib-), qu’elle est bien posée sur l’environnement Production, puis redéployez.'
      : 'La clé RESEND_API_KEY est refusée. Vérifiez qu’elle est complète (elle commence par re_) et qu’elle est bien posée sur l’environnement Production, puis redéployez.';
  }
  if (statut >= 500) return 'Le service d’e-mail est momentanément indisponible. Réessayez plus tard ; le message reste dans le tableau de bord.';
  return 'Le service d’e-mail a refusé l’envoi : ' + (r || 'raison inconnue') + '. Le message reste dans le tableau de bord, rien n’est perdu.';
}

/* ---------- les deux envois ---------- */
async function envoieResend({ a, sujet, texte, html, repondreA }) {
  const api = String(process.env.MAIL_API_URL || 'https://api.resend.com').replace(/\/+$/, '');
  const corps = {
    from: EXPEDITEUR(),
    to: Array.isArray(a) ? a : [a],
    subject: String(sujet || '').slice(0, 180),
    text: String(texte || '').slice(0, 8000),
  };
  if (html) corps.html = String(html).slice(0, 20000);
  if (repondreA) corps.reply_to = String(repondreA).slice(0, 160);
  const r = await fetch(api + '/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(corps),
    signal: AbortSignal.timeout(9000),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok) {
    const raison = (j && (j.message || j.name)) || ('http_' + r.status);
    console.log('[mail/resend] refusé : ' + raison);
    return { envoye: false, raison: String(raison).slice(0, 200), statut: r.status, explication: explique(raison, r.status) };
  }
  return { envoye: true, id: (j && j.id) || null, fournisseur: 'resend' };
}

async function envoieBrevo({ a, sujet, texte, html, repondreA }) {
  const api = String(process.env.BREVO_API_URL || 'https://api.brevo.com').replace(/\/+$/, '');
  const exp = decoupeAdresse(EXPEDITEUR());
  const corps = {
    sender: { name: exp.name, email: exp.email },
    to: (Array.isArray(a) ? a : [a]).filter(Boolean).map((x) => ({ email: String(x) })),
    subject: String(sujet || '').slice(0, 180),
    textContent: String(texte || '').slice(0, 8000),
  };
  const h = html ? String(html).slice(0, 20000) : null;
  if (h) corps.htmlContent = h;
  if (repondreA) corps.replyTo = { email: String(repondreA).slice(0, 160) };
  const r = await fetch(api + '/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(corps),
    signal: AbortSignal.timeout(9000),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok) {
    const raison = (j && (j.message || j.code)) || ('http_' + r.status);
    console.log('[mail/brevo] refusé : ' + raison);
    return { envoye: false, raison: String(raison).slice(0, 200), statut: r.status, explication: explique(raison, r.status) };
  }
  return { envoye: true, id: (j && j.messageId) || null, fournisseur: 'brevo' };
}

async function envoie(courriel) {
  const f = fournisseur();
  if (!f) {
    return {
      envoye: false,
      raison: 'cle_absente',
      explication: 'Aucun service d’e-mail n’est branché : ajoutez BREVO_API_KEY (le plus simple, gratuit, une adresse vérifiée suffit) ou RESEND_API_KEY dans Vercel → Production, puis redéployez.',
    };
  }
  try {
    return f === 'brevo' ? await envoieBrevo(courriel) : await envoieResend(courriel);
  } catch (e) {
    console.log('[mail] injoignable : ' + (e && e.message));
    return { envoye: false, raison: 'injoignable', explication: 'La connexion au service d’e-mail a échoué (réseau ou délai). Le message reste dans le tableau de bord.' };
  }
}

/* L'alerte qui part quand un visiteur écrit depuis la page Contact. */
async function alerteMessage(message, reglages) {
  const sujet = '[Kheops Set] ' + (message.sujet || 'Nouveau message') + ' — ' + (message.nom || message.email || '');
  const texte = [
    'Nouveau message depuis la page Contact.',
    '',
    'Nom    : ' + (message.nom || '—'),
    'Email  : ' + (message.email || '—'),
    'Sujet  : ' + (message.sujet || '—'),
    'Reçu   : ' + new Date(message.date || Date.now()).toLocaleString('fr-FR'),
    '',
    '---',
    message.texte || '',
    '---',
    '',
    'POUR RÉPONDRE, deux chemins :',
    '  · répondez directement à cet e-mail — il part vers ' + (message.email || 'le visiteur') + ' ;',
    '  · ou ouvrez le tableau de bord → Messages : la réponse y reste notée.',
    '',
    'Tableau de bord : ' + TABLEAU(),
  ].join('\n');
  const html = '<div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.6;color:#14110a">' +
    '<p style="margin:0 0 14px"><b>Nouveau message</b> depuis la page Contact.</p>' +
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 16px">' +
    [['Nom', message.nom], ['Email', message.email], ['Sujet', message.sujet], ['Reçu', new Date(message.date || Date.now()).toLocaleString('fr-FR')]]
      .map((l) => '<tr><td style="padding:2px 14px 2px 0;color:#6b6a63">' + l[0] + '</td><td style="padding:2px 0"><b>' + echappe(l[1] || '—') + '</b></td></tr>').join('') +
    '</table><div style="border-left:3px solid #b8912f;padding:2px 0 2px 14px;white-space:pre-wrap">' + echappe(message.texte || '') + '</div>' +
    '<div style="margin:20px 0 0;padding:14px 16px;background:#f7f3e8;border-radius:10px">' +
    '<p style="margin:0 0 6px"><b>Pour répondre</b></p>' +
    '<p style="margin:0;color:#4a463b">Répondez directement à cet e-mail : il part vers ' + echappe(message.email || 'le visiteur') +
    '. Ou ouvrez <a href="' + TABLEAU() + '" style="color:#8a6a18">le tableau de bord → Messages</a> pour garder la conversation notée ici.</p></div></div>';
  const r = await envoie({ a: DESTINATAIRES(), sujet, texte, html, repondreA: message.email || undefined });
  await webhook(message, 'message');
  return r;
}

/* L'accusé de réception, si le propriétaire l'a activé. */
async function accuse(message, reglages) {
  if (!configure() || !message.email) return { envoye: false, raison: 'desactive' };
  const nom = (reglages && reglages.nom) || 'Kheops Set';
  const texte = [
    'Bonjour ' + (message.nom || '') + ',',
    '',
    'Votre message est bien arrivé. Je vous réponds sous 24 heures.',
    '',
    '— ' + nom,
    '',
    'Votre message :',
    message.texte || '',
  ].join('\n');
  return envoie({ a: message.email, sujet: 'Votre message est bien arrivé — ' + nom, texte, repondreA: (reglages && reglages.emailReponse) || DESTINATAIRE() });
}

/* La réponse écrite depuis le tableau de bord. */
async function reponse(message, texte, reglages) {
  const nom = (reglages && reglages.nom) || 'Kheops Set';
  const signature = (reglages && reglages.signature) ? '\n\n' + reglages.signature : '';
  return envoie({
    a: message.email,
    sujet: 'Re : ' + (message.sujet || 'votre message'),
    texte: texte + signature + '\n\n— ' + nom,
    repondreA: (reglages && reglages.emailReponse) || DESTINATAIRE(),
  });
}

/* Un e-mail de test : on vérifie la clé et l'adresse de réception tout de suite. */
async function test(a) {
  const destinataire = String(a || DESTINATAIRE()).trim() || DESTINATAIRE();
  const texte = [
    'Ceci est un test envoyé depuis le tableau de bord Kheops Set.',
    '',
    'Si vous lisez ce message, les alertes du formulaire de contact arriveront',
    'sur cette adresse : ' + destinataire + '.',
    '',
    'Service : ' + (fournisseur() || 'aucun'),
    'Expéditeur affiché : ' + EXPEDITEUR(),
    '',
    'Tableau de bord : ' + TABLEAU(),
  ].join('\n');
  const html = '<div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.6;color:#14110a">' +
    '<p style="margin:0 0 12px"><b>Tout fonctionne.</b> Ce test est bien arrivé jusqu’à cette boîte.</p>' +
    '<p style="margin:0 0 12px;color:#4a463b">Les messages du formulaire de contact arriveront ici, avec le contenu complet et l’adresse du visiteur dans « Répondre à ».</p>' +
    '<p style="margin:0;color:#6b6a63;font-size:13px">Service : ' + echappe(fournisseur() || 'aucun') + ' · Expéditeur : ' + echappe(EXPEDITEUR()) +
    ' · <a href="' + TABLEAU() + '" style="color:#8a6a18">ouvrir le tableau de bord</a></p></div>';
  const r = await envoie({ a: destinataire, sujet: '[Kheops Set] Test de l’alerte e-mail', texte, html });
  return Object.assign({ destinataire, expediteur: EXPEDITEUR(), fournisseur: fournisseur() }, r);
}

/* Un webhook facultatif : Slack, Zapier, Google Sheets… */
async function webhook(message, type) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return false;
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, message }),
      signal: AbortSignal.timeout(6000),
    });
    return r.ok;
  } catch (e) { return false; }
}

module.exports = {
  configure, envoie, alerteMessage, accuse, reponse, webhook, test,
  DESTINATAIRE, DESTINATAIRES, EXPEDITEUR, TABLEAU,
  fournisseur, peutEcrireAuxVisiteurs, decoupeAdresse,
};
