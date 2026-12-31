'use strict';
/* ==========================================================================
   POST /api/hit — une page vue, comptée chez nous.

   Appelé par le navigateur avec sendBeacon (ou fetch keepalive) : même quand
   la personne quitte la page tout de suite, l'envoi ne bloque rien.
   Aucun cookie n'est posé, aucune adresse IP n'est conservée : on garde un
   identifiant de visite anonyme (aléatoire, 30 minutes) pour compter les
   visiteurs, pas les gens.
   ========================================================================== */

const store = require('./_store');

const PAGES = /^\/[a-z0-9\-/]{0,60}$/i;

module.exports = async function hit(req, res) {
  if ((req.method || 'POST') !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    res.end();
    return;
  }
  let corps = req.body;
  if (!corps || typeof corps === 'string') {
    const txt = String(corps || '');
    try { corps = txt ? JSON.parse(txt) : {}; } catch { corps = {}; }
  }
  corps = corps && typeof corps === 'object' ? corps : {};

  const page = String(corps.page || '/').slice(0, 60);
  if (!PAGES.test(page)) { res.statusCode = 204; res.end(); return; }

  let source = String(corps.source || '').slice(0, 40).toLowerCase().replace(/[^a-z0-9.\-_]/g, '');
  if (!source) source = 'direct';
  const appareil = String(corps.appareil || '').toLowerCase() === 'mobile' ? 'mobile' : 'ordinateur';
  const session = String(corps.session || '').slice(0, 40).replace(/[^a-zA-Z0-9]/g, '') || 'anon';
  /* le pays vient de l'en-tête que Vercel pose sur chaque requête (aucune
     adresse IP n'est lue ni conservée, seulement le pays) */
  const entetes = req.headers || {};
  let pays = String(entetes['x-vercel-ip-country'] || entetes['cf-ipcountry'] || '').toUpperCase().slice(0, 2);
  if (!/^[A-Z]{2}$/.test(pays)) pays = '';

  /* Un frein simple : au-delà de 80 visites par identifiant de session et par
     heure, on ne compte plus. Un script qui gonfle les statistiques s'arrête
     là ; un vrai visiteur ne verra jamais la limite (80 pages en une heure). */
  const cleFrein = 'kh:frein:' + session + ':' + new Date().toISOString().slice(0, 13);
  try {
    if (store.disponible && store.disponible()) {
      const n = await store.cmd('INCR', cleFrein);
      if (n === 1) await store.cmd('EXPIRE', cleFrein, 3700);
      if (n > 80) { res.statusCode = 204; res.setHeader('Cache-Control', 'no-store'); res.end(); return; }
    }
  } catch (e) { /* le frein ne doit jamais bloquer une visite légitime */ }

  try {
    await store.enregistreHit({
      jour: new Date().toISOString().slice(0, 10),
      page, source, appareil, session, pays,
    });
  } catch (e) {
    /* une visite perdue ne doit jamais casser une page */
  }

  res.statusCode = 204;
  res.setHeader('Cache-Control', 'no-store');
  res.end();
};
