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

const DESTINATAIRE = () => String(process.env.CONTACT_EMAIL || 'kheopset@gmail.com').trim();
const EXPEDITEUR = () => String(process.env.MAIL_FROM || 'Kheops Set <onboarding@resend.dev>').trim();
const API = () => String(process.env.MAIL_API_URL || 'https://api.resend.com').replace(/\/+$/, '');

const configure = () => !!process.env.RESEND_API_KEY;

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
      return { envoye: false, raison: String(raison).slice(0, 200), statut: r.status };
    }
    return { envoye: true, id: (j && j.id) || null };
  } catch (e) {
    console.log('[mail] injoignable : ' + (e && e.message));
    return { envoye: false, raison: 'injoignable' };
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
    'Répondre : ' + ((reglages && reglages.emailReponse) || DESTINATAIRE()) + ' depuis le tableau de bord',
    '(onglet « Messages »).',
  ].join('\n');
  const html = '<div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.6;color:#14110a">' +
    '<p style="margin:0 0 14px"><b>Nouveau message</b> depuis la page Contact.</p>' +
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 16px">' +
    [['Nom', message.nom], ['Email', message.email], ['Sujet', message.sujet], ['Reçu', new Date(message.date || Date.now()).toLocaleString('fr-FR')]]
      .map((l) => '<tr><td style="padding:2px 14px 2px 0;color:#6b6a63">' + l[0] + '</td><td style="padding:2px 0"><b>' + echappe(l[1] || '—') + '</b></td></tr>').join('') +
    '</table><div style="border-left:3px solid #b8912f;padding:2px 0 2px 14px;white-space:pre-wrap">' + echappe(message.texte || '') + '</div>' +
    '<p style="margin:18px 0 0;color:#6b6a63;font-size:13px">Ouvrez le tableau de bord → <b>Messages</b> pour répondre.</p></div>';
  const r = await envoie({ a: DESTINATAIRE(), sujet, texte, html, repondreA: message.email || undefined });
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

module.exports = { configure, envoie, alerteMessage, accuse, reponse, webhook, DESTINATAIRE };
