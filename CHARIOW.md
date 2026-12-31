# Chariow — l'API telle qu'elle est branchée sur le site

État vérifié en production le 18/12/2026 (appels réels, pas de supposition).

## 1. Ce qui est déjà branché

| Élément | Valeur en production |
|---|---|
| Boutique | `store_043w9vg9vhvz` — « Kheops Set Motivation » |
| Clé d'API | présente, `sk_qc2…` (44 caractères) — lue par le serveur, jamais par le navigateur |
| Produit · Le Capital du Bâtisseur | `prd_09id6x` |
| Produit · Le Code du Bâtisseur | `prd_9d45hw` |
| Produit · Le Protocole d'Isolation | `prd_9ss1pe` |
| Secret du Pulse (webhook) | présent (une requête non signée reçoit `401 signature invalide`) |
| Devise | laissée à Chariow (`CHARIOW_CURRENCY` vide) |
| Jeton de diagnostic | `CHARIOW_DIAG_TOKEN` présent |

Les trois lectures passent : `GET /v1/store` → 200, `GET /v1/products` → 200
(3 produits lus), Pulse non signé → 401.

## 2. Les adresses de l'API

Base : **`https://api.chariow.com/v1`**
Authentification : `Authorization: Bearer sk_…` (côté serveur uniquement)

| Ce qu'on appelle | Endpoint | Scope |
|---|---|---|
| Ouvrir un paiement | `POST /checkout` | `checkout.write` |
| Lire la boutique | `GET /store` | `store.read` |
| Lire les produits | `GET /products?per_page=50` | `products.read` |
| Lire les ventes | `GET /sales?per_page=…` | `sales.read` |

Limite : **100 requêtes/minute** par clé, et un quota séparé de 100/min pour
`POST /checkout`. Au-delà : `429`.

Exemple minimal de paiement :

```bash
curl -X POST "https://api.chariow.com/v1/checkout" \
  -H "Authorization: Bearer sk_…" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"prd_09id6x","email":"client@exemple.com",
       "first_name":"Awa","last_name":"Diallo",
       "phone":{"number":"654172703","country_code":"CM"},
       "redirect_url":"https://kheops-set-raceinferieure-3364s-projects.vercel.app/?page=merci"}'
```

La réponse donne `data.step` : `payment` (rediriger vers
`data.payment.checkout_url`), `completed` (produit gratuit, vente déjà réglée),
`already_purchased`.

## 3. Le retour de paiement (Pulse)

- URL à déclarer dans Chariow : `https://kheops-set-raceinferieure-3364s-projects.vercel.app/api/webhook/chariow`
- Événements utiles : `successful.sale`, `abandoned.sale`, remboursements
- Signature : en-tête `x-chariow-signature: sha256=<HMAC-SHA256 du corps BRUT, clé whsec_…>`
- Déduplication : en-tête `x-pulse-delivery-id`

C'est **le Pulse qui prouve un achat**, jamais l'URL de retour.

## 4. Diagnostiquer depuis votre navigateur

```bash
S=https://kheops-set-raceinferieure-3364s-projects.vercel.app

# la boutique
curl -H "x-diag: diag-kheops-7f3a91" "$S/api/diag?a=store"

# les produits
curl -H "x-diag: diag-kheops-7f3a91" "$S/api/diag?a=products"

# un vrai appel de paiement (crée une vente de test, non payée)
curl -H "x-diag: diag-kheops-7f3a91" "$S/api/diag?a=checkout&product=capital"
```

Sans l'en-tête `x-diag`, la route répond `404` comme si elle n'existait pas, et
aucune clé n'est jamais renvoyée (seuls les 6 premiers caractères apparaissent).

## 5. Où gérer la clé

Chariow → **Paramètres** → **Clés API** : on y crée une clé, on choisit ses
scopes, on la copie **une seule fois**. Les scopes peuvent être modifiés après
coup sans régénérer la clé. Une clé sans scope suffisant reçoit un `403` qui
liste le scope manquant.

Notre clé a besoin de : `checkout.write`, `store.read`, `products.read`,
`sales.read` (et `customers.pii.read` si vous voulez les e-mails des acheteurs
dans le tableau de bord).

## 6. Documentation

- Authentification et scopes : https://chariow.dev/fr/introduction/authentication
- Paiement (checkout) : https://chariow.dev/fr/guides/checkout
- Référence `POST /checkout` : https://chariow.dev/api-reference/checkout/init-checkout
- Lire la boutique : https://chariow.dev/api-reference/store/get-store
- Pulses (webhooks) : https://chariow.dev/fr/guides/pulses
- Bonnes pratiques : https://chariow.dev/en/guides/best-practices

## 7. Ce qui n'est pas réglé

- **Aucun lien de paiement direct** (`CHARIOW_LINK_*`) : le bouton passe toujours
  par `POST /checkout`, donc par notre page de commande. Ce n'est pas un défaut,
  c'est un choix — le lien direct ferait perdre le suivi.
- **`CHARIOW_API_KEY` vit dans Vercel** (Settings → Environment Variables). Je ne
  peux pas afficher sa valeur complète : elle n'est visible qu'une fois, chez
  Chariow. Si vous l'avez perdue, créez-en une nouvelle et remplacez la variable.
