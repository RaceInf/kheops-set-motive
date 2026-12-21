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
    payment_currency: cfg.currency,
    custom_metadata: { offre: input.product, source: String(input.origin || 'site').slice(0, 40) },
  };
  if (first) payload.first_name = first;
  if (last) payload.last_name = last;
  if (input.phone) {
    payload.phone = { number: String(input.phone).replace(/[^\d+]/g, '').slice(0, 20), country_code: 'CM' };
  }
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

  /* Chariow répond { data: { step, payment, purchase } } ; on accepte aussi
     la forme à plat pour ne pas casser si l'enveloppe change. */
  const d = (out.data && out.data.data) || out.data || {};
  if (out.status === 429) throw fail(429, 'trop de tentatives', 'rate_limited', d);
  if (out.status === 401 || out.status === 403) throw fail(502, 'clé Chariow refusée', 'bad_key', d);
  if (out.status === 404) throw fail(502, 'produit introuvable chez Chariow', 'product_not_found', d);
  if (out.status === 422) throw fail(422, firstMessage(d) || 'informations incomplètes', 'invalid', d);
  if (out.status >= 400) throw fail(502, firstMessage(d) || 'paiement refusé par Chariow', 'chariow_error', d);

  const step = d.step || 'payment';
  const url = (d.payment && d.payment.checkout_url) || d.checkout_url || '';
  const purchaseId = (d.purchase && d.purchase.id) || d.purchase_id || '';

  /* Chariow n'accepte pas les produits à prix libre : on le signale au lieu
     d'afficher une erreur incompréhensible. */
  return { step, url, purchaseId, currency: (d.payment && d.payment.currency) || cfg.currency };
}

function firstMessage(d) {
  if (!d) return '';
  if (typeof d.message === 'string') return d.message.slice(0, 160);
  if (Array.isArray(d.errors) && d.errors.length) {
    const e = d.errors[0];
    return String((e && (e.message || e.detail)) || '').slice(0, 160);
  }
  return '';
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

module.exports = { cfg, json, redirect, readRaw, request, createCheckout, fail, verifyPulse, firstMessage };
