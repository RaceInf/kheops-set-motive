'use strict';
/* ==========================================================================
   Chariow — toute la configuration du paiement est ici.
   Rien de secret n'est écrit dans ce fichier : les clés viennent de
   l'environnement (voir .env.example). Sans clé, le site continue de
   fonctionner et renvoie simplement vers la page de commande.

   Documentation utilisée :
     • Initiate Checkout — POST https://api.chariow.com/v1/checkout
     • Pulses (webhooks) — en-tête x-chariow-signature = sha256=HMAC(secret, corps brut)
   ========================================================================== */

const clean = (v) => String(v == null ? '' : v).trim();

/* L'adresse publique du site : sert au retour après paiement (redirect_url).
   Exemple : https://kheops-set.com   (sans slash final) */
const publicBase = clean(process.env.PUBLIC_BASE_URL).replace(/\/+$/, '');

const products = {
  capital: {
    id: clean(process.env.CHARIOW_PRODUCT_CAPITAL), // prd_… ou le slug du produit
    link: clean(process.env.CHARIOW_LINK_CAPITAL),   // lien « accès direct au paiement »
    price: 7990,
  },
  code: {
    id: clean(process.env.CHARIOW_PRODUCT_CODE),
    link: clean(process.env.CHARIOW_LINK_CODE),
    price: 3995,
  },
  protocole: {
    id: clean(process.env.CHARIOW_PRODUCT_PROTOCOLE),
    link: clean(process.env.CHARIOW_LINK_PROTOCOLE),
    price: 0,
  },
};

const config = {
  /* Où joindre l'API. Surchargeable pour les tests (CHARIOW_API_BASE). */
  apiBase: (clean(process.env.CHARIOW_API_BASE) || 'https://api.chariow.com/v1').replace(/\/+$/, ''),
  apiKey: clean(process.env.CHARIOW_API_KEY),
  /* Le secret du Pulse s'appelle CHARIOW_WEBHOOK_SECRET dans notre doc et
     CHARIOW_PULSE_SECRET dans le tableau de bord Chariow : on accepte les deux. */
  /* Jeton facultatif : présent, il permet de lire le corps brut des erreurs
     Chariow pour diagnostiquer (en-tête x-diag). Absent, rien ne fuit. */
  diagToken: clean(process.env.CHARIOW_DIAG_TOKEN),
  webhookSecret: clean(process.env.CHARIOW_WEBHOOK_SECRET) || clean(process.env.CHARIOW_PULSE_SECRET),
  /* Devise : vide par défaut — on laisse Chariow facturer dans la devise du
     produit. Envoyer une devise que le compte ne gère pas provoque un 422. */
  currency: clean(process.env.CHARIOW_CURRENCY),
  publicBase,
  products,

  has: (id) => Object.prototype.hasOwnProperty.call(products, id),

  /* Un produit est « branché » dès qu'on a soit son identifiant Chariow
     (pour créer une session), soit son lien de paiement direct. */
  ready: (id) => !!config.products[id] && !!(config.products[id].id || config.products[id].link),

  /* Retour après paiement : sert à l'affichage, JAMAIS de preuve d'achat.
     La preuve, c'est le Pulse signé (api/webhook.js). */
  returnUrl: (id) => publicBase ? `${publicBase}/index.html?page=commande&id=${id}&etat=retour` : '',

  /* Où poser le Pulse dans le tableau de bord Chariow. */
  webhookPath: '/api/webhook/chariow',
};

module.exports = config;
