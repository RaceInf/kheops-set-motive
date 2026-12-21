# Brancher le paiement Chariow — la marche à suivre

Tout le code est en place. Il ne manque que **cinq valeurs** que seul ton compte Chariow peut fournir.

---

## 1. Les boutons d'achat (déjà faits)

Les quatre boutons du site — héros de « Les livres », « Commander directement », la fiche produit, le guichet de « Comment acheter » — pointent tous vers `/api/pay?p=<guide>`. Cette route redirige le navigateur vers la passerelle Chariow. **Le prix payé est celui du produit dans Chariow**, celui affiché sur le site n'est qu'un affichage.

Deux façons d'arriver sur la passerelle :

| Ce que tu remplis | Ce qui se passe au clic |
|---|---|
| `CHARIOW_LINK_*` (lien d'accès direct au paiement) | la passerelle s'ouvre **immédiatement** — le chemin recommandé |
| seulement `CHARIOW_API_KEY` + `CHARIOW_PRODUCT_*` | le site demande prénom, nom, email (une page, 15 secondes) puis ouvre la passerelle |

Raison du détour : l'API de Chariow exige un email pour créer une session de paiement. Le lien direct, lui, laisse Chariow poser la question sur sa propre page.

---

## 2. Où trouver chaque valeur

### a. La clé d'API → `CHARIOW_API_KEY`

Tableau de bord Chariow → **Réglages / Développeurs → Clés d'API → Créer**.
Cocher les scopes **`checkout.write`** et **`products.read`**.
La clé n'apparaît qu'une fois : la copier tout de suite.

> Elle reste sur le serveur. Aucune page du site ne la contient, aucune URL ne la transporte.

### b. Les produits → `CHARIOW_PRODUCT_CAPITAL`, `_CODE`, `_PROTOCOLE`

Chariow → **Produits** → ouvrir le guide → l'identifiant public (`prd_…`) ou son slug.
Trois produits doivent exister côté Chariow avec **les bons prix** :

| Guide | Prix à mettre dans Chariow |
|---|---|
| Le Capital du Bâtisseur | 7 990 FCFA |
| Le Code du Bâtisseur | 3 995 FCFA |
| Le Protocole d'Isolation | gratuit |

### c. Les liens d'accès direct → `CHARIOW_LINK_*`

Chariow → Produits → le guide → **« Accès direct au paiement »** (le bouton/lien de la page de vente). C'est l'URL `https://…chariow.com/…` qui ouvre la page de paiement de ce produit.

### d. Le webhook (Pulse) → `CHARIOW_WEBHOOK_SECRET`

Chariow → **Développeurs → Pulses → Nouveau Pulse** :

- **URL** : `https://TON-DOMAINE/api/webhook/chariow`
- **Événements** : `successful.sale` et `abandoned.sale`
- **Secret** : commence par `whsec_…` → le copier dans `CHARIOW_WEBHOOK_SECRET`

> Ne pas confondre avec la clé d'API : ce sont deux secrets différents.
> Sans ce secret, la route **refuse** les événements (`503`) plutôt que d'accepter du non signé.

### e. Le retour après paiement → `PUBLIC_BASE_URL`

L'adresse publique du site, sans slash final (ex. `https://kheops-set.com`). Elle sert à ramener l'acheteur sur « Paiement transmis, la confirmation arrive par email ».

---

## 3. Où coller les valeurs

- **En local** : copier `.env.example` en `.env`, remplir, `node server.js`.
- **Sur Vercel** : Settings → Environment Variables, mêmes noms, puis redéployer.

| Variable | Obligatoire | Rôle |
|---|---|---|
| `CHARIOW_API_KEY` | oui pour l'API | authentification serveur |
| `CHARIOW_PRODUCT_CAPITAL` / `_CODE` / `_PROTOCOLE` | oui pour l'API | produit vendu |
| `CHARIOW_LINK_CAPITAL` / `_CODE` / `_PROTOCOLE` | recommandé | clic → passerelle directe |
| `CHARIOW_WEBHOOK_SECRET` | oui | vérification du Pulse |
| `PUBLIC_BASE_URL` | recommandé | retour après paiement |
| `CHARIOW_CURRENCY` | non (`XAF`) | devise demandée à Chariow |

---

## 4. Vérifier que ça marche

1. `./verify.sh` → doit finir sur **Livrable OK** (les 31 contrôles de `check-pay.js` tournent contre une fausse API Chariow, sans rien envoyer sur Internet).
2. En ligne, une fois les valeurs posées : cliquer « Acheter ». On doit atterrir sur `payment.chariow.com` (ou la page de vente Chariow).
3. Payer pour de vrai sur un montant minimal, puis vérifier dans Chariow → Pulses → **Livraisons** que l'événement est en `200`.
4. Côté serveur, la vente apparaît dans `data/ventes.jsonl` (identifiant, email, montant, offre).

Le retour du navigateur sur le site **ne prouve pas** le paiement : seule la livraison du Pulse (ou `GET /sales/{id}`) fait foi.

---

## 5. Points de vigilance

- **Le Protocole est gratuit** : Chariow ne crée pas de session par l'API pour un produit gratuit ou à prix libre. Son lien direct fonctionne ; sans lien, le bouton ramène à la page de commande du site.
- **Aucune donnée de carte** ne passe par le site, n'est lue ni journalisée.
- **Le Pulse rejoue 5 fois** en cas d'échec (10 s, 100 s, ~17 min, ~2 h 47) : le code dédoublonne par `x-pulse-delivery-id`, un rejeu ne crée pas une seconde ligne.
- **Changer un prix** se fait dans Chariow, pas dans `app.js` — mais penser à mettre à jour le prix affiché pour rester cohérent.
