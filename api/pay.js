'use strict';
/* ==========================================================================
   GET /api/pay?p=<capital|code|protocole>[&e=<email>]

   Le point d'entrée de TOUS les boutons d'achat du site.
   Il redirige le navigateur vers la passerelle de paiement Chariow.

   Ordre de résolution :
     1. un lien de paiement direct est configuré  → redirection immédiate
        (CHARIOW_LINK_* ; aucune clé nécessaire, une seule requête)
     2. sinon, session créée par l'API (clé + identifiant produit + e-mail)
     3. sinon, la page de commande du site demande le prénom et l'e-mail,
        puis api/checkout.js crée la session et redirige.

   La clé Chariow ne quitte jamais le serveur.
   ========================================================================== */

const { cfg, redirect, json, createCheckout } = require('./_chariow');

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

  /* 2 — session par l'API quand on a déjà l'e-mail du client */
  const email = String(q.e || '').trim();
  if (cfg.apiKey && p.id && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    try {
      const out = await createCheckout({ product: id, email, origin: String(q.o || 'site') });
      if (out.step === 'completed') return redirect(res, `/index.html?page=commande&id=${id}&etat=recu`);
      if (out.step === 'already_purchased') return redirect(res, `/index.html?page=commande&id=${id}&etat=deja`);
      if (out.url) return redirect(res, out.url);
    } catch (e) {
      /* on ne bloque jamais l'acheteur : on retombe sur la page de commande */
    }
  }

  /* 3 — le site demande prénom + e-mail, puis crée la session */
  return redirect(res, `/index.html?page=commande&id=${id}`);
};
