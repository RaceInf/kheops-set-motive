# Kheops Set — compte rendu de la v97

**Votre capture, réparée.** La fiche que vous avez photographiée débordait :
les montants sortaient du cadre, les téléphones touchaient le bord, et le statut
s'affichait `abandoned` en vert. Ce n'était pas un détail de finition — trois
causes précises, corrigées et verrouillées par des contrôles automatiques.

Version `?v=97`. `bash verify.sh` → **Livrable OK**, quinze portes, **aucune
erreur JavaScript**.

---

## 1. Ce qui n'allait pas, exactement

| Ce qu'on voyait sur votre écran | La cause | Ce que ça donne maintenant |
|---|---|---|
| `237654172703` collé au bord, coupé | l'étiquette et la valeur se partageaient une ligne sans pouvoir se replier (`min-width:0` manquant) | **l'étiquette au-dessus de la valeur**, chaque champ dans sa case : plus rien ne peut sortir du cadre |
| `abandoned`, `paid` en vert | le statut brut de la boutique était affiché tel quel, avec la couleur « succès » | **Abandonnée** (orange), **En attente**, **Payée** (vert), **Remboursée** (bleu), **Échouée** (rouge) |
| `0 XAF` | un panier abandonné n'a pas de montant | « **panier vide** » — ou « **gratuit** » quand le guide est offert et payé |
| un téléphone d'un seul tenant | la donnée brute de Chariow | **+237 654 17 27 03**, **07 12 34 56 78**, **77 123 45 67** |
| trois fois la même ligne | trois tentatives du même visiteur | **une** ligne, la dernière date, et « **· 3 fois** » |
| les textes touchaient les bords | la carte du tableau n'avait aucun rembourrage en mode fiche | 16 px de rembourrage, fiches de 14 px de rayon, 12 px entre elles |

Ce n'était pas seulement cette page : c'était **tous** les tableaux, parce que
le défaut était dans la façon dont une ligne se transforme en fiche sur
téléphone. La correction est donc générale — Clients, Tableau de données,
Commandes, Transactions, Paniers, et les ventes de la boutique.

---

## 2. La refonte visuelle

Elle vit dans une couche à part, `tools/admin/01b-refonte.css` : aucune classe
du noyau n'a été renommée, donc rien ne casse — mais tout est redessiné.

**Les réglages.** Une échelle de gris neutres, des ombres douces à deux
niveaux, des rayons cohérents (18 px pour les cartes, 12 px pour les boutons,
10 px pour les champs), un anneau de focus doré pour le clavier, et des chiffres
en `tabular-nums` partout où il y a des montants.

**La coquille.** Menu de 268 px : lien actif avec barre dorée et fond ambré,
titres de groupe en petites capitales grises. En-tête opaque de 68 px, recherche
qui respire (icône à gauche, raccourci `/` à droite), pastille de profil
soignée.

**Les briques.** Cartes à 22 px de rembourrage, titres 15,5 px, grands chiffres
29 px, boutons de 40 px, badges de 8 px de rayon, alertes aérées, états vides
centrés et lisibles.

**Les tableaux.** En-têtes transparents en petites capitales, lignes de 54 px,
survol ambré très léger, montants insécables, titres de guides coupés
proprement sur une ligne — le texte complet reste dans l'infobulle du survol.

**Les graphiques.** La courbe est maintenant **lissée** (courbes de Bézier), son
aire prend un **dégradé** qui s'efface vers le bas, la grille est pointillée, et
les points de contrôle sont bornés au cadre : la courbe ne plonge plus sous
l'axe du zéro quand un pic tombe en fin de série. Les barres sont arrondies et
dégradées, les jauges s'animent.

**Le téléphone et la petite tablette (≤ 800 px).** Chaque ligne devient une
fiche à deux colonnes : les champs courts (date, montant) se placent côte à
côte, les textes longs (guide, email) prennent toute la largeur. Les graphiques
à douze mois gardent une étiquette sur deux, alignée sous sa barre.

**Et les animations de la v96 restent** : cartes en fondu montant, chiffres
comptés, courbes tracées, barres qui poussent, lignes en cascade, menu qui
glisse, boutons qui s'enfoncent — avec l'interrupteur dans *Réglages*.

---

## 3. Comment c'est vérifié, et avec quoi

Une **fausse boutique Chariow** (`tools/fake-chariow.js`) renvoie exactement les
données qui posaient problème : des titres de 80 caractères, des téléphones non
formatés (`237654172703`, `2250743234554`), des statuts anglais (`abandoned`,
`pending`, `paid`, `refunded`), des montants à zéro, et trois fois la même
tentative du même visiteur.

`check-dashboard.js` passe de 142 à **149 contrôles**. Les sept nouveaux
verrouillent votre capture :

| Contrôle | Résultat |
|---|---|
| le tableau Chariow est bien là | ✓ |
| **aucune valeur ne sort de son cadre**, même avec un titre de 80 caractères | ✓ |
| les statuts sont dits en français | ✓ |
| les téléphones sont lisibles | ✓ |
| un montant à zéro est expliqué, jamais « 0 XAF » | ✓ |
| trois tentatives du même visiteur sont regroupées | ✓ |
| aucune erreur JavaScript sur la page Ventes | ✓ |

`audit-resp.js` repasse **6 largeurs × 10 pages** et cherche tout débordement :
**zéro**. `check-admin.js` 44 ✓, `check-form.js` 48 ✓, `check-pay.js` 53 ✓,
`check-mail.js` 47 ✓, `check-dist.js` 26 ✓.

---

## 4. Les images

`captures-v97/` — 24 images, dont celles qui répondent à votre message :

- `17c-fiches-chariow-390.png` — **la fiche que vous avez photographiée**, en
  clair sur téléphone : étiquette au-dessus, téléphone lisible, statut
  « Abandonnée », « panier vide », « · 3 fois », rien qui dépasse.
- `09-ventes-chariow-1440.png` — la même page sur grand écran.
- `13-ventes-fiches-834.png` — la tablette.
- `01-animations-en-cours-1440.png`, `03-courbe-a-mi-trace-1440.png` — les
  animations et la courbe lissée.

---

## 5. En ligne, vérifié sur vos vraies données

La v97 est **déployée** (`d21ae41`, build Vercel READY). Sur la production, avec
les vraies ventes de votre boutique :

| Contrôle en production | Résultat |
|---|---|
| `check-live.js` | **26 ✓** |
| débordement horizontal, page Ventes | **0 px** en 1440, 390 clair et 390 sombre |
| valeurs hors de leur cadre | **aucune** |
| statuts en anglais restants (`abandoned`, `paid`…) | **aucun** |
| statuts en français affichés | Abandonnée, Payée, En attente, Remboursée |
| téléphones lisibles | oui |
| erreurs JavaScript | aucune |

Captures prises sur la production : `captures-v97/PROD-1440-light-ventes.png`,
`PROD-390-light-ventes.png`, `PROD-390-dark-ventes.png`. Vous y retrouvez vos
propres lignes — « Awa Diallo · 21 déc. · **8 fois** · panier vide ·
Abandonnée » — au lieu des trois lignes coupées d'avant.

---

## 6. Les skills, et ce qu'ils ont réellement changé

Vous avez demandé d'installer sept skills : c'est fait (`~/.claude/skills`,
verrou `skills-lock.json`). Quatre d'entre eux installent React, Next.js et
Tailwind ; votre projet est en HTML + CSS + JS sans dépendance, donc ils sont
**installés mais non appliqués** — les appliquer voudrait dire réécrire le
tableau de bord. Les deux qui ne dépendent d'aucune pile ont servi tout de suite,
et leurs règles mesurables sont désormais tenues :

| Règle | Mesure avant | Mesure après |
|---|---|---|
| contraste des textes secondaires (clair) | **2,58:1** — illisible | **4,97:1** |
| contraste (sombre) | 3,82:1 | **5,03:1** |
| grand montant sur une carte | `1 234 567 FCFA`, débordait | **1,2 M FCFA**, exact au survol, jamais arrondi au-dessus |
| série toute à zéro | une courbe plate, mensongère | **rien du tout** |
| objectif à 0 % | un point au sommet de l'anneau | **anneau vide** |
| l'attente d'une page | une roue seule | **la forme de ce qui arrive** : trois cartes, un grand cadre |
| tuile « Encaissé » | la mini-courbe sortait de la carte | la valeur et la courbe **partagent** la largeur |

`check-dashboard.js` : **156 contrôles** (149 + 7). Deux animations du démo
TailAdmin ont été **conservées contre** l'avis du skill (« les nombres sont
définitifs au chargement ») : c'est vous qui les avez demandées, et *Réglages*
permet de tout éteindre. Le détail des écarts assumés est dans `SKILLS.md`.

---

## Ce qui reste

La **clé Brevo** (`BREVO_API_KEY`) : sans elle, la réponse au visiteur reste en
repli `mailto:` en production. C'est la seule chose que je ne peux pas faire
sans vous — tout le reste est fait, testé et vérifié.
