# v98 — la refonte générale du tableau de bord

La vue d'ensemble reprend l'esprit du démo TailAdmin : animations d'entrée,
courbes en aire, jauge demi-anneau, carte du monde, table des commandes en
fiches sur téléphone. Tout est branché sur les données réelles de la boutique.

## Ce qui est affiché, et d'où vient le chiffre

| Bloc | Source |
|---|---|
| tuiles « Clients » et « Commandes », variations en pilule | clients uniques, ventes Chariow + paniers, comparaison à la semaine précédente |
| « Ventes sur 12 mois », barres pilule | paniers et ventes, mois par mois |
| « Objectif du mois », demi-anneau | `ETAT.config.objectif`, encaissé, encaissé du jour |
| « Statistiques », aire double Visites / Paniers, 7 / 14 / 30 jours, infobulle au survol | compteur maison (sans cookie) |
| « Clients par pays », carte du monde | `pays` du formulaire et `pays` des visites |
| « Commandes récentes » | les cinq dernières ventes, vignette du guide comprise |

## Côté serveur

- `api/hit.js` lit le pays de la requête (`x-vercel-ip-country`, repli
  `cf-ipcountry`), le valide (`^[A-Z]{2}$`) et l'enregistre avec la visite.
- `api/_store.js` incrémente `kh:pays:<jour>` (`HINCRBY`) et `lireStats`
  agrège la carte `stats.pays` renvoyée au tableau de bord.

## Téléphone (390 px)

- l'en-tête d'une carte met le titre en pleine largeur, les outils dessous :
  « Statistiques » ne se coupe plus et son sous-titre ne s'étire plus ;
- le tableau des commandes se replie en fiches : vignette et guide en haut,
  date et montant en dessous, état à droite ;
- la jauge de l'objectif se centre dans la hauteur libre de la carte.

## Mesures

| Contrôle | Résultat |
|---|---|
| `check-dashboard.js` | **163 contrôles** |
| `audit-resp.js` (278 → 1440 px, 10 pages) | **86 captures, aucun débordement** |
| `bash verify.sh` | **Livrable OK** |
| rendu semé 1440 / 1440 sombre / 834 / 390 | 2 tuiles, 12 barres, 1 aire, 4 pays, 5 commandes, 0 erreur JS |

Version servie : `?v=98`.
