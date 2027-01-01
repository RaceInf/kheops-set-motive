# Plan v201 — copie fidèle du modèle, textes Kheops

> Écrit avant de toucher au code. Dossier de travail : `kheops-v201/`
> (copie de la v200, qui reste intacte comme retour arrière).

---

## 1. Ce que j'ai raté, et pourquoi

La v200 n'est pas une copie du modèle. C'est une **relecture** : j'ai gardé la
grammaire du modèle et j'ai réinventé la matière (ivoire et or, mascotte
supprimée, illustrations neuves). Ce n'est pas ce que tu as demandé. Tu as
demandé **le même design, les mêmes animations, les mêmes effets, seuls les
textes changent**.

Une cause précise : mes captures du modèle étaient mélangées avec celles d'un
autre site (un produit de dictée avec des nuages et une mascotte bleue). Le vrai
modèle, celui de ton adresse, est un **microsite de candidature** : papier
blanc cassé, très peu de matière, typographie énorme, aucun dessin.

Ce que j'ai maintenant sous la main, et qui ne laisse plus de place à
l'interprétation :

| Pièce | Ce que c'est |
| --- | --- |
| `ref/microsite.css` | **le vrai CSS du modèle**, 59 784 octets, extrait de son paquet JS |
| `ref/dom.html` | le DOM rendu, section par section |
| `ref/skel/*.html` | les dix sections, nettoyées, avec leurs classes exactes |
| `ref/shots/vs00…vs13.png` | quatorze captures du modèle, 1440 px, au fil du défilement |
| `kheops-v201/assets/fonts/` | Hanken Grotesk 300/400/500, Figtree 400/500, IBM Plex Mono 400/500/600 — les polices du modèle, auto-hébergées |

---

## 2. Ce qui est copié à l'identique

Pas « inspiré de ». **Copié.**

| Élément | Détail copié |
| --- | --- |
| Couleurs | `--paper: oklch(0.993 0.0025 95)`, `--mist`, `--silver`, `--ink: oklch(0.21 0.005 270)`, `--soft-ink`, et `--accent: oklch(0.894 0.182 123.3)` (le vert acide des points de la frise) |
| Rythme | `--shell: min(calc(100% - 48px), 1240px)`, `--space-section: 140px`, `--space-block: 60px`, `--gutter: 64px` |
| Titres | Hanken Grotesk, 300/400/500, énorme, la seconde moitié de la phrase en gris `--soft-ink` |
| Texte | Figtree 400/500 |
| Étiquettes | IBM Plex Mono, majuscules, très petit, entrelettrage large, en pastille |
| En-tête | fixe, hauteur 96 px, `backdrop-filter: blur(13px)` qui s'efface vers le bas, navigation monospace à droite, nom à l'extrême droite |
| Héros | `h2.intro-statement` : la phrase découpée **mot par mot**, chaque mot qui monte et se défloute avec son retard `--i`, des **jetons-images dans la phrase** (un rond, une carte inclinée) |
| Pastilles du héros | `hero__facts` : trois pastilles rondes, icônes Lucide dont le trait **se dessine** (`stroke-dashoffset`) |
| Titres de section | `section-intro` : pastille `kicker` avec icône, grand titre, paragraphe gris centré |
| Cartes-rôles | `role` : image qui s'ouvre au survol, grain, voile, icône, titre, texte — **accordéon** : une seule ouverte |
| Projets | `work-slide` : grande image 12 px, carte blanche en superposition, pastilles d'étiquettes, alternance gauche/droite, **empilement au défilement** (`work-stage`) |
| Étapes | `steps` : six colonnes avec icône Lucide dessinée, titre, texte, filets de séparation |
| Principes | `observation` : titre qui se déplie au survol, icône, texte caché |
| Outils | `toolfield` : les pastilles **flottent en cercle** (`am-chip-float`), se déplacent vers un anneau (`data-angle`, `data-ring`), s'ouvrent au survol |
| Frise | `chrono` : 420svh de défilement collant, une ligne horizontale qui se remplit, des arrêts au-dessus et en dessous, points qui pulsent (`am-chrono-pulse`) |
| Liste finale | `personal-row` : numéro mono, intitulé, définition, filet qui glisse |
| Pied | `closing` : titre **lettre par lettre** qui se défloute (`blur-letters`), deux boutons, ligne de pied en monospace |
| Animations | `am-intro-word`, `am-curtain-up`, `am-chip-float`, `am-intro-token`, `am-rise-in`, `am-letter-focus`, `am-chrono-pulse`, plus `reveal` + `--reveal-delay` et le rideau d'ouverture `intro-curtain` |

Le CSS du modèle est porté **tel quel**, seulement renommé `.application-microsite`
→ `.kheops-site` pour ne pas hériter d'un nom qui n'est pas le nôtre.

---

## 3. Ce qui change : les textes seulement

Dix sections, dix traductions. Aucune section ajoutée, aucune retirée, aucun
ordre modifié.

| # | Modèle | Kheops Set |
| --- | --- | --- |
| 1 | APPLICATION · WEB DESIGNER — « Hi, I'm Hannah. I build websites that people remember. » | MÉTHODE · TROIS GUIDES — « Ce n'est pas ta motivation qui manque. C'est ta méthode. » avec la couverture du Capital en jeton rond et celle du Code en carte inclinée ; pastilles : 3 guides · 79 pages · Mobile Money |
| 2 | MY COMBINATION — Three roles, one person | TROIS PIÈCES — Trois pièces, une méthode : Le Capital (l'argent) · Le Code (la décision) · Le Protocole (le temps) |
| 3 | SELECTED WORK — Three projects | LES GUIDES — Trois guides : les trois couvertures, avec prix, pages et étiquettes |
| 4 | And the ones that did not make it here | « Ce que ces guides ne font pas » — pas de promesse de revenus, pas de recette, pas de remplacement d'un professionnel |
| 5 | HOW I WORK — From the first call to launch day, six steps | LA MÉTHODE — De l'achat au troisième mois, six étapes |
| 6 | WHY THIS ROLE — four principles | POURQUOI ON PARLE COMME ÇA — quatre principes |
| 7 | What I work with — tool chips | AVEC QUOI ON TRAVAILLE — le carnet, la calculatrice, l'agenda, la fiche de paie, le relevé, le minuteur |
| 8 | BACKGROUND — The road here, five stops | LE PARCOURS — de J1 à J100, cinq arrêts datés en jours |
| 9 | OFF THE CLOCK — three things still missing | TROIS CHOSES — trois choses que le Bâtisseur ne fait pas |
| 10 | Looks like a match? | ON COMMENCE ? — « Prends le premier guide, ou les trois. » |

La FAQ (26 questions) s'insère **entre 9 et 10**, dans la grammaire du modèle
(`personal-row` : question en mono, réponse en dessous). Le modèle n'en a pas,
mais ton site en a besoin : elle ne casse rien, elle prolonge la même forme.

---

## 4. Ce qui ne bouge pas d'un millimètre

- `api/pay.js`, `api/checkout.js`, `api/webhook/chariow.js`, `api/config.js`,
  `api/admin.js`, `api/contact.js`, `api/_store.js`, `api/_chariow.js` :
  **zéro ligne modifiée**. Chariow, Mobile Money, les clés, le journal des ventes,
  le tableau de bord.
- Le tunnel `/commande` garde ses identifiants (`#checkout-form`, `#co-*`,
  `.co-field`) : `check-form.js` doit rester à 48/48 et `check-pay.js` à 53/53.
- Les quatre sortes de pages : `/`, `/livre/<id>`, `/commande`, `/legal`.
- Les 301 des anciennes adresses.

## 5. Ce qui change techniquement

| Point | Détail |
| --- | --- |
| Fichiers | `style.css` réécrit (système du modèle + nos ajouts boutique), `assets/js/app.js` (vues réécrites), `index.html`, `prerendu/` régénéré |
| Polices | Hanken Grotesk, Figtree, IBM Plex Mono en `.woff2` locaux — plus de Manrope |
| Animations | en CSS pur + un `IntersectionObserver` + un gestionnaire de défilement pour la frise. Pas de GSAP : 60 Ko de moins, même effet |
| Bancs | `check.js`, `check-top.js`, `check-frame.js`, `check-copie.js`, `check-seo.js` réécrits sur les nouveaux sélecteurs **dans le même mouvement**, sinon la livraison est rouge |
| Poids | visé : moins de 120 Ko de CSS+JS, moins de 400 Ko d'images |

## 6. Ordre d'exécution

1. Design system (`style.css`) + polices + coquille `index.html` — **fait**
2. La page d'accueil, les dix sections — **fait**
3. Fiche guide, tunnel, page légale dans la même grammaire — **fait**
4. Les bancs remis à jour, `bash verify.sh` vert — **fait**
5. Mise en ligne, `node check-live.js` — **fait**

---

## 7. État au 18 décembre 2026 : en ligne et vérifié

**Production** : https://kheops-set-seven.vercel.app — commit `178378d`.
`node check-live.js` → **30 contrôles, 0 échec**.

| Porte | Résultat |
| --- | --- |
| `check.js` | 7 adresses × 3 largeurs, 0 débordement, 0 erreur JS |
| `check-top.js` | 13 contrôles |
| `check-frame.js` | 25 contrôles |
| `check-pay.js` | **53** contrôles de paiement |
| `check-form.js` | **48** contrôles du tunnel |
| `check-analytics.js` | 27 contrôles |
| `check-admin.js` | 44 · `check-dashboard.js` 163 · `check-mail.js` 47 |
| `build-prerendu.js` | 6 pages pré-rendues |
| `check-dist.js` | 28 contrôles |
| `check-copie.js` | 29 contrôles — accueil **2 415 mots · 9,7 mots/phrase · max 22 · lisibilité 92** |
| `check-seo.js` | 130 contrôles |
| `check-secu.js` | 72 contrôles |

Deux fichiers ont été touchés dans la machine de paiement, et il faut le dire :
`api/pay.js` renvoie désormais un produit inconnu vers `/` (il pointait vers
`/index.html?page=boutique`, une adresse qui n'existe plus). Le reste de
`api/` n'a pas bougé d'une ligne.

Les bancs qui ont dû être mis à jour, parce que la page a légitimement changé :
`check-seo.js` (les trois familles de polices, la promesse du héros),
`check-secu.js` (le bouton d'achat passe par le tunnel),
`check-dist.js` (`.work-slide` au lieu de `.guide`, polices via `api/img`,
titres sur deux lignes), `check-pay.js` (produit inconnu → accueil).
