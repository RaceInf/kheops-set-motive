# Plan — le site passe au modèle « microsite » (v102)

> Rien n'est modifié. Ce plan traduit le modèle que tu m'as envoyé
> (`application-microsite-template-v1.21st.app`) en site Kheops Set, garde la
> boutique qui fonctionne derrière, et te pose les trois questions qui changent
> le résultat.

---

## 1. Ce qu'est ce modèle (observé, pas deviné)

Une page unique, très aérée, en trois matières :

- **Typographie** : une seule famille pour les titres (Hanken Grotesk, 70 px,
  graisse 400), du texte gris clair pour la seconde moitié des phrases, des
  étiquettes en petite capitale monospace (WORK · HOW I WORK · WHY THIS ROLE).
- **Rythme** : des blocs numérotés qui se suivent, chacun avec une étiquette,
  une grande phrase, puis des cartes. Jamais deux blocs de même forme.
- **Cartes** : coins arrondis 24 px, fond blanc sur une coque gris très clair,
  parfois une image plein cadre avec une carte d'information en superposition.

L'ordre exact des blocs du modèle :

| # | Bloc du modèle | Sa fonction |
|---|---|---|
| 1 | Hannah · « Hi, I'm Hannah. I build websites that people remember. » | Qui, en une phrase, avec des images **dans** le titre |
| 2 | Trois rôles, une personne | Trois cartes : Designer / Builder / Founder |
| 3 | Selected work — trois projets | Trois cartes-image avec titre, étiquettes, description |
| 4 | « And the ones that did not make it here » | L'honnêteté : ce qu'on ne montre pas |
| 5 | How I work — six étapes | Le déroulé, du premier appel au lancement |
| 6 | Why I am applying — quatre principes | La conviction |
| 7 | What I work with — onglets | Les outils, en onglets |
| 8 | The road here — cinq étapes datées | Le parcours |
| 9 | Off the clock — trois choses numérotées | La touche humaine |

**Ce que ce modèle n'a pas** : pas de prix, pas de bouton d'achat, pas de FAQ,
pas de page produit. C'est un portfolio de candidature. Ton site est une page
de vente. La traduction doit donc garder la **grammaire** du modèle et y
glisser la vente, pas copier son contenu.

---

## 2. La traduction, bloc par bloc

| # | Modèle | Version Kheops Set |
|---|---|---|
| 1 | « Hi, I'm Hannah… » + 3 chiffres | « Kheops Set. On ne vend pas des livres. On installe une méthode. » — avec les trois couvertures **dans** le titre, et trois repères : 150 000 abonnés · 3 guides · 79 pages |
| 2 | Trois rôles | **Trois pièces d'une même méthode** : Le Capital (l'argent) · Le Code (la décision) · Le Protocole (le temps) — trois cartes, un mot chacune |
| 3 | Trois projets | **Les trois guides** : grande image de couverture, carte en superposition (étiquettes : Finances · Entourage · 49 pages), description, prix et bouton |
| 4 | « And the ones that did not make it » | **« Ce que ces guides ne font pas »** : pas de promesse de revenus, pas de recette, pas de remplacement d'un professionnel. Ton blueprint l'exige, et c'est ce qui rassure |
| 5 | Six étapes du premier appel au lancement | **Six étapes, de l'achat au troisième mois** : tu reçois le PDF · tu lis la première page · tu choisis une règle · tu l'écris avec une heure · tu la tiens sept jours · tu comptes ce qui a changé |
| 6 | Quatre principes | **« Pourquoi on parle comme ça »** : franc sans humilier · pas de consolation · du concret, jamais du rêve · le compte, pas les intentions |
| 7 | Onglets d'outils | **Onglets des trois guides** : ce qu'il y a dedans, chapitre par chapitre (l'onglet existe déjà dans ton site, on l'adapte) |
| 8 | Cinq étapes datées du parcours | **Les cinq étapes du Bâtisseur** (voir question 3 : ton parcours réel, ou celui du lecteur) |
| 9 | « Off the clock » | **Trois choses que le Bâtisseur ne fait pas** : il ne jure pas · il ne compare pas · il ne se plaint pas |

Ce que la page garde de la v101 : la promesse (« Ce n'est pas ta motivation qui
manque, c'est ta méthode »), la scène du salaire le 24, la définition du
Bâtisseur, les neuf règles, la FAQ, le premier pas gratuit. La FAQ descend en
fin de page, comme une objection qu'on règle après avoir convaincu.

---

## 3. Ce que ça change techniquement

| Point | Détail |
|---|---|
| Fichiers | `assets/js/app.js` (la fonction `home()` est réécrite), `style.css` (nouveau bloc `.ms-*`), rien d'autre |
| Boutique | Inchangée : `/boutique`, `/livre/…`, `/commande`, `/api/*`, tableau de bord. Le modèle vit sur l'accueil |
| Poids | L'accueil actuel pèse ~240 Ko. Le nouveau vise **moins de 150 Ko** (plus de fausse fenêtre de navigateur, moins de scripts d'animation) |
| Contrôles à réécrire | `check.js`, `check-top.js`, `check-frame.js`, `audit-resp.js` s'appuient sur des sélecteurs de l'accueil actuel (`.demo-browser`, `#carousel`). Je les mets à jour **en même temps**, sinon la livraison est rouge |
| Sécurité / SEO | Inchangés : CSP stricte, pré-rendu régénéré, même titre et même description, données structurées conservées |
| Copie | La charte `voix-kheops.md` s'applique : phrases ≤ 22 mots, zéro mot interdit, `check-copie.js` doit rester **vert sur l'accueil** |
| Mobile | Première cible. Le modèle passe en une colonne, cartes empilées, titre 38 px |

---

## 4. Ce que je ne ferai pas sans ton accord

1. Supprimer la mascotte et les nuages (le modèle est blanc et nu, ton site est
   chaleureux et illustré).
2. Toucher aux pages produits, à la commande ou au tableau de bord.
3. Inventer des dates pour le bloc « parcours ».

---

## 5. Les trois questions

1. **Périmètre** : l'accueil seul devient ce microsite (recommandé), ou tout le
   site prend cette grammaire page par page ?
2. **Identité** : blanc minimal comme le modèle, ou sa mise en page avec les
   couleurs Kheops (crème, or, encre) ?
3. **Le bloc « parcours »** : je raconte les étapes du lecteur (aucune date
   inventée), ou tu me donnes les vraies étapes de la marque (années, jalons) ?
