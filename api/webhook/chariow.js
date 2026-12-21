'use strict';
/* ==========================================================================
   POST /api/webhook/chariow   —   Pulse Chariow

   Chariow signe chaque livraison :
     x-chariow-signature : sha256=<HMAC-SHA256 hex du CORPS BRUT, clé = whsec_…>
     x-pulse-event       : successful.sale | abandoned.sale | …
     x-pulse-delivery-id : identifiant de livraison (rejoue 5 fois en cas d'échec)
     x-pulse-id          : identifiant du Pulse

   Règles tenues ici :
     • corps BRUT (jamais JSON.parse puis re-sérialiser : la signature casse) ;
     • comparaison à temps constant (crypto.timingSafeEqual) ;
     • idempotence par x-pulse-delivery-id ;
     • on répond 200 vite, sinon Chariow réessaie (10 s, 100 s, ~17 min, ~2 h 47) ;
     • aucune donnée de carte n'est lue ni écrite — seulement la vente.
   ========================================================================== */

const fs = require('fs');
const path = require('path');
const { cfg, json, readRaw, verifyPulse } = require('../_chariow');
const store = require('../_store');

/* Sur Vercel le corps doit rester brut : on désactive l'analyseur. */
module.exports.config = { api: { bodyParser: false } };

/* ---- idempotence : mémoire courte (une instance) + fichier de ventes ---- */
const seen = new Map(); // delivery_id → timestamp
const SEEN_MAX = 2000;
const SEEN_TTL = 24 * 3600 * 1000;

function alreadySeen(key, stamp) {
  if (!key) return false;
  const now = stamp || Date.now();
  for (const [k, t] of seen) if (now - t > SEEN_TTL) seen.delete(k);
  if (seen.has(key)) return true;
  seen.set(key, now);
  if (seen.size > SEEN_MAX) seen.delete(seen.keys().next().value);
  return false;
}

/* ---- journal des ventes (jsonl, une ligne par événement) ---- */
function dataDir() {
  const wanted = process.env.CHARIOW_LOG_DIR || path.join(process.cwd(), 'data');
  try { fs.mkdirSync(wanted, { recursive: true }); return wanted; } catch { return '/tmp'; }
}

function appendSale(record) {
  const line = JSON.stringify(record) + '\n';
  try {
    fs.appendFileSync(path.join(dataDir(), 'ventes.jsonl'), line, { mode: 0o600 });
    return true;
  } catch {
    try { fs.appendFileSync('/tmp/kheops-ventes.jsonl', line); return true; } catch { return false; }
  }
}

/* La vente est datée du paiement réel (paid_at) quand Chariow le fournit ;
   sinon de l'arrivée du webhook. Une date future ou illisible est ignorée. */
function dateDeVente(sale, secours) {
  const brut = sale && sale.paid_at;
  if (!brut) return secours;
  const t = Date.parse(brut);
  if (isNaN(t) || t > Date.now() + 60000) return secours;
  return new Date(t).toISOString();
}

/* ---- normalisation : on accepte plusieurs formes de charge utile ---- */
function normalize(payload) {
  const p = (payload && typeof payload === 'object') ? payload : {};
  const d = p.data || p.sale || p.object || p;
  const customer = d.customer || d.client || p.customer || {};
  const total = d.total || d.amount || {};
  const amount = typeof total === 'number' ? total : (total.amount != null ? total.amount : (d.amount != null ? d.amount : null));
  const product = d.product || p.product || {};
  return {
    id: d.id || d.sale_id || p.id || null,
    email: customer.email || d.email || null,
    name: customer.name || [customer.first_name, customer.last_name].filter(Boolean).join(' ') || null,
    amount,
    currency: total.currency || d.currency || p.currency || cfg.currency,
    status: d.status || null,
    phone: (customer.phone && (customer.phone.number || customer.phone.value)) ||
      (typeof customer.phone === 'string' ? customer.phone : null) || d.phone || null,
    product: product.name || product.title || null,
    product_id: product.id || null,
    offer: (d.custom_metadata && (d.custom_metadata.offre || d.custom_metadata.product)) || null,
    paid_at: d.paid_at || d.completed_at || d.created_at || null,
  };
}

module.exports = async function chariowWebhook(req, res) {
  if ((req.method || 'POST') !== 'POST') {
    return json(res, 405, { ok: false, error: 'méthode non autorisée' }, { Allow: 'POST' });
  }
  if (!cfg.webhookSecret) {
    console.error('[chariow] Pulse reçu mais CHARIOW_WEBHOOK_SECRET absent — refusé.');
    return json(res, 503, { ok: false, error: 'webhook non configuré' });
  }

  let raw;
  try { raw = await readRaw(req); } catch (e) {
    return json(res, e.status || 400, { ok: false, error: 'corps illisible' });
  }
  if (!raw || !raw.length) return json(res, 400, { ok: false, error: 'corps vide' });

  const h = req.headers || {};
  const sig = h['x-chariow-signature'] || h['X-Chariow-Signature'];
  const check = verifyPulse(raw, sig, cfg.webhookSecret);
  if (!check.ok) {
    console.warn('[chariow] signature refusée (' + check.reason + ')');
    return json(res, 401, { ok: false, error: 'signature invalide' });
  }

  const delivery = String(h['x-pulse-delivery-id'] || h['X-Pulse-Delivery-Id'] || '');
  const event = String(h['x-pulse-event'] || h['X-Pulse-Event'] || 'unknown');

  /* rejeu : on répond 200 sans rien réécrire */
  if (alreadySeen(delivery || ('evt:' + event + ':' + raw.length + ':' + raw.toString('utf8').slice(0, 120)))) {
    return json(res, 200, { ok: true, duplicate: true });
  }

  let payload = null;
  try { payload = JSON.parse(raw.toString('utf8')); } catch { payload = null; }
  if (!payload) return json(res, 400, { ok: false, error: 'json invalide' });

  const sale = normalize(payload);
  const paid = event === 'successful.sale' || event === 'sale.completed';
  const abandoned = event === 'abandoned.sale';

  if (paid || abandoned) {
    const record = {
      received_at: new Date().toISOString(),
      event,
      delivery_id: delivery || null,
      pulse_id: String(h['x-pulse-id'] || h['X-Pulse-Id'] || '') || null,
      paid,
      sale,
    };
    const saved = appendSale(record);
    /* le tableau de bord garde la même vente, dans son propre journal */
    try {
      await store.ajouteVente({
        date: dateDeVente(sale, record.received_at),
        source: 'chariow-pulse',
        id: sale.id || '',
        email: sale.email || '',
        nom: sale.name || '',
        telephone: sale.phone || '',
        produit: sale.product || '',
        montant: Number(sale.amount || 0),
        devise: sale.currency || 'XAF',
        paye: paid,
        evenement: event,
      });
    } catch (e) { console.log('[chariow] vente non enregistrée dans le tableau de bord : ' + (e && e.message)); }
    console.log('[chariow] ' + event + ' — ' + (sale.id || '?') + ' — ' + (sale.email || '?') +
      ' — ' + (sale.amount == null ? '?' : sale.amount) + ' ' + sale.currency + (saved ? '' : ' (non journalisé)'));
  } else {
    console.log('[chariow] événement ignoré : ' + event);
  }

  return json(res, 200, { ok: true, event });
};
