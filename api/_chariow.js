'use strict';
/* ==========================================================================
   Petites briques partagées par les routes de paiement.
   Aucune dépendance : fetch natif (Node 18+) ou https en secours.
   ========================================================================== */

const crypto = require('crypto');
const cfg = require('../chariow.config');

/* ---------- réponses (compatibles server.js ET Vercel) ---------- */
function json(res, code, data, headers) {
  const body = JSON.stringify(data);
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (headers) for (const k of Object.keys(headers)) res.setHeader(k, headers[k]);
  res.setHeader('Content-Length', Buffer.byteLength(body));
  res.end(body);
}

function redirect(res, location, code) {
  res.statusCode = code || 302;
  res.setHeader('Location', location);
  res.setHeader('Cache-Control', 'no-store');
  res.end();
}

/* ---------- corps brut (obligatoire pour vérifier une signature) ---------- */
function readRaw(req) {
  return new Promise((resolve, reject) => {
    if (req.rawBody) return resolve(Buffer.isBuffer(req.rawBody) ? req.rawBody : Buffer.from(req.rawBody));
    if (Buffer.isBuffer(req.body)) return resolve(req.body);
    if (typeof req.body === 'string') return resolve(Buffer.from(req.body));
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > 64 * 1024) { reject(Object.assign(new Error('payload too large'), { status: 413 })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/* ---------- appels HTTP sortants ---------- */
async function request(url, options) {
  const opt = options || {};
  if (typeof fetch === 'function') {
    const r = await fetch(url, opt);
    const text = await r.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = { raw: text.slice(0, 500) }; }
    return { status: r.status, data, headers: r.headers };
  }
  /* secours Node 16 */
  const https = require('https');
  const u = new URL(url);
  return new Promise((resolve, reject) => {
    const rq = https.request({
      hostname: u.hostname, path: u.pathname + u.search, method: opt.method || 'GET',
      headers: opt.headers || {}, timeout: 15000,
    }, (r) => {
      const chunks = [];
      r.on('data', (c) => chunks.push(c));
      r.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        let data = null;
        try { data = text ? JSON.parse(text) : null; } catch { data = { raw: text.slice(0, 500) }; }
        resolve({ status: r.statusCode, data, headers: r.headers });
      });
    });
    rq.on('timeout', () => rq.destroy(Object.assign(new Error('timeout'), { status: 504 })));
    rq.on('error', reject);
    if (opt.body) rq.write(opt.body);
    rq.end();
  });
}

/* ---------- création d'une session de paiement ---------- */
async function createCheckout(input) {
  const p = cfg.products[input.product];
  if (!cfg.apiKey) throw fail(503, 'paiement pas encore configuré', 'no_api_key');
  if (!p || !p.id) throw fail(503, 'produit pas encore branché', 'no_product_id');

  const first = String(input.first_name || '').trim().slice(0, 60);
  const last = String(input.last_name || '').trim().slice(0, 60);
  const email = String(input.email || '').trim().slice(0, 160);

  const payload = {
    product_id: p.id,
    email,
    custom_metadata: { offre: input.product, source: String(input.origin || 'site').slice(0, 40) },
  };
  /* On n'envoie une devise que si elle est explicitement configurée : sinon
     Chariow applique celle du produit, et il n'y a rien à contredire. */
  if (cfg.currency) payload.payment_currency = cfg.currency;
  /* Chariow EXIGE first_name, last_name et phone { number, country_code } :
     sans eux il répond 422 « The phone field is required ». On les envoie
     donc dès qu'on les a, et le formulaire les demande. */
  if (first) payload.first_name = first;
  if (last) payload.last_name = last;
  const phone = String(input.phone || '').replace(/[^\d]/g, '').slice(0, 20);
  if (phone) payload.phone = { number: phone, country_code: String(input.country_code || 'CM').toUpperCase().slice(0, 2) };
  const back = cfg.returnUrl(input.product);
  if (back) payload.redirect_url = back;
  if (input.ip) payload.customer_ip = input.ip;

  let out;
  try {
    out = await request(cfg.apiBase + '/checkout', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + cfg.apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (e) {
    throw fail(502, 'Chariow injoignable', 'unreachable');
  }

  /* Chariow répond { data: { step, payment, purchase } } quand tout va bien,
     et { message, data: [], errors: {...} } quand il refuse. Le `data: []`
     du refus est un tableau vide mais VRAI en JavaScript : le prendre pour
     l'objet de réponse effaçait le message d'erreur. On ne déballe donc que
     les objets. */
  const wrap = out.data;
  const d = (wrap && !Array.isArray(wrap) && wrap.data && !Array.isArray(wrap.data) && typeof wrap.data === 'object')
    ? wrap.data
    : (wrap && typeof wrap === 'object' ? wrap : {});
  if (out.status >= 400) {
    /* On garde une trace courte côté serveur : ni email, ni nom. */
    console.error('[chariow] ' + out.status + ' ' + JSON.stringify(sanitize(d)).slice(0, 500));
  }
  if (out.status === 429) throw fail(429, 'trop de tentatives', 'rate_limited', { field: '' });
  if (out.status === 401 || out.status === 403) throw fail(502, 'clé Chariow refusée', 'bad_key', { field: '' });
  if (out.status === 404) throw fail(502, 'produit introuvable chez Chariow', 'product_not_found', { field: '' });
  if (out.status === 422) {
    const e = describeError(d);
    throw fail(422, frenchMessage(e.field, e.message), 'invalid', {
      field: browserField(e.field), chariowField: e.field, status: out.status, body: sanitize(d),
    });
  }
  if (out.status >= 400) {
    const e = describeError(d);
    throw fail(502, frenchMessage(e.field, e.message) || 'paiement refusé par Chariow', 'chariow_error', {
      field: browserField(e.field), chariowField: e.field,
    });
  }

  const step = d.step || 'payment';
  const url = (d.payment && d.payment.checkout_url) || d.checkout_url || '';
  const purchaseId = (d.purchase && d.purchase.id) || d.purchase_id || '';

  /* Chariow n'accepte pas les produits à prix libre : on le signale au lieu
     d'afficher une erreur incompréhensible. */
  return { step, url, purchaseId, currency: (d.payment && d.payment.currency) || cfg.currency };
}

/* Chariow parle anglais et nomme ses champs en anglais. L'acheteur, lui,
   lit du français et voit des champs qui portent d'autres noms : on traduit
   le message ET on ramène le champ Chariow vers le champ du formulaire. */
const FR = {
  first_name: 'Indique ton prénom : Chariow en a besoin pour éditer le reçu.',
  last_name: 'Indique ton nom.',
  email: "Vérifie ton adresse email : le format n'est pas accepté (exemple : nom@domaine.com).",
  phone: 'Indique ton numéro de téléphone : Chariow en a besoin pour la commande.',
  'phone.number': 'Indique ton numéro de téléphone, en chiffres, sans espace ni +.',
  'phone.country_code': "Précise l'indicatif du pays de ton téléphone (CM pour le Cameroun).",
  payment_currency: "La devise demandée n'est pas acceptée par Chariow. Réessaie sans changer de devise.",
  product_id: "Ce guide n'est pas encore disponible au paiement chez Chariow. Écris-nous sur WhatsApp.",
  redirect_url: "L'adresse de retour après paiement a été refusée par Chariow.",
  custom_metadata: "Les informations de suivi de la commande ont été refusées par Chariow.",
};

function frenchMessage(field, original) {
  const msg = String(original || '').trim().slice(0, 200);
  /* Si Chariow explique déjà en français (« adresse déjà utilisée… »), son
     texte est plus précis que le nôtre : on le garde tel quel. Sinon on
     traduit son refus en une phrase qui dit quoi corriger. */
  if (msg && /[éèêëàâçùûôîïœ]|\b(est|sont|pas|déjà|champ|adresse|numéro|doit|requis|invalide|utilisé)\b/i.test(msg)) return msg;
  if (field && FR[field]) return FR[field];
  return msg;
}

/* Le champ Chariow « phone.number » correspond au champ « phone » du
   formulaire : c'est là qu'il faut remettre le curseur. */
function browserField(field) {
  if (!field) return '';
  if (field.indexOf('phone') === 0) return 'phone';
  if (field === 'product_id' || field === 'payment_currency' || field === 'redirect_url') return '';
  return field;
}

/* Chariow répond au format Laravel : { message, errors: { champ: ["texte"] } }.
   On en tire le premier message lisible ET le champ fautif, pour pouvoir
   l'afficher tel quel et remettre le curseur dans le bon champ. */
function describeError(d) {
  const cut = (v) => (typeof v === 'string' ? v.trim().slice(0, 200) : '');
  if (!d || typeof d !== 'object') return { message: '', field: '' };
  if (d.errors && typeof d.errors === 'object' && !Array.isArray(d.errors)) {
    const key = Object.keys(d.errors)[0];
    if (key) {
      const first = Array.isArray(d.errors[key]) ? d.errors[key][0] : d.errors[key];
      const msg = cut(typeof first === 'string' ? first : (first && (first.message || first.detail)));
      if (msg) return { message: msg, field: key };
    }
  }
  if (Array.isArray(d.errors) && d.errors.length) {
    const e = d.errors[0] || {};
    const msg = cut(typeof e === 'string' ? e : (e.message || e.detail));
    if (msg) return { message: msg, field: cut(e.field || e.param) };
  }
  for (const k of ['error', 'message', 'detail']) {
    const v = d[k];
    if (typeof v === 'string' && v.trim()) return { message: cut(v), field: '' };
    if (v && typeof v === 'object' && typeof v.message === 'string') return { message: cut(v.message), field: cut(v.field) };
  }
  if (typeof d.raw === 'string') return { message: cut(d.raw), field: '' };
  return { message: '', field: '' };
}

/* Pour les journaux : les clés, jamais les valeurs personnelles. */
function sanitize(d) {
  const out = {};
  const walk = (obj, depth) => {
    if (!obj || typeof obj !== 'object' || depth > 2) return;
    for (const k of Object.keys(obj).slice(0, 8)) {
      const v = obj[k];
      if (/email|name|phone|card|token|key/i.test(k)) out[k] = '[masqué]';
      else if (v && typeof v === 'object') { out[k] = Array.isArray(v) ? '[liste]' : {}; walk(v, depth + 1); }
      else out[k] = String(v).slice(0, 80);
    }
  };
  walk(d, 0);
  return out;
}

function fail(status, message, code, detail) {
  return Object.assign(new Error(message), { status, code, detail });
}

/* ---------- signature des webhooks (Pulse) ---------- */
function verifyPulse(rawBuffer, header, secret) {
  if (!secret) return { ok: false, reason: 'no_secret' };
  if (!header || typeof header !== 'string') return { ok: false, reason: 'no_header' };
  const given = header.trim().replace(/^sha256=/i, '');
  if (!/^[a-f0-9]{64}$/i.test(given)) return { ok: false, reason: 'malformed' };
  const expected = crypto.createHmac('sha256', secret).update(rawBuffer).digest('hex');
  const a = Buffer.from(given.toLowerCase(), 'hex');
  const b = Buffer.from(expected, 'hex');
  if (a.length !== b.length) return { ok: false, reason: 'mismatch' };
  return { ok: crypto.timingSafeEqual(a, b), reason: crypto.timingSafeEqual(a, b) ? 'ok' : 'mismatch' };
}

module.exports = { cfg, json, redirect, readRaw, request, createCheckout, fail, verifyPulse, describeError, frenchMessage, browserField };
