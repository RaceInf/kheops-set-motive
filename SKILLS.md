# Les skills installés, et ce qu'on en a fait

Installés avec `npx skills add …` dans le projet (`~/.claude/skills`, verrou
`skills-lock.json` à la racine du poste de travail) :

| Skill | Source | Utile ici ? |
|---|---|---|
| `frontend-design` | anthropics/skills | **oui** — direction visuelle, typographie, hiérarchie. Aucun code imposé. |
| `dashboard-design` | abdiraimov-otabek/dashboard-design-skill | **oui** — le plus utile : tuiles KPI, graphiques, tableaux, couleurs, états, QA. Les extraits sont en React + Tailwind, mais les règles sont indépendantes du cadre : on les a traduites en CSS. |
| `tailadmin-nextjs` | rebyteai-template/rebyte-skills | **non** — installe un projet Next.js 16 / React 19 / Tailwind 4 / ApexCharts. Notre tableau de bord est du HTML + CSS + JS sans aucune dépendance : on garde la **ressemblance** avec TailAdmin, pas la pile. |
| `tailwind-design-system` | wshobson/agents | **non** — Tailwind v4 (`@theme`, `@custom-variant`). Même raison. |
| `frontend-tailwind-best-practices` | sergiodxa/agent-skills | **non** — conventions de classes Tailwind. |
| `shadcn` (+ `migrate-radix-to-base`) | shadcn/ui | **non** — composants React et migration de primitives. |

> Ces quatre derniers ne sont pas perdus : ils sont installés et disponibles,
> mais les appliquer voudrait dire réécrire le tableau de bord en React, ce que
> vos consignes interdisent (pas de `package.json`, pas de React, pas de
> Tailwind). Ce qui compte — le **rendu** du démo TailAdmin — se joue sur les
> réglages, pas sur la pile.

## Règles retenues, et où elles sont appliquées

| Règle du skill | Application |
|---|---|
| « Chaque couleur est un jeton, avec une valeur claire et une valeur sombre » | `01b-refonte.css` § 1 : un seul jeu de variables, `html[data-theme="dark"]` en regard |
| « Contraste ≥ 4,5:1 pour les textes secondaires, sur chaque surface, dans les deux thèmes » | `--mute` et `--mute-2` relevés : **5,83** et **4,97** en clair, **6,02** et **5,03** en sombre (avant : 2,58) |
| « Chiffres à chasse fixe, alignés à droite dans les colonnes » | `td.num` — vérifié à 1440 px par `check-dashboard.js` |
| « Un grand nombre est compact sur une carte, exact en infobulle ; on tronque, on n'arrondit jamais au-dessus » | `montantCourt()` : 1 234 567 → **1,2 M FCFA** (et non 1,3), 999 999 reste exact |
| « `—` plutôt qu'un faux zéro » | `montantDit()` : « panier vide », « gratuit » |
| « Une série toute à zéro ne se dessine pas » | `sparkline()` renvoie une chaîne vide ; `graphiqueRadial(0)` ne pose plus de point |
| « L'attente a la forme de ce qui arrive » | `esquisseDePage()` : trois cartes et un grand cadre, au lieu d'une roue seule |
| « Une teinte par entité, le chaud réservé au problème » | or (marque, sélection) · vert (payée) · orange (à surveiller) · bleu (remboursée) · rouge (échouée) |
| « Densité : base 14 px, icônes 16 px, trait 1 / 1,2 / 1,5 » | base 13,8 px tenue partout, icônes 17 px, trait 1,5 |
| « La largeur suit l'écran : plus de colonnes, jamais une colonne étroite dans du vide » | `.zone{max-width:1600px}`, grilles 4 → 2 → 1 |

## Écarts assumés

- **« Les nombres sont définitifs au chargement, sans compteur »** : vous avez
  demandé les animations de TailAdmin en v96, compteur compris. Votre goût
  l'emporte sur le défaut du skill — le compteur reste, et l'interrupteur de
  *Réglages* permet de tout éteindre.
- **« Pas de majuscules pour les étiquettes »** (`frontend-design`) : les
  en-têtes de tableau et les titres de groupe du menu restent en petites
  capitales, parce que c'est ce que fait TailAdmin et parce qu'elles portent une
  information (ce sont des en-têtes, pas de la décoration).
