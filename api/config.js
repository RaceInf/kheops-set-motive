'use strict';
/* ==========================================================================
   GET /api/config        → JSON  { devise, produits: {...} }
   GET /api/config.js     → le même contenu en JavaScript, pour que la page
                            connaisse les prix AVANT le premier rendu
                            (window.__KH_CONFIG).

   C'est ce qui permet de changer un prix depuis le tableau de bord et de le
   voir sur le site sans reconstruire quoi que ce soit : la réponse est mise
   en cache 60 secondes au bord du réseau, pas davantage.
   ========================================================================== */

const store = require('./_store');

const CACHE = 'public, max-age=30, s-maxage=60, stale-while-revalidate=300';

module.exports = async function config(req, res) {
  let vitrine;
  try {
    vitrine = await store.lireVitrine();
  } catch (e) {
    /* Redis en vrac : le site doit continuer avec les prix livrés */
    vitrine = store.vitrine(store.normalise(null));
  }

  const enJs = /(\.js|\/config\.js)$/.test(String(req.url || '').split('?')[0]) ||
    /javascript/i.test(String((req.headers || {}).accept || ''));

  const corps = enJs
    ? 'window.__KH_CONFIG=' + JSON.stringify(vitrine) + ';'
    : JSON.stringify(vitrine);

  res.statusCode = 200;
  res.setHeader('Content-Type', enJs ? 'application/javascript; charset=utf-8' : 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', CACHE);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Length', Buffer.byteLength(corps));
  res.end(corps);
};
