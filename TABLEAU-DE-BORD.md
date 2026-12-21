# Le tableau de bord — mode d'emploi

Adresse : **`/admin`** sur le site en ligne
(https://kheops-set-raceinferieure-3364s-projects.vercel.app/admin)

Un seul mot de passe, celui posé dans Vercel (`ADMIN_PASSWORD`). Cinq essais par
quart d'heure, puis la porte se ferme pendant quinze minutes.

## Ce qui fonctionne déjà

- La porte, la session (8 h), la déconnexion.
- La lecture des prix livrés avec le site.
- Les paniers et les visites **sont** enregistrés, mais dans la mémoire d'une
  instance : ils disparaissent au redémarrage tant que l'étape 1 ci-dessous
  n'est pas faite. En attendant, le bandeau affiche **« stockage non branché »**
  et le bouton *Publier sur le site* est désactivé — un refus clair plutôt qu'un
  prix qui s'évapore.

## Étape 1 — brancher la base (5 minutes, une seule fois)

1. Ouvrir le projet **kheops-set** sur vercel.com.
2. Onglet **Storage** → **Create Database** (ou *Marketplace*) → **Upstash** →
   **Redis** → plan **Free** → région la plus proche (`Washington, D.C.` convient)
   → **Connect to project** → cocher `kheops-set` → **Connect**.
3. Vercel pose tout seul `KV_REST_API_URL`, `KV_REST_API_TOKEN`,
   `KV_REST_API_READ_ONLY_TOKEN`. Il n'y a **rien à recopier**.
4. Onglet **Deployments** → sur le dernier déploiement, menu `⋯` → **Redeploy**
   (sans changer de code). C'est ce redéploiement qui donne les variables aux
   fonctions.
5. Recharger `/admin` : le bandeau doit passer au vert, **« stockage connecté »**,
   et le bouton *Publier sur le site* redevenir actif.

## Étape 2 — changer un prix ou lancer une promotion

Onglet **Boutique & promotions** :

| Champ | Exemple | Effet |
|---|---|---|
| Prix normal | `9990` | prix affiché et prix payé |
| Prix promo | `5990` | prix affiché et prix payé pendant la promo |
| Bascule **Promo** | allumée | affiche `9 990 FCFA` **barré**, `5 990 FCFA`, et le badge `−40 %` |

**Publier sur le site** → le site suit dans la minute (cache de 60 s). Une
promo plus chère que le prix normal est refusée : pas de fausse remise.

## Les 58 pages, en huit groupes

Le menu de gauche suit le démo TailAdmin. Chaque entrée ouvre une page réelle :
pas une maquette, pas un « bientôt disponible ».

| Groupe | Pages |
|---|---|
| Tableau de bord | Vue d'ensemble, Ventes, Trafic, Marketing, Clients |
| Boutique | Guides, Prix & promotions, Commandes, Transactions, Factures, Calendrier |
| Analyse | Courbe, Barres, Camembert, Radar, Radial (les vraies séries) |
| Tableaux | Tableau simple, Tableau de données (recherche, tri, filtre, pagination, export) |
| Formulaires | Éléments, Mise en page, Profil, Tâches |
| Composants | Alertes, Avatars, Badges, Fil d'Ariane, Boutons, Cartes, Carrousel, Dialogues, Menus, Images, Liens, Listes, Notifications, Pagination, Bulles, Progression, Rubans, Spinners, Onglets, Infobulles, Vidéos, États vides |
| Pages | Fichiers, Tarifs, FAQ, Clés d'API, Intégrations, Page blanche, 404, 500, 503, Bientôt, Maintenance, Succès |
| Authentification | Connexion, Inscription, Mot de passe oublié, Double étape |

Les entrées **Fichiers**, **Intégrations** et **Clés d'API** montrent l'état réel
du service (stockage branché ou non, clé Chariow lue ou absente) au lieu d'un
faux contenu. Les graphiques sont dessinés en SVG à la main : aucune
bibliothèque, aucun appel sortant.

## Étape 3 — lire ce qui s'est passé

- **Vue d'ensemble** : visites du jour, paniers et ventes sur 14 jours, montant
  encaissé, conversion, histogramme, derniers paniers et dernières ventes.
- **Paniers** : chaque formulaire validé (prénom, nom, email, téléphone, pays,
  guide). C'est la liste des personnes intéressées, à rappeler poliment.
- **Ventes** : la passerelle ouverte, puis les ventes payées. Si la clé Chariow
  n'a pas le droit de lire les ventes, l'écran le dit et propose le réglage.
- **Trafic** : pages vues 7 / 14 / 30 / 90 jours, pages, provenance, appareils.
  C'est le compteur maison, **en plus** de Google Analytics 4, jamais à sa place.

## Ce qui n'est pas stocké

Aucune donnée de carte, aucune adresse IP, aucun cookie publicitaire. Le
navigateur envoie seulement : la page, la provenance, l'appareil et un
identifiant de session tiré au hasard (effacé à la fermeture de l'onglet).

## Changer le mot de passe

Vercel → Settings → Environment Variables → `ADMIN_PASSWORD` → **Edit** →
nouvelle valeur → **Save** → puis **Redeploy**. Les sessions ouvertes tombent
d'elles-mêmes au bout de 8 heures (et le cookie étant signé avec le mot de passe,
changer celui-ci les invalide immédiatement). Pour invalider tout de suite,
ajouter aussi `ADMIN_SECRET` avec une valeur au hasard.
