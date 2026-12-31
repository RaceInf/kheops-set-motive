'use strict';
/* ==========================================================================
   GET /api/health — la santé du service, sans aucun secret.

   Sert à deux choses :
     1. une sonde d'uptime (UptimeRobot, BetterStack, cron-job.org…) peut
        appeler cette adresse toutes les cinq minutes et prévenir par e-mail
        ou SMS si le site ne répond plus ;
     2. le tableau de bord peut l'afficher pour dire « la base répond » plutôt
        que de laisser croire que tout va bien.

   Réponse : 200 quand le strict nécessaire fonctionne, 503 sinon.
   Aucune clé, aucune adresse, aucun nom : seulement des états.
   ========================================================================== */

const store = require('./_store');

const VERSION = '100';

module.exports = async function health(req, res) {
  const reponse = {
    ok: true,
    service: 'kheops-set',
    version: VERSION,
    heure: new Date().toISOString(),
    base: 'inconnue',
    chariow: process.env.CHARIOW_API_KEY ? 'configuré' : 'absent',
    motDePasseAdmin: process.env.ADMIN_PASSWORD ? 'configuré' : 'absent',
    envoiEmail: process.env.BREVO_API_KEY || process.env.RESEND_API_KEY ? 'configuré' : 'absent',
    webhook: process.env.CHARIOW_WEBHOOK_SECRET ? 'protégé' : 'sans signature',
  };

  try {
    if (store.disponible && store.disponible()) {
      /* une écriture minuscule : c'est la seule façon de savoir que la base
         répond vraiment, pas seulement qu'une variable est remplie */
      await store.cmd('PING');
      reponse.base = 'ok';
    } else {
      reponse.base = 'mémoire de secours';
    }
  } catch (e) {
    reponse.base = 'injoignable';
    reponse.ok = false;
  }

  /* ce qui empêcherait la boutique de fonctionner pour un visiteur */
  if (reponse.motDePasseAdmin === 'absent') reponse.ok = false;

  res.statusCode = reponse.ok ? 200 : 503;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(reponse));
};
