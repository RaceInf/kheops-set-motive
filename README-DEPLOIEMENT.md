# Kheops Set — site (source prêt à déployer)

Site statique (`index.html` +  `assets/js/app.js` + `style.css`) avec deux fonctions serverless
dans `api/` pour le paiement Chariow. Aucune dépendance, aucun build : Vercel sert
le dossier tel quel.

## Mettre en ligne sur Vercel

1. **Importer le dépôt** : Vercel → *Add New… → Project* → choisir ce dépôt.
2. **Framework preset** : *Other* (aucune commande de build, aucun dossier de sortie).
3. **Variables d'environnement** (Settings → Environment Variables) — voir `.env.example` :

   | Variable | Rôle |
   |---|---|
   | `CHARIOW_API_KEY` | clé d'API Chariow (scopes `checkout.write`, `products.read`) |
   | `CHARIOW_PRODUCT_CAPITAL` / `_CODE` / `_PROTOCOLE` | identifiants des trois produits |
   | `CHARIOW_LINK_CAPITAL` / `_CODE` / `_PROTOCOLE` | liens d'accès direct au paiement (clic immédiat) |
   | `CHARIOW_WEBHOOK_SECRET` | secret `whsec_…` du Pulse Chariow |
   | `PUBLIC_BASE_URL` | adresse publique du site, sans slash final |
   | `CHARIOW_CURRENCY` | `XAF` |

4. **Pulse Chariow** : déclarer `https://<domaine>/api/webhook/chariow` sur les
   événements `successful.sale` et `abandoned.sale`.

## Google Analytics

La balise **G-TNY1XY2XXW** est dans `index.html` (et recopiée dans les fichiers
autonomes par `build.py`). Elle fonctionne sans déclarer l'URL du site dans GA4.
En local, `debug_mode` s'active tout seul sur `localhost`/`127.0.0.1`
(Admin → DebugView). `?ga=0` coupe complètement la mesure.

## Vérifier avant de livrer

```bash
./verify.sh                     # 10 portes, hors ligne
node check-live.js <url>        # 26 contrôles sur le site réellement déployé
```

La dernière porte construit `dist/` (version 100 % texte du site, images en base64
dans `api/img.js`) et la sert comme le ferait Vercel. `dist/` sert uniquement aux
plateformes qui n'acceptent que du texte ; pour un déploiement Git, c'est la racine
du dépôt qui est servie.

## Ce qu'il y a dans le dépôt

| Chemin | Contenu |
|---|---|
| `index.html` | la page unique, avec la balise GA4 |
|  `assets/js/app.js` | tout le site : pages, scènes des fenêtres, devise, commande |
| `style.css` | tout le style |
|  `assets/js/covers.js` | les couvertures en base64 (autonomes) |
| `assets/` | images servies telles quelles |
| `api/pay.js` | `GET /api/pay?p=capital` → redirection vers la passerelle Chariow |
| `api/checkout.js` | `POST /api/checkout` → session Chariow |
| `api/webhook/chariow.js` | Pulse signé (HMAC du corps brut), journal des ventes |
| `chariow.config.js` | toute la configuration de paiement |
| `check*.js`, `verify.sh`, `build.py` | les portes de vérification |
| `README.md`, `AGENTS.md`, `CHARIOW.md` | l'histoire des versions et les règles du projet |

Aucun secret n'est dans le dépôt : tout passe par les variables d'environnement.
