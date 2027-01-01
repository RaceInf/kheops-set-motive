# Kheops Set — v200

Le site a été refait de zéro : nouveau projet, nouveau dessin, mêmes moyens de
paiement. Une page unique, trois fiches de guide, un tunnel de commande, une
page légale. Ivoire et or, typographie seule — aucune illustration décorative.

Version des fichiers : `?v=200` (voir `index.html`).

## Ce que contient le dossier

| Chemin | Rôle |
| --- | --- |
| `index.html` | la coquille servie à toutes les adresses : en-tête, pied, `main#app` vide |
| `style.css` | tout le dessin (ivoire `#faf8f3`, encre `#141414`, or `#b08a3e`), polices locales |
| `assets/js/app.js` | le routeur et les cinq vues : page unique, fiche, tunnel, légal, introuvable |
| `assets/js/covers.js` | les trois couvertures en data URI (aucune requête image) |
| `assets/js/ga.js` | Google Analytics 4, refus par défaut, `?ga=0` coupe tout |
| `prerendu/` | le HTML complet de six pages, pour les robots qui n'exécutent pas JavaScript |
| `api/` | le paiement Chariow, la commande, le webhook signé, la configuration, le tableau de bord — **inchangés depuis la v102** |
| `tools/server.js` | l'aperçu local, identique à la production (mêmes adresses, mêmes en-têtes) |
| `admin.html` | le tableau de bord, assemblé par `build-admin.py` |
| `dist/` | ce qui part chez Vercel, construit par `build-deploy.py` |

## Les adresses

| Adresse | Page |
| --- | --- |
| `/` | la page unique : méthode, trois guides, neuf règles, parcours, questions, écrire |
| `/livre/capital` · `/livre/code` · `/livre/protocole` | une fiche par guide |
| `/commande?id=…` | le tunnel : quatre informations, puis la passerelle Chariow |
| `/legal` | mentions, vente, données personnelles |
| `/boutique`, `/aide`, `/communaute`, `/apropos`, `/contact` | **301** vers la page unique (anciennes adresses) |
| `?page=livre&id=code` | toujours servi : l'ancien lien ouvre la bonne fiche |

## Les commandes

```bash
node tools/server.js          # aperçu local (PORT=3000 par défaut)
bash verify.sh                # les 18 portes ; doit finir par « Livrable OK »
node build-prerendu.js        # réécrit prerendu/ (6 pages)
python3 build-admin.py        # réécrit admin.html
python3 build-deploy.py       # réécrit dist/
node check-live.js            # vérifie la production déployée
```

## Ce qui n'a pas changé : le paiement

`/api/pay`, `/api/checkout`, `/api/webhook/chariow`, `/api/config`, `/api/hit`,
`/api/admin`, la base (Upstash Redis), le journal des ventes, le tableau de bord
et le formulaire du tunnel (mêmes identifiants, mêmes règles de vérification,
mêmes messages) sont ceux de la v102. Les portes `check-pay.js` (53 contrôles)
et `check-form.js` (48 contrôles) le prouvent à chaque `verify.sh`.

## Ce qu'il reste à faire à la main

- `BREVO_API_KEY` (ou `RESEND_API_KEY`) dans Vercel : sans elle, le message de
  contact est enregistré mais l'e-mail n'est pas envoyé (l'API le dit).
- Domaine propre + `PUBLIC_BASE_URL`, puis sitemap dans Search Console.
- Mot de passe du tableau de bord de production (`ADMIN_PASSWORD`).
