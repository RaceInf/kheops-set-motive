'use strict';
/* ==========================================================================
   api/_mail.js — l'envoi d'e-mail, avec un seul service : Resend.

   Rien n'est obligatoire : sans clé, les messages restent dans la boîte de
   réception du tableau de bord et l'on peut répondre depuis sa propre
   messagerie. Avec une clé, chaque message déclenche une alerte et chaque
   réponse part directement du tableau de bord.

   Variables d'environnement :
     RESEND_API_KEY   clé de l'API Resend (re_…)
     CONTACT_EMAIL    l'adresse qui reçoit les alertes    (défaut kheopset@gmail.com)
     MAIL_FROM        l'expéditeur affiché                (défaut « Kheops Set <onboarding@resend.dev> »)
     MAIL_API_URL     l'adresse de l'API  (surchargeable pour les tests)
     CONTACT_WEBHOOK_URL  facultatif : reçoit aussi chaque message en JSON
   ========================================================================== */

/* CONTACT_EMAIL accepte plusieurs adresses séparées par une virgule : pratique
   quand on veut l'alerte sur deux boîtes (une fois un domaine vérifié, Resend
   n'accepte plus qu'une seule adresse tant qu'il ne l'est pas). */
const DESTINATAIRES = () => String(process.env.CONTACT_EMAIL || 'kheopset@gmail.com')
  .split(/[,;\s]+/).map((x) => x.trim()).filter((x) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(x));
const DESTINATAIRE = () => DESTINATAIRES()[0] || 'kheopset@gmail.com';
const EXPEDITEUR = () => String(process.env.MAIL_FROM || 'Kheops Set <onboarding@resend.dev>').trim();
const API = () => String(process.env.MAIL_API_URL || 'https://api.resend.com').replace(/\/+$/, '');

const configure = () => !!process.env.RESEND_API_KEY;

/* Où ouvrir le tableau de bord depuis un e-mail. Vercel donne l'adresse du
   projet ; on retombe sur l'adresse publique connue. */
const TABLEAU = () => {
  const hote = String(process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'kheops-set-raceinferieure-3364s-projects.vercel.app').replace(/^https?:\/\//, '');
  return 'https://' + hote + '/admin#/messages';
};

/* Resend refuse pour trois raisons qui n'ont rien à voir ; on explique quoi faire. */
function explique(raison, statut) {
  const r = String(raison || '');
  if (statut === 401 || /api key is invalid|missing api key|unauthorized/i.test(r)) {
    return 'La clé RESEND_API_KEY est refusée. Vérifiez qu’elle est complète (elle commence par re_) et qu’elle est bien posée sur l’environnement Production, puis redéployez.';
  }
  if (/testing emails|own email address|verify a domain/i.test(r)) {
    return 'Resend n’accepte, sans domaine vérifié, que les envois vers l’adresse du compte Resend. L’alerte doit donc partir vers cette adresse-là : mettez-la dans CONTACT_EMAIL. Pour écrire aux visiteurs, vérifiez un domaine chez Resend et mettez MAIL_FROM sur ce domaine.';
  }
  if (/domain is not verified|not verified/i.test(r)) {
    return 'Le domaine de MAIL_FROM n’est pas encore vérifié chez Resend. Vérifiez-le (DNS), ou laissez MAIL_FROM vide : les alertes partiront quand même.';
  }
  if (/rate limit|too many/i.test(r)) {
    return 'Trop d’e-mails d’un coup : Resend limite le débit. Réessayez dans une minute.';
  }
  if (statut >= 500) return 'Resend est momentanément indisponible. Réessayez plus tard ; le message reste dans le tableau de bord.';
  return 'Resend a refusé l’envoi : ' + (r || 'raison inconnue') + '. Le message reste dans le tableau de bord, rien n’est perdu.';
}

const echappe = (t) => String(t == null ? '' : t)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

async function envoie({ a, sujet, texte, html, repondreA }) {
  if (!configure()) return { envoye: false, raison: 'cle_absente' };
  const corps = {
    from: EXPEDITEUR(),
    to: Array.isArray(a) ? a : [a],
    subject: String(sujet || '').slice(0, 180),
    text: String(texte || '').slice(0, 8000),
  };
  if (html) corps.html = String(html).slice(0, 20000);
  if (repondreA) corps.reply_to = String(repondreA).slice(0, 160);
  try {
    const r = await fetch(API() + '/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(corps),
      signal: AbortSignal.timeout(9000),
    });
    const j = await r.json().catch(() => null);
    if (!r.ok) {
      const raison = (j && (j.message || j.name)) || ('http_' + r.status);
      console.log('[mail] refusé : ' + raison);
      return {
        envoye: false,
        raison: String(raison).slice(0, 200),
        statut: r.status,
        explication: explique(raison, r.status),
      };
    }
    return { envoye: true, id: (j && j.id) || null };
  } catch (e) {
    console.log('[mail] injoignable : ' + (e && e.message));
    return { envoye: false, raison: 'injoignable', explication: 'La connexion à Resend a échoué (réseau ou délai). Le message reste dans le tableau de bord.' };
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

/* Un e-mail de test : on vérifie la clé et l'adresse de réception tout de suite,
   sans attendre qu'un visiteur écrive. */
async function test(a) {
  const destinataire = String(a || DESTINATAIRE()).trim() || DESTINATAIRE();
  const texte = [
    'Ceci est un test envoyé depuis le tableau de bord Kheops Set.',
    '',
    'Si vous lisez ce message, les alertes du formulaire de contact arriveront',
    'sur cette adresse : ' + destinataire + '.',
    '',
    'Expéditeur affiché : ' + EXPEDITEUR(),
    'Répondre à : la personne qui a écrit (sur les vrais messages)',
    '',
    'Tableau de bord : ' + TABLEAU(),
  ].join('\n');
  const html = '<div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.6;color:#14110a">' +
    '<p style="margin:0 0 12px"><b>Tout fonctionne.</b> Ce test est bien arrivé de Resend jusqu’à cette boîte.</p>' +
    '<p style="margin:0 0 12px;color:#4a463b">Les messages du formulaire de contact arriveront ici, avec le contenu complet et l’adresse du visiteur dans « Répondre à ».</p>' +
    '<p style="margin:0;color:#6b6a63;font-size:13px">Expéditeur : ' + echappe(EXPEDITEUR()) + ' · <a href="' + TABLEAU() + '" style="color:#8a6a18">ouvrir le tableau de bord</a></p></div>';
  const r = await envoie({ a: destinataire, sujet: '[Kheops Set] Test de l’alerte e-mail', texte, html });
  return Object.assign({ destinataire, expediteur: EXPEDITEUR() }, r);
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

module.exports = { configure, envoie, alerteMessage, accuse, reponse, webhook, test, DESTINATAIRE, DESTINATAIRES, EXPEDITEUR, TABLEAU };
