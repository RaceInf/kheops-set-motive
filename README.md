# Kheops Set — v201

Le site est une **copie fidèle du modèle** que tu as envoyé
(`application-microsite-template-v1.21st.app`) : mêmes blocs, mêmes animations,
mêmes effets. Seuls les textes, les prix et les couvertures changent.

Version des fichiers : `?v=201` sur `style.css`, `config.js`, `covers.js`,
`ga.js` et `app.js`.

---

## 1. Ce qui est copié du modèle

| Élément | Où le voir |
| --- | --- |
| Papier blanc cassé, encre, gris `--soft-ink`, vert acide `--accent` | `style.css`, bloc `:root` (les mêmes `oklch` que le modèle) |
| Hanken Grotesk pour les titres, Figtree pour le texte, IBM Plex Mono pour les étiquettes | `assets/fonts/` (huit `.woff2`, licences libres) |
| En-tête fixe, flou qui s'efface, navigation monospace, nom à droite | `.site-header` dans `index.html` |
| La phrase du héros **mot par mot**, avec des jetons-images dans la phrase | `phraseIntro()` dans `assets/js/app.js` |
| Les trois pastilles du héros, icônes dont le trait se dessine | `.hero__facts` |
| Les cartes-rôles en accordéon, image qui s'ouvre au survol | `.role`, `.roles` |
| Les guides empilés qui glissent au défilement | `.work-stage`, `.work-slide` |
| Le bloc « ce que ces guides ne font pas » | `.extra` |
| Six étapes, quatre principes qui se déplient, pastilles d'outils flottantes | `.steps`, `.observation`, `.toolfield` |
| La frise collante de 420svh, ligne qui se remplit, points qui pulsent | `.chrono`, `animer()` |
| Le pied sombre, titre lettre par lettre | `.closing`, `.blur-letters` |
| Le rideau d'ouverture | `.intro-curtain` |

Le CSS du modèle (59 784 octets, extrait de son paquet) est porté tel quel,
seulement renommé `.application-microsite` → `.kheops-site`.

## 2. Les quatre sortes de pages

| Adresse | Rôle |
| --- | --- |
| `/` | la page unique, dix blocs |
| `/livre/capital`, `/livre/code`, `/livre/protocole` | la fiche d'un guide |
| `/commande?id=<guide>` | le tunnel, `#checkout-form` intact |
| `/legal` | mentions, prix, données |

Anciennes adresses : `/boutique`, `/aide`, `/communaute`, `/apropos`,
`/contact` → **301** (voir `vercel.json`).

## 3. Les quatre commandes

```bash
node tools/server.js          # aperçu local, port 4300
node build-prerendu.js        # les six pages en HTML complet (supprimer prerendu/*.html avant)
python3 build-deploy.py       # dist/ : 16 binaires (8 images + 8 polices)
python3 build-admin.py        # le tableau de bord en un seul fichier
bash verify.sh                # les dix-huit portes
node check-live.js <url>      # la production
```

## 4. Ce qui n'a pas changé

`api/pay.js`, `api/checkout.js`, `api/webhook/chariow.js`, `api/config.js`,
`api/hit.js`, `api/admin.js`, `api/contact.js`, `api/_store.js`,
`api/_chariow.js` : **aucune ligne modifiée**. Chariow, Mobile Money, les clés,
le journal des ventes, le tableau de bord.

Le tunnel garde ses identifiants : `#checkout-form`, `.co-field`, `#co-*`.
C'est ce qui permet à `check-form.js` (48 contrôles) et `check-pay.js`
(53 contrôles) de rester verts.

## 5. Les portes

`bash verify.sh` lance, dans l'ordre : `node --check`, unicité des fonctions,
version cohérente, `check.js`, `check-top.js`, `check-frame.js`, `check-pay.js`,
`check-form.js`, `check-analytics.js`, `check-admin.js`, `check-dashboard.js`,
`check-mail.js`, `build-prerendu.js`, `check-dist.js`, `check-copie.js`,
`check-seo.js`, `check-secu.js`, puis les captures.

## 6. Ce qui reste à faire à la main

1. `BREVO_API_KEY` ou `RESEND_API_KEY` dans Vercel : sans elles, le message de
   contact est enregistré mais l'e-mail ne part pas.
2. Le domaine propre, puis Search Console.
3. Le mot de passe du tableau de bord (`ADMIN_PASSWORD`).
