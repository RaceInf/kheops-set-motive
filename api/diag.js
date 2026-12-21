'use strict';
/* ==========================================================================
   GET /api/diag?a=store|products|checkout   (réservé au propriétaire)

   Outil de diagnostic : interroge Chariow avec la clé du serveur et renvoie
   ce que Chariow répond vraiment. Protégé par l'en-tête x-diag qui doit
   égaler CHARIOW_DIAG_TOKEN ; sans jeton, la route répond 404 comme si elle
   n'existait pas. Aucune clé n'est jamais renvoyée.

   But : comprendre un 422 dont le corps arrive vide.
   ========================================================================== */

const { cfg, json, request } = require('./_chariow');

module.exports = async function diag(req, res) {
  const h = req.headers || {};
  if (!cfg.diagToken || h['x-diag'] !== cfg.diagToken) return json(res, 404, { error: 'Not found' });

  const url = new URL(req.url || '/', 'http://local');
  const a = (url.searchParams.get('a') || 'store').toLowerCase();
  const out = {
    apiBase: cfg.apiBase,
    keyPresent: !!cfg.apiKey,
    keyPrefix: cfg.apiKey ? cfg.apiKey.slice(0, 6) + '…' : '',
    keyLength: cfg.apiKey.length,
    productIds: Object.keys(cfg.products).map((k) => ({ livre: k, id: cfg.products[k].id, link: cfg.products[k].link })),
  };

  const auth = { Authorization: 'Bearer ' + cfg.apiKey, Accept: 'application/json' };

  if (a === 'store' || a === 'products') {
    const path = a === 'store' ? '/store' : '/products?per_page=50';
    const r = await request(cfg.apiBase + path, { method: 'GET', headers: auth });
    out.request = { method: 'GET', path };
    out.status = r.status;
    out.body = r.data;
    return json(res, 200, out);
  }

  if (a === 'checkout') {
    const product = (url.searchParams.get('product') || 'capital').toLowerCase();
    const email = url.searchParams.get('email') || 'test.diagnostic@kheops-set.com';
    const p = cfg.products[product];
    if (!p || !p.id) return json(res, 400, { error: 'produit inconnu ou sans identifiant', ...out });

    /* deux variantes : avec et sans les champs facultatifs */
    const variantes = {
      minimal: { product_id: p.id, email },
      complet: {
        product_id: p.id,
        email,
        first_name: 'Test',
        last_name: 'Diagnostic',
        phone: { number: '654172703', country_code: 'CM' },
        custom_metadata: { offre: product, source: 'diag' },
      },
      sans_metadata: { product_id: p.id, email, first_name: 'Test', last_name: 'Diagnostic' },
    };
    out.tests = {};
    for (const nom of Object.keys(variantes)) {
      const body = JSON.stringify(variantes[nom]);
      let r;
      try {
        r = await request(cfg.apiBase + '/checkout', {
          method: 'POST',
          headers: { ...auth, 'Content-Type': 'application/json' },
          body,
        });
      } catch (e) {
        out.tests[nom] = { envoye: variantes[nom], erreur_reseau: String(e && e.message) };
        continue;
      }
      out.tests[nom] = {
        envoye: variantes[nom],
        status: r.status,
        body: r.data,
        corps_vide: r.data === null || (typeof r.data === 'object' && Object.keys(r.data).length === 0),
      };
    }
    return json(res, 200, out);
  }

  return json(res, 400, { error: 'a=store|products|checkout' });
};
