# Compte rendu — v94 : le tableau de bord TailAdmin, toutes options testées

**Ce qui a été demandé** : « exactement ce que tu vois sur demo.tailadmin.com, toutes
les options, tout fonctionner, et des tests de chacune avant le compte rendu. »

**Ce qui est livré** : un tableau de bord de **58 pages** rangées en 8 groupes, avec
l'allure du démo — cartes arrondies, bordure fine, ombre douce, libellés gris en
petites capitales, valeurs en gras, mode sombre complet — **sans Tailwind, sans
React, sans une seule dépendance**, et **chaque page alimentée par vos vraies
données** (ventes Chariow, paniers, visites, prix, factures).

Adresse : `/admin` du site. Un seul mot de passe (`ADMIN_PASSWORD` dans Vercel).

---

## 1. Les 58 pages

| Groupe | Pages |
|---|---|
| **Tableau de bord** (5) | Vue d'ensemble · Ventes · Trafic · Marketing · Clients |
| **Boutique** (6) | Guides · Prix & promotions · Commandes · Transactions · Factures · Calendrier |
| **Analyse** (5) | Courbe · Barres · Camembert · Radar · Radial |
| **Tableaux** (2) | Tableau simple · Tableau de données |
| **Formulaires & compte** (6) | Éléments · Mise en page · Profil · Paramètres · Journal · Intégrations |
| **Composants** (22) | Alertes · Avatars · Badges · Fil d'Ariane · Boutons · Cartes · Carrousel · Dialogues · Menus · Images · Liens · Listes · Notifications · Pagination · Bulles · Progression · Rubans · Chargement · Onglets · Infobulles · Vidéos · Étapes |
| **Pages** (11) | FAQ · États vides · Page blanche · 404 · 500 · 503 · Bientôt · Maintenance · Succès |
| **Authentification** (4) | Connexion · Mot de passe · Double étape (démonstration de la porte) |

---

## 2. Les options, une par une, et leur test

`check-dashboard.js` ne regarde pas des images : il **pilote un vrai navigateur**
sur un serveur local avec une fausse base Redis, une vente signée en HMAC et un
mot de passe de test. **124 contrôles**, tous verts.

### La porte et la session
- [x] Mauvais mot de passe → refus, message clair, champ vidé, compteur d'essais.
- [x] Bon mot de passe → session, cookie, tableau de bord affiché.
- [x] Rechargement de la page → la session tient.
- [x] Déconnexion → retour à la porte ; l'API admin répond de nouveau 401.

### La navigation (le vrai piège)
- [x] Les 8 groupes du menu s'ouvrent et se referment.
- [x] **Chaque page se peint** : 58 pages visitées, aucune erreur JavaScript, aucun
      écran de chargement resté à l'écran, aucun débordement horizontal en 1440 px.
- [x] **Clic « Clients » puis « Prix » sans recharger** : la page change (c'est ce
      contrôle qui a révélé un routeur inerte après connexion).
- [x] L'URL suit (`#/ventes`, `#/composants/alertes`…) : un lien se partage.
- [x] Retour arrière du navigateur : la page suit.

### La recherche globale (barre du haut)
- [x] Ouvrir au clic, au clavier (`/`).
- [x] Taper « prix » → la page Prix apparaît ; taper « facture » → Factures.
- [x] Entrée ouvre le premier résultat, Échap ferme.

### Le thème
- [x] Bascule clair → sombre : toute la page change, pas seulement le fond.
- [x] Le choix survit au rechargement (`kh_theme`).
- [x] Les 58 pages sont lisibles en sombre (contrôlées une à une).

### Vue d'ensemble
- [x] 4 métriques réelles : visites du jour, paniers 14 jours, ventes payées, encaissé.
- [x] Graphique 12 mois dessiné en SVG à la main, à partir des paniers et des ventes.
- [x] Anneau de l'objectif du mois, avec le pourcentage atteint.
- [x] Champ « Objectif » + bouton **Enregistrer** → écrit en base, chiffre et anneau
      mis à jour immédiatement (250 000 testé).
- [x] Bouton **Rafraîchir** → recharge les données sans perdre la page.

### Ventes, trafic, marketing, clients
- [x] Sélecteur de période 7 / 14 / 30 / 90 jours → la courbe et les totaux suivent.
- [x] Courbe jour par jour, pages les plus vues, provenance, appareils.
- [x] Provenance et appareils : barres proportionnelles réelles.
- [x] Clients : contacts, ont acheté, à relancer, pays ; recherche, tri, filtre,
      pagination.
- [x] Export CSV des clients, des paniers et des ventes : séparateur `;`, **BOM**
      (Excel affiche les accents), en-têtes français.

### Prix & promotions (le cœur du SaaS)
- [x] Modifier un prix normal → **Publier sur le site** → `/api/config` renvoie le
      nouveau prix.
- [x] Activer une promo → le prix normal est **barré**, le prix promo et la remise
      s'affichent (publié 9 990 → 5 990, remise −40 %).
- [x] Promo plus chère que le prix normal → **refusée**, le produit garde son prix.
- [x] Sans base de données → **refus clair (409)**, jamais un prix qui s'évapore.
- [x] La vitrine suit dans la minute (cache 60 s), sans redéploiement.

### Commandes, transactions, factures, calendrier
- [x] Liste des commandes triée par date, avec état payé / en attente.
- [x] Facture : numéro lisible (`KS-202612-0002`), client, téléphone, référence de
      paiement, ligne du guide, total.
- [x] **Imprimer / PDF** ouvre l'impression du navigateur.
- [x] Fermeture par le bouton, par le voile, et par **Échap**.
- [x] Calendrier du mois : intensité jour par jour (visites), jour avec vente
      marqué, « meilleur jour », nombre de commandes du mois.

### Tableaux
- [x] Recherche plein texte instantanée.
- [x] Tri par colonne (croissant / décroissant, flèche affichée).
- [x] Filtre par état.
- [x] Pagination 8 lignes, numéros cliquables, « 1–8 sur 12 ».
- [x] Export du tableau en CSV.

### Graphiques
- [x] Courbe, barres, camembert, radar, radial : les cinq lisent les vraies séries
      (visites, ventes, sources) et se redessinent au changement de période.

### Formulaires, composants, pages
- [x] Champs texte, email, mot de passe, nombre, date, sélecteur, bascule, radio,
      zone de texte ; **Vérifier** valide l'email et pose un message clair.
- [x] Onglets, dialogue, carrousel, notifications (toasts), infobulles, menus
      déroulants, progression, rubans, pagination, étapes : tous actionnables.
- [x] 404 / 500 / 503 / Maintenance / Bientôt / Succès : vraies pages de l'admin,
      avec un chemin de retour.
- [x] Intégrations : **état réel** du service (stockage branché ou non, clé Chariow
      lue ou absente) — jamais un faux « connecté ».

### Téléphone (390 px)
- [x] Le menu sort de l'écran ; le burger l'ouvre ; un clic à côté le referme ; le
      contenu ne déborde pas horizontalement.
- [x] Les 58 pages tiennent à 390 px sans débordement.

### La déconnexion
- [x] Le cookie tombe, la porte revient, les données ne sont plus lisibles.

---

## 3. Ce que les tests ont réellement trouvé (et qui est corrigé)

| # | Défaut | Effet pour vous | Correction |
|---|---|---|---|
| 1 | `hashchange` écouté seulement à la fin du démarrage | **après la connexion, aucun lien du menu ne réagissait** — il fallait recharger | écoute posée dès le départ + contrôle « Clients puis Prix sans recharger » |
| 2 | `barreOutilsTableau()` appelée mais inexistante | la page **Clients** restait sur un écran de chargement éternel | appel supprimé, tableau rendu directement |
| 3 | aucune protection autour du rendu | une erreur = spinner sans fin | `try/catch` + écran « Réessayer » |
| 4 | « FCFA » coupé en deux lignes | métrique « Encaissé » illisible | `white-space: nowrap` |
| 5 | dialogues sans touche Échap | impossible de fermer au clavier | Échap ferme (facture comprise) |
| 6 | anneau de focus sur le contenu | cadre noir en travers de la page | neutralisé visuellement |
| 7 | calendrier qui débordait | cases 28–31 par-dessus la légende | hauteur bornée, « 2 v. » lisible |
| 8 | numéro de facture illisible | `KS-202612-AP_002` | `KS-202612-0002`, référence affichée |
| 9 | « Guides vendus » comptait les titres | affichait 1 alors que 2 guides étaient vendus | compte des exemplaires + détail par guide |
| 10 | période du trafic désynchronisée | « 14 jours » sélectionné, « sur 30 jours » affiché | la période affichée suit le sélecteur |
| 11 | deux rendus pouvaient se croiser | ouvrir une page pendant le chargement affichait la précédente (`#/404` → vue d'ensemble) | seul le dernier rendu demandé peint |

## 4. Deux corrections côté Chariow (`api/webhook/chariow.js`)

- Le **téléphone** de l'acheteur n'était jamais enregistré (`customer.phone.number`
  non lu) : absent des factures et des fiches clients. Il est désormais repris.
- La vente était datée de l'**arrivée du webhook** au lieu du paiement (`paid_at`) :
  une vente rejouée le lendemain apparaissait au mauvais jour, faussant la courbe
  et le calendrier. Elle suit maintenant l'heure du paiement (date future ou
  illisible ignorée).

## 5. Les captures

`captures-v94/` — 20 images, `node captures-v94.js` les refait en une minute :

| Fichier | Contenu |
|---|---|
| `00-porte.png` | la porte |
| `01` → `13` | vue d'ensemble, ventes, trafic, marketing, clients, prix, commandes, calendrier, courbe, tableau de données, formulaire, intégrations, composants (1440 px) |
| `14-facture` | une facture ouverte |
| `15-vue-ensemble-sombre` | le mode sombre |
| `16` → `19` | 390 px : vue d'ensemble, prix, clients, menu ouvert |
| `99-production.png` | la production le 22/12, après mise en ligne (données réelles : encore vides, l'état vide s'affiche) |

Les données de démonstration couvrent **30 jours de visites**, **8 mois de
paniers** et **5 ventes payées** — les courbes, le calendrier et les totaux sont
donc crédibles, sans un octet envoyé sur Internet.

## 6. La mise en ligne

- Commit `952b065` puis `b8709c1` puis `fdcf774` sur `main` (dépôt `RaceInf/kheops-set-motive`).
- Vercel construit tout seul à chaque poussée : `dpl_DeFwAC1xQHTwE4BCzjqVrn1m5anL` puis le
  suivant, **READY** et **PROMOTED** sur
  `https://kheops-set-raceinferieure-3364s-projects.vercel.app`.
- Sur la production : `check-live.js` **26 contrôles verts** (GA4, images webp, passerelle,
  webhook signé, aucune erreur JavaScript) ; puis, dans le navigateur, **40 pages ouvertes
  sans faute**, `/api/admin/orders`, `leads`, `journal`, `overview` et l'export **refusent
  bien en 401 sans cookie**, et `#/404` **s'affiche correctement juste après la connexion**.

## 7. Les portes de vérification

```
bash verify.sh
```

**14 portes, toutes vertes** : syntaxe · rendu et débordement (27) · ouverture en
haut de page (15) · fenêtre identique à Contact (15) · paiement Chariow (53) ·
GA4 (26) · `node --check` des 7 fichiers · **admin.html reconstruit** · 11 fichiers
autonomes · formulaire à 390 px (48) · SaaS (44) · **tableau de bord complet
(124)** · dossier de déploiement (26) → **Livrable OK**.

Rien n'est publié sans que ces portes soient vertes.
