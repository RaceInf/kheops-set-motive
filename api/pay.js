'use strict';
/* ==========================================================================
   GET /api/pay?p=<capital|code|protocole>[&e=<email>]

   Le point d'entrée de TOUS les boutons d'achat du site.
   Il redirige le navigateur vers la passerelle de paiement Chariow.

   Ordre de résolution :
     1. un lien de paiement direct est configuré  → redirection immédiate
        (CHARIOW_LINK_* ; aucune clé nécessaire, une seule requête)
     2. sinon, la page de commande du site : elle demande prénom, nom,
        email et téléphone — ce que Chariow exige — puis api/checkout.js
        crée la session et redirige vers la passerelle.

   La clé Chariow ne quitte jamais le serveur.
   ========================================================================== */

const { cfg, redirect, json } = require('./_chariow');

module.exports = async function pay(req, res) {
  if ((req.method || 'GET') !== 'GET' && (req.method || 'GET') !== 'HEAD') {
    return json(res, 405, { ok: false, error: 'méthode non autorisée' }, { Allow: 'GET, HEAD' });
  }

  const q = req.query || {};
  const id = String(q.p || q.product || q.id || '').trim();
  if (!cfg.has(id)) return redirect(res, '/index.html?page=boutique');

  const p = cfg.products[id];

  /* 1 — lien de paiement direct : le chemin le plus court vers Chariow */
  if (p.link) return redirect(res, p.link);

  /* 2 — sinon, la page de commande. Chariow exige quatre informations pour
     créer une session (prénom, nom, email, téléphone) : un email seul ne
     suffit pas, donc on ne tente pas l'API ici — on ne ferait que produire
     un refus. L'email déjà connu est pré-rempli par le formulaire. */
  const email = String(q.e || '').trim();
  const suffix = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? '&e=' + encodeURIComponent(email) : '';
  return redirect(res, `/index.html?page=commande&id=${id}${suffix}`);
};
