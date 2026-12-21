# Travailler sur ce dépôt

Ce fichier est le mode d'emploi pour n'importe quel agent (Claude Code, Codex, Cursor, ou moi). Il est fait pour être lu **en entier avant la première ligne de code**. Il décrit ce que le site est, ce qu'on ne touche pas, et les portes de vérification à passer avant de livrer.

---

## 1. Ce qu'est le projet

Site vitrine de **Kheops Set**, trois guides PDF (7 990 / 3 995 / gratuit) et une communauté. Ce n'est pas une application : pas de framework, pas de bundler, pas de `npm install`, pas de build obligatoire pour voir le site.

| Fichier | Rôle | Taille |
|---|---|---|
| `index.html` | coquille unique (2 lignes) : `#app`, `style.css?v=NN`, `covers.js`, `app.js?v=NN` | 2 l. |
| `app.js` | tout le rendu — une fonction par page, du HTML en gabarits de chaînes | 2 344 l. |
| `style.css` | tout le style, un seul fichier | 3 000 l. |
| `covers.js` | les couvertures et la mascotte (`HI_COVER`, `COVERS`) | court |
| `server.js` | serveur Node de développement (liste blanche + `/assets/`) | 1 l. |
| `check.js` | contrôle automatique (9 routes × 3 largeurs) | 31 l. |
| `build.py` | fabrique les 11 fichiers **autonomes** à la racine du workspace | 32 l. |
| `assets/web/` | images servies (`.webp`) | — |

**Pages** (`?page=`) : `accueil`, `boutique`, `livre&id=capital|code|protocole`, `aide`, `apropos`, `communaute`, `contact`, `commande&id=…`, `legal`, et la page introuvable.

**Lancer** : `PORT=4180 node server.js` depuis `kheops/` → http://127.0.0.1:4180
**Contrôler** : `./verify.sh` (voir §6)

---

## 2. Le contenu n'est pas décoratif — il est sourcé

Le client a été clair, et c'est la règle la plus dure du projet :

- **Aucune citation inventée.** Les extraits viennent des PDF (`/home/user/uploads/*.pdf`, texte dans `/home/user/txt/`). On ne réécrit jamais une phrase du livre, on ne la « modernise » pas, on ne la complète pas.
- **Les seuls chiffres vrais** : `7 990`, `3 995`, `0` FCFA ; 49 / 24 / 6 pages ; folios Capital p. 39/40, Code p. 8/12/22, Protocole p. 3/5 ; `150 000` abonnés ; taux Frankfurter.
- **Aucun faux témoignage**, aucun faux avis, aucune photo d'auteur : la page « Notre histoire » dit « Pas de nom, pas de photo », donc **pas de visage** dans les visuels de cette page.
- Le paiement est chez **Chariow** ; le site ne voit jamais la carte. Contacts : WhatsApp `wa.me/237654172703`, `kheopset@gmail.com`.
- `plan.txt` est un autre ouvrage : **ne pas l'utiliser**.

En cas de doute sur une phrase : la chercher dans `/home/user/txt/*.txt` plutôt que de l'écrire.

---

## 3. Le design n'est pas négociable non plus

- Palette : `--ink:#171817`, `--gold:#c69a4a`, `--gold-light:#f1dfad`, `--muted:#777b7b`, `--line:#e7e5df`, fonds crème `#fbf8f0`.
- Typographie : **Manrope** pour les titres, **DM Sans** pour le texte, Georgia en serif d'appoint pour les citations.
- Cartes de 5:4 pour les visuels de hero (`30rem × 24rem`), rayon 20–28 px, ombres longues et très diffuses, jamais d'ombre dure.
- Le client a **refusé** trois fois le statique (« très basique », « très laid », « UX obsolète »). Un bloc qui ne bouge pas, n'a pas de profondeur ou ne répond pas au survol est un bloc à refaire.
- Les composants fournis en React/Tailwind se **portent à la main** (React et Tailwind ne sont pas installables ici) : reproduire la mécanique à l'identique, puis **lister chaque écart avec sa justification**.

---

## 4. Les pièges qui ont déjà coûté des versions

1. **Fonctions définies deux fois.** `aide()` et `legal()` ont existé en double : la dernière définition gagne, la page rendait l'ancien gabarit et toutes les mesures renvoyaient `null`. Après toute réécriture : `grep -c "^function <nom>" app.js` → doit valoir 1.
2. **La ligne géante `changeCurrency`.** Tout le calcul des prix tient sur une seule ligne (~2 500 caractères) pleine d'accolades. Une accolade en trop ou en moins et c'est `SyntaxError: Unexpected end of input` **à la fin du fichier** — le message ne dit pas où. Après y avoir touché : `node --check app.js`, puis si l'erreur persiste, bissecter sur les lignes qui commencent par `}`.
3. **`build.py` n'inline que des chemins littéraux.** Un `src="./assets/web/hp-${n}.webp"` reste un chemin relatif dans le fichier autonome → images cassées hors du site. Toujours écrire le chemin en clair.
4. **`server.js` a une liste blanche.** Toute nouvelle image renvoyait 404. Elle accepte maintenant `/assets/…{webp,png,jpg,ico}` ; ne pas rétrécir cette règle.
5. **Cache du navigateur.** `index.html` porte `?v=NN` sur `style.css` et `app.js`. Toute livraison **incrémente NN** (et `README.md` reçoit sa section). `server.js` envoie `no-store` sur le HTML/JS/CSS.
6. **Playwright ne s'importe que depuis `kheops/`** (`require('playwright')` échoue ailleurs). `fullPage:true` est inutilisable ici : la page utilise des révélations au défilement, il faut défiler puis capturer.
7. **Prix collés.** U+202F (espace fine insécable) est illisible en Manrope : les formateurs remplacent `[\u202f\u00a0]` par une espace simple, et `word-spacing:.09em` finit le travail.
8. **Pas de `position:sticky` cassé** : ne jamais mettre `overflow:hidden` sur `body` ou `main` — les scènes épinglées de la fiche en dépendent.

---

## 4 bis. Ce qui a été tenté puis annulé

Quatre composants ont été portés à la main entre la v74 et la v75, puis **retirés à la demande de l'utilisateur** :

| Composant | Classes | Source | Pourquoi c'est parti |
|---|---|---|---|
| Lampe de navigation | `.sh-lamp*` + ressort JS | Aceternity « Tubelight Navbar » | refusée, deux fois |
| Bouton de paiement | `.kpay*` | Uiverse `fthisilak/bitter-termite-36` | annulé avec la demande |
| Encadrement | `.kf*`, `.kframe*` | FrameButton (motion) | annulé avec la demande |
| Bento de contact | `.ct-b*` | bento maison | annulé avec la demande |

**Ne pas les réintroduire sans demande explicite.** L'utilisateur a demandé un retour à l'état d'avant la v74 ; un « nettoyage » qui les ramènerait, même partiellement, est une régression.

L'état v75 complet dort dans `sauvegardes/` (app.js, style.css, README, AGENTS, index.html) : c'est le seul moyen de le retrouver, le dépôt n'est pas sous git.

Le corps de la page contact est `.ct-main` (carte du formulaire + `.ct-cards` WhatsApp et Email) ; les textes des cartes viennent du tableau `cards` dans `contact()`. Le `const canal` de `contact()` n'est plus utilisé nulle part — le laisser tel quel plutôt que de réinventer un bloc.

## 4 ter. L'en-tête des pages secondaires

`secHero({kick,title,lead,meta,photo})` dans `app.js`, styles `.s2-*` en fin de `style.css`. Trois pages l'utilisent : `shop()`, `about()`, `aide()`.

**Ordre imposé** : la fenêtre (ou le bandeau) d'abord, le titre de la page ensuite. Ne pas remettre le titre au-dessus.

Le cadre est celui de la page contact : `.ct-paper` → `.ct-device` → `.ct-chrome`. Trois pièges :
1. `.ct-paper .ct-device{height:484px}` (320 px sur mobile) écrase le cadre → `.s2-stage .ct-device{height:auto}`.
2. `.s2-app` a besoin de `width:100%` : en `container-type:inline-size`, il ne prend pas la largeur tout seul.
3. Tout l'intérieur est en `cqw`. Une taille en px dans une scène casse la mise à l'échelle sur téléphone.

Les scènes tournent en CSS pur, démarrent à l'écran (`.is-live` posé par IntersectionObserver), se mettent en pause au survol et se figent sous `prefers-reduced-motion`.

- `meta` et `photo` sont facultatifs : « Notre histoire » n'a pas de repères, les autres si.
- **Pas de bouton dans ce hero** — c'est une demande explicite. Une page secondaire se lit, elle ne se vend pas dans son en-tête. Si un CTA semble manquer, c'est voulu.
- `photo.src` doit être un chemin littéral `'./assets/web/….webp'` (build.py n'inline que les littéraux). Les fichiers sont en 1000 × 800 ; le CSS les recadre en 16/9 avec `object-fit:cover`.
- Les chiffres des repères doivent être **vrais** : 79 pages = `PAGES.capital + PAGES.code + PAGES.protocole`. Ne pas en inventer un quatrième.

Le `heroParallax`, les données `HP` et le CSS `.hp-*` ont été supprimés en v77 : ne pas les chercher, ils n'existent plus.

## 5. Ce qu'on ne casse pas

- `?v=NN` cohérent entre `index.html`, `README.md` et la section de version.
- Les 11 autonomes se reconstruisent (`python3 build.py`) et **s'ouvrent en `file://` sans erreur** — c'est le format de livraison au client.
- Les trois pages à hero parallax ont **chacune leur jeu de cartes** (`HP.livres`, `HP.histoire`, `HP.aide` via `set:`).
- Accessibilité : tout contrôle cliquable a son équivalent clavier, `aria-expanded`/`aria-selected` suivent l'état réel, `prefers-reduced-motion` est respecté (les scènes se figent, elles ne disparaissent pas).

---

## 6. Les portes de vérification (dans cet ordre)

```bash
node --check app.js && node --check server.js     # 1. syntaxe
./verify.sh                                       # 2. rendu + débordement + erreurs JS
python3 build.py                                  # 3. les 11 autonomes
```

`verify.sh` démarre un serveur statique sur `3000` (c'est ce qu'attend `check.js`), lance les 9 routes × 3 largeurs, vérifie l'absence de débordement horizontal et d'erreur JS, puis éteint le serveur.

**Une livraison n'est finie que si** : `check.js` affiche `TOUT EST OK`, zéro erreur JS sur les pages touchées, `build.py` a réécrit les 11 fichiers, le README a sa section, et les captures montrent le résultat sur ordinateur **et** sur mobile (390 px).

---

## 7. Si tu viens d'un autre harnais

Ce dépôt n'a pas de `package.json`, pas de tests unitaires, pas de linter. Un agent qui cherche `npm test` perdra son temps. Les équivalents sont dans §6. Un « hook » utile ici, c'est `verify.sh` : il refuse une livraison cassée avant qu'elle n'atteigne le client.

## 8. v80 — deux règles d'en-tête à ne plus casser

1. **L'ordre est fenêtre → titre → sous-titre sur contact et communauté, et titre → fenêtre sur les pages à scène.** Les trois pages secondaires (livres, acheter, histoire) affichent l'accroche, le titre, le chapô, **puis** la fenêtre : c'est la présentation de `.ct-hero`. Ne pas remettre la fenêtre au-dessus du titre.
2. **La scène doit remplir la fenêtre.** Une page intérieure est un vrai document bord à bord (barre de titre, colonnes pleine hauteur), pas une vignette centrée. Si la fenêtre paraît vide autour du contenu, c'est un défaut, pas un choix.

Pièges CSS (tous rencontrés en v80, tous corrigés) :

- `text-align:center` hérité de l'en-tête → le poser en `left` sur `.s2-app`.
- `height:100%` + `object-fit:contain` sur une image dans une grille ne contient rien : utiliser `position:absolute` + `inset` dans un cadre `position:relative`.
- `grid-template-rows:minmax(0,1fr)` est obligatoire sur toute grille de scène, sinon la rangée dépasse la fenêtre.
- Pas d'`animation-delay` sur une piste `infinite` pour décaler un élément : lui donner son propre `@keyframes`.
- Sur mobile, les tailles en `cqw` deviennent illisibles : repasser les scènes en une colonne et en pixels sous 560 px, et ajuster le ratio par page via `.s2-stage[data-s2=…]`.
3. **La fenêtre garde les dimensions exactes de la page contact** : `.ct-device` 1080 × 484 à `x = 180`, `.ct-app` 1080 × 448, chrome 36 px. `.ct-paper` doit être neutre (`padding:0`, `background:none`, `box-shadow:none`) et `.s2-stage` pleine largeur en blanc — sinon la fenêtre rétrécit et un **cadre blanc** apparaît autour sur le crème. C'est le défaut corrigé en v81.
4. **Les scènes de la fenêtre sont des pages, pas des dessins.** La v82 a essayé de remplacer les pages intérieures par des illustrations au trait (`.drw`, SVG, `pathLength`, paliers `t1`→`t5`) : **annulée par le client en v83**. Ne pas la reproposer. On garde les scènes de la v80/v81 : la boutique et la fiche produit, le guichet en quatre temps, la silhouette et ses trois chiffres.

## 9. Une page s'ouvre toujours en haut (v84)

`history.scrollRestoration='manual'` + remise en haut au chargement, dans une `requestAnimationFrame`, sur `load` et sur `pageshow` (`e.persisted`, retour du cache). Seule exception : une ancre explicite (`?page=aide#acheter`), qui va à sa section. Et un clic sur le lien de la page courante ramène en haut au lieu de ne rien faire.

**Ne jamais livrer sans `node check-top.js`** (étape 5 de `verify.sh`) : rechargement depuis le bas, retour arrière, clic sur la page courante — 9 routes, 15 contrôles. C'est le genre de régression qu'on ne voit pas sur une capture d'écran.

## 10. Le décor n'est pas recopié, il est réutilisé (v85)

Pour une page à fenêtre, `secHero()` rend **le balisage exact de Contact** : `<section class="ct-hero">` (accroche, `h1`, chapô) puis `<section class="ct-stage s2-stage">` → `.ct-paper` → `.ct-device.ct-browser` → `.ct-chrome` + `.s2-app`. Aucune règle propre pour le dégradé, les marges ou la hauteur de la fenêtre : elles viennent de `.ct-*`. C'est la seule façon d'être sûr que le fond et les dimensions restent identiques.

Deux pièges qui ont coûté deux versions :

- un `linear-gradient` avec des arrêts **en pixels** casse dès que le texte change de hauteur (mobile) — laisser celui de `.ct-hero`, en pourcentages de son propre bloc ;
- `height:auto` sur `.ct-device` **annule** la hauteur de référence (484 px, 320 px sous 760) : ne jamais la surcharger, c'est `.s2-app{flex:1;min-height:0}` qui prend le reste.

`node check-frame.js` (étape 6) compare la fenêtre de chaque page à celle de Contact sur 5 largeurs. Ne pas livrer sans.

## 11. L'argent passe par Chariow, jamais par le navigateur (v86)

Tout bouton d'achat pointe vers **`/api/pay?p=<guide>`** (helper `payUrl()` dans `app.js`), jamais vers la page de commande en dur. La page de commande reste pour ceux qui préfèrent laisser leurs informations d'abord ; son formulaire appelle `POST /api/checkout`.

- **La clé d'API ne sort pas du serveur.** `CHARIOW_API_KEY` n'est lue que par `api/_chariow.js`, uniquement dans un en-tête `Authorization: Bearer` vers `api.chariow.com`. Ne jamais l'écrire dans `app.js`, dans un autonome ou dans une URL.
- **Toute la configuration est dans `chariow.config.js`** (variables d'environnement, voir `.env.example`). Ne pas redisperser des `process.env.CHARIOW_*` dans les handlers.
- **Le webhook lit le corps brut.** `readRaw()` puis `crypto.timingSafeEqual` sur `x-chariow-signature: sha256=…`. Re-sérialiser le JSON avant de vérifier casse la signature : ne pas le faire non plus dans `server.js` (la route `/api/webhook/chariow` passe `req.rawBody`, elle ne parse pas).
- **Pas de secret, pas de webhook** : sans `CHARIOW_WEBHOOK_SECRET`, la route répond `503` au lieu d'accepter un événement non signé.
- **Idempotence par `x-pulse-delivery-id`** : Chariow rejoue 5 fois en cas d'échec. Un doublon répond `200 {duplicate:true}` sans réécrire le journal.
- **Le retour sur `redirect_url` ne prouve rien.** `?page=commande&id=…&etat=retour` n'affiche qu'un message d'attente. La preuve d'achat, c'est le Pulse signé, journalisé dans `data/ventes.jsonl`.
- **Ne pas se fier à `step === 'awaiting_payment'`** : la valeur n'existe plus. Les étapes sont `payment`, `completed`, `already_purchased` (plus `direct`, propre au site, quand seul un lien de paiement est configuré).
- **Aucune donnée de carte** ne doit être lue, journalisée ou renvoyée.

**Ne jamais livrer sans `node check-pay.js`** (étape 7 de `verify.sh`) : fausse API Chariow locale, 31 contrôles, aucune requête sortante.
## 12. La mesure d'audience est un invité, pas un locataire (v87)

Google Analytics 4, identifiant **`G-TNY1XY2XXW`**, sur les neuf pages et dans les onze autonomes (la balise est dans `index.html`, `build.py` la recopie).

- **Le script est injecté, pas écrit en dur** : `<script async src=…>` en HTML ne peut pas être annulé. Ici, `?ga=0` (ou `localStorage.ga_off='1'`) sort avant tout téléchargement — un refus qui charge quand même `gtag.js` n'est pas un refus.
- **`send_page_view:false`** et c'est `app.js` qui envoie **une** vue par page, avec un chemin lisible (`/boutique`, `/livre/capital`). Ne pas réactiver l'envoi automatique : on compterait deux fois, et les rapports se rempliraient de `?page=…&id=…&v=NN`.
- **Rien de nominatif** : ni prénom, ni email, ni contenu de commande. `allow_ad_personalization_signals:false`.
- **`debug_mode`** sur `localhost`/`127.0.0.1` et avec `?ga_debug=1` : c'est ainsi qu'on voit les visites dans DebugView quand on développe ici.
- **Les contrôles ne parlent pas à Google.** `check.js`, `check-top.js`, `check-frame.js` et `check-analytics.js` remplacent `googletagmanager.com` et `google-analytics.com` par des réponses vides (`fulfill`), jamais `abort` — un `abort` produit un `Failed to load resource` que `check.js` compte comme erreur JS. Ne pas remplir les statistiques du client avec nos propres passages.
- `node check-analytics.js` (étape 8) lit la file `dataLayer` : c'est exactement ce qui partirait vers GA. Ne pas livrer sans.
- **L'URL du domaine n'est pas nécessaire** : `G-…` suffit, GA accepte n'importe quel domaine. L'URL ne sert qu'à la déclarer comme « URL du flux » dans GA4, plus tard.

## 13. Rien qui ressemble à un serveur à la racine du dépôt (v88)

Vercel détecte un point d'entrée Node sur `index.js`, `server.js`, `app.js`, `main.js` — même quand ce sont des fichiers de navigateur. Notre v87 était donc servie comme une fonction serverless exécutant `app.js` (`location is not defined`). D'où :

- `assets/js/app.js`, `assets/js/covers.js` (navigateur) ;
- `tools/server.js` (serveur de développement, jamais déployé comme site) ;
- la racine ne garde que `index.html`, `style.css`, `api/`, `assets/`, la configuration et les `check*.js`.

Ne jamais remettre ces noms à la racine. Après un changement de structure, vérifier le journal de build Vercel : il doit dire `Using index.html as the root entrypoint`, et le déploiement rester de type statique (`assets` servis en fichiers, pas en lambda).
