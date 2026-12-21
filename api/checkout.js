'use strict';
/* ==========================================================================
   POST /api/checkout  { product, first_name, last_name, email, phone? }

   Appelé par le formulaire de la page « Commande ».
   Réponse : { step, checkout_url?, purchase_id? }
     step = payment | completed | already_purchased
   Le navigateur fait ensuite location.assign(checkout_url).
   ========================================================================== */

const { cfg, json, readRaw, createCheckout, fail } = require('./_chariow');

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

module.exports = async function checkout(req, res) {
  if ((req.method || 'POST') !== 'POST') {
    return json(res, 405, { error: 'Méthode non autorisée.' }, { Allow: 'POST' });
  }

  let body = req.body;
  if (!body || typeof body === 'string' || Buffer.isBuffer(body)) {
    try {
      const raw = await readRaw(req);
      body = raw.length ? JSON.parse(raw.toString('utf8')) : {};
    } catch {
      return json(res, 400, { error: 'Requête illisible.' });
    }
  }
  if (!body || typeof body !== 'object') return json(res, 400, { error: 'Requête illisible.' });

  const product = String(body.product || '').trim();
  const first = String(body.first_name || '').trim();
  const last = String(body.last_name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();

  /* Ce que Chariow exige pour créer une session : prénom, nom, email et
     téléphone (number + country_code). On le vérifie ici, avec un message
     qui dit exactement quoi corriger et quel champ remettre en avant. */
  if (!cfg.has(product)) {
    return json(res, 400, { error: 'Livre introuvable. Retourne à la boutique pour choisir ton guide.', field: '' });
  }
  if (!first) return json(res, 400, { error: 'Indique ton prénom.', field: 'first_name' });
  if (first.length > 50) return json(res, 400, { error: 'Ton prénom est trop long (50 caractères maximum).', field: 'first_name' });
  if (!last) return json(res, 400, { error: 'Indique ton nom.', field: 'last_name' });
  if (last.length > 50) return json(res, 400, { error: 'Ton nom est trop long (50 caractères maximum).', field: 'last_name' });
  if (!email) return json(res, 400, { error: 'Indique ton adresse email : le guide arrive à cette adresse.', field: 'email' });
  if (!EMAIL.test(email) || email.length > 160) {
    return json(res, 400, { error: "Cette adresse email n'est pas valide (exemple : nom@domaine.com).", field: 'email' });
  }
  const digits = phone.replace(/\D/g, '');
  if (!digits) return json(res, 400, { error: 'Indique ton numéro de téléphone : Chariow en a besoin pour la commande.', field: 'phone' });
  if (digits.length < 6 || digits.length > 15) {
    return json(res, 400, { error: 'Ce numéro de téléphone ne semble pas complet (6 à 15 chiffres).', field: 'phone' });
  }

  /* Pas de clé / pas d'identifiant produit ? Si un lien de paiement direct
     existe, on y va quand même : l'acheteur ne doit jamais rester bloqué. */
  if (!cfg.apiKey || !cfg.products[product].id) {
    const link = cfg.products[product].link;
    if (link) return json(res, 200, { step: 'direct', checkout_url: link });
    return json(res, 503, {
      error: 'Le paiement est en cours de configuration. Réessaie bientôt.',
      code: 'not_configured',
    });
  }

  try {
    const out = await createCheckout({
      product, first_name: first, last_name: last, email, phone,
      country_code: String(body.country_code || 'CM'),
      origin: String(body.origin || 'commande').slice(0, 40),
      ip: clientIp(req),
    });

    if (out.step === 'payment') {
      if (!out.url) return json(res, 502, { error: 'Lien de paiement indisponible.' });
      let u;
      try { u = new URL(out.url); } catch { return json(res, 502, { error: 'Lien de paiement indisponible.' }); }
      if (u.protocol !== 'https:') return json(res, 502, { error: 'Lien de paiement invalide.' });
      return json(res, 200, { step: out.step, checkout_url: u.href, purchase_id: out.purchaseId || undefined });
    }

    if (out.step === 'completed' || out.step === 'already_purchased') {
      return json(res, 200, { step: out.step, purchase_id: out.purchaseId || undefined });
    }

    return json(res, 502, { error: 'Réponse inattendue de Chariow. Écris-nous sur WhatsApp.' });
  } catch (e) {
    const code = e.status || 502;
    if (code === 429) {
      return json(res, 429, { error: 'Trop de tentatives. Attends une minute.' }, { 'Retry-After': '60' });
    }
    if (code === 422) {
      const body = {
        error: e.message || 'Chariow n\'a pas accepté ces informations.',
        field: (e.detail && e.detail.field) || '',
        code: 'invalid',
      };
      /* diagnostic : uniquement avec le jeton, sinon silence */
      const h = req.headers || {};
      if (cfg.diagToken && h['x-diag'] === cfg.diagToken) body.detail = e.detail || null;
      return json(res, 422, body);
    }
    if (code === 503) return json(res, 503, { error: 'Le paiement est en cours de configuration. Réessaie bientôt.' });
    return json(res, 502, { error: e.message || 'Le service de paiement est momentanément indisponible.', code: e.code || 'chariow' });
  }
};

function clientIp(req) {
  const h = req.headers || {};
  const fwd = String(h['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || (req.socket && req.socket.remoteAddress) || '';
}
