'use strict';
/* ==========================================================================
   api/contact.js — le formulaire de contact du site.

   Jusqu'ici, le formulaire ouvrait la messagerie du visiteur (mailto) : rien
   n'était conservé, et un visiteur sans logiciel de messagerie n'avait aucun
   moyen de vous joindre. Maintenant :

     POST /api/contact  { nom, mail, sujet, msg }

   → le message est enregistré dans la boîte de réception du tableau de bord,
     toujours, même sans aucun réglage ;
   → une alerte part par e-mail si RESEND_API_KEY est posée (et un accusé de
     réception au visiteur si vous l'avez activé) ;
   → un webhook facultatif (CONTACT_WEBHOOK_URL) peut aussi le recevoir.

   Aucune donnée n'est renvoyée au visiteur en dehors de l'accusé : pas de
   relecture, pas d'identifiant exploitable.
   ========================================================================== */

const store = require('./_store');
const mail = require('./_mail');

function json(res, code, data) {
  const corps = JSON.stringify(data);
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Length', Buffer.byteLength(corps));
  res.end(corps);
}

async function lireCorps(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const txt = typeof req.body === 'string' ? req.body : '';
  if (txt) { try { return JSON.parse(txt); } catch { return {}; } }
  return await new Promise((resolve) => {
    let brut = '';
    let taille = 0;
    req.on('data', (c) => {
      taille += c.length;
      if (taille > 24 * 1024) { req.destroy(); resolve({}); return; }
      brut += c;
    });
    req.on('end', () => { try { resolve(brut ? JSON.parse(brut) : {}); } catch { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

const nettoie = (t, max) => String(t == null ? '' : t).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);

function ipDe(req) {
  const h = req.headers || {};
  return String(h['x-forwarded-for'] || h['x-real-ip'] || (req.socket && req.socket.remoteAddress) || '').split(',')[0].trim();
}

/* Cinq messages par heure et par IP : de quoi écrire, pas de quoi marteler. */
async function tropDeMessages(req) {
  if (!store.disponible()) return false;
  const ip = ipDe(req) || 'inconnu';
  const heure = new Date().toISOString().slice(0, 13);
  const cle = 'kh:contact:' + heure + ':' + ip.replace(/[^0-9a-f.:]/gi, '').slice(0, 45);
  try {
    const n = await store.cmd('INCR', cle);
    await store.cmd('EXPIRE', cle, 3600);
    return Number(n) > 5;
  } catch (e) { return false; }
}

module.exports = async function contact(req, res) {
  if ((req.method || 'POST') !== 'POST') return json(res, 405, { ok: false, error: 'Méthode non autorisée.' });

  const corps = await lireCorps(req);

  /* un champ caché que seul un robot remplit */
  if (String(corps.site || corps.website || '').trim()) return json(res, 200, { ok: true, discret: true });

  const nom = nettoie(corps.nom, 80);
  const email = nettoie(corps.mail || corps.email, 160);
  const sujet = nettoie(corps.sujet, 80) || 'Une question';
  const texte = nettoie(corps.msg || corps.message, 4000);

  if (nom.length < 2) return json(res, 400, { ok: false, error: 'Indiquez votre nom (deux lettres au moins).', champ: 'nom' });
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return json(res, 400, { ok: false, error: 'Cette adresse e-mail ne semble pas valide.', champ: 'mail' });
  if (texte.length < 10) return json(res, 400, { ok: false, error: 'Écrivez au moins une phrase (dix caractères).', champ: 'msg' });

  if (await tropDeMessages(req)) {
    return json(res, 429, { ok: false, error: 'Trop de messages envoyés d’affilée. Réessayez dans une heure, ou écrivez sur WhatsApp.', code: 'trop' });
  }

  let message;
  try {
    message = await store.ajouteMessage({ nom, email, sujet, texte, ip: null, page: nettoie(corps.page, 120) || '/contact' });
  } catch (e) {
    console.log('[contact] enregistrement impossible : ' + (e && e.message));
    return json(res, 503, {
      ok: false,
      error: 'Le message n’a pas pu être enregistré. Écrivez directement à ' + mail.DESTINATAIRE() + ' ou sur WhatsApp au +237 654 172 703.',
      code: 'stockage',
    });
  }

  const reglages = await store.lireReglages().catch(() => null);
  let alerte = { envoye: false, raison: 'non_tente' };
  try { alerte = await mail.alerteMessage(message, reglages); } catch (e) { alerte = { envoye: false, raison: 'erreur' }; }
  if (reglages && reglages.accuserReception) {
    try { await mail.accuse(message, reglages); } catch (e) { /* un accusé raté ne casse rien */ }
  }

  return json(res, 200, {
    ok: true,
    recu: true,
    id: message.id,
    email: { envoye: !!alerte.envoye, raison: alerte.raison || null },
    message: 'Message reçu. Réponse sous 24 heures.',
  });
};
