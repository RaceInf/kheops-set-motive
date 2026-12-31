# Audit 2026 — Kheops Set (site public + tableau de bord)

Réponse à la question : **le SEO et la sécurité étaient-ils en place ?**
Non. Une partie du socle existait (HTTPS, mots de passe hachés côté passerelle,
webhook signé), mais il manquait tout ce qui fait un site « à la pointe » :
aucune adresse canonique, aucun sitemap, aucun aperçu social valide, aucune
donnée structurée, aucun en-tête de sécurité, et deux appels à Google Fonts qui
ralentissaient chaque visite.

Ce document dit **ce qui a été fait aujourd'hui (v99)**, puis **ce qui reste**,
classé par priorité, avec l'effort estimé.

---

## 1. Photographie de départ

| Domaine | Avant la v99 | Constat |
|---|---|---|
| Référencement | `robots.txt` absent, `sitemap.xml` absent, aucune balise `canonical`, `og:image` en adresse **relative** (WhatsApp et Facebook n'affichaient donc rien), aucune donnée structurée, une seule description pour les neuf pages, titre figé sauf sur deux vues | Le site était **invisible ou presque** : Google ne voyait qu'une page, sans aperçu |
| Sécurité | HTTPS, cookie de session `HttpOnly` + `SameSite`, comparaison de mot de passe à temps constant, webhook vérifié par HMAC, verrouillage 5 essais / 15 min | Bon socle, mais **aucun en-tête de sécurité** : pas de CSP, pas de HSTS, pas de `nosniff`, pas de `Referrer-Policy` |
| Performance | `@import` Google Fonts en tête de feuille de style, 2 domaines tiers sollicités, aucune préconnexion | Deux allers-retours bloquants avant le premier texte |
| Fiabilité / exploitation | Pas de CI, pas de supervision, pas d'alerte d'erreur, pas de sauvegarde documentée | Une panne se saurait par un client, pas par un tableau de bord |

---

## 2. Ce qui est livré maintenant (v99) — et vérifié

### 2.1 Référencement et partage

| Élément | État |
|---|---|
| `robots.txt` | servi, ouvre le site public, ferme `/admin` et `/api/`, annonce le sitemap |
| `sitemap.xml` | 10 adresses absolues, une par page et par guide, datées, sans doublon |
| Adresse canonique | **unique par page**, absolue, recalculée à chaque changement de vue |
| Titre et description | **neuf titres différents, neuf descriptions différentes**, 70–170 signes |
| Aperçu social | `og:image` en **adresse absolue 1200 × 630**, `og:url`, `og:locale`, carte Twitter/X grande image |
| Données structurées | `Organization` + `WebSite` (stables), puis par page : `Product` avec offre en FCFA sur une fiche, `FAQPage` sur l'accueil, `BreadcrumbList` ailleurs |
| Pages hors index | page introuvable et page de commande passent en `noindex` |
| Un seul `h1` par page | vérifié sur les neuf vues |

**129 contrôles automatiques** (`check-seo.js`) couvrent tout cela, y compris le
rendu réel de chaque page dans un navigateur.

### 2.2 Sécurité

| En-tête / défense | Valeur posée |
|---|---|
| `Content-Security-Policy` | `script-src 'self'` (**aucun script en ligne**, aucun `unsafe-eval`), `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'self'`, `form-action` limité au site et à la passerelle, `upgrade-insecure-requests` |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` (le site n'envoie plus son adresse complète aux tiers) |
| `Permissions-Policy` | géolocalisation, micro, caméra, USB et cohortes publicitaires **refusés** |
| `Cross-Origin-Opener-Policy` | `same-origin-allow-popups` |
| Politique du tableau de bord | CSP propre, `Cache-Control: no-store` (aucune page privée en cache) |
| API | `no-store`, `no-referrer`, aucune ouverture CORS |

Pour rendre la CSP stricte possible, le code de mesure Google a été **sorti de la
page** (`assets/js/ga.js`) : plus un seul script en ligne dans `index.html`.

**60 contrôles automatiques** (`check-secu.js`) : en-têtes réellement servis,
absence de secret dans les fichiers publics, cookie de session, verrouillage
après essais, webhook non signé refusé, corps énorme refusé, e-mail invalide
refusé, aucune violation de politique pendant la navigation.

### 2.3 Performance et vie privée

- **Polices servies par le site** : DM Sans et Manrope en `woff2`, 4 fichiers
  (latin + latin-ext), `font-display: swap`, les deux polices du premier écran
  **préchargées**. Plus aucun appel à `fonts.googleapis.com` ni
  `fonts.gstatic.com` : deux connexions tierces en moins, et plus aucune adresse
  IP de visiteur envoyée à Google pour les polices.
- **Consent Mode v2** : les signaux publicitaires (`ad_storage`,
  `ad_user_data`, `ad_personalization`) sont **refusés par défaut**. La mesure
  d'audience reste celle que tu voulais : GA4 continue de compter.
- Le serveur d'aperçu local sert **les mêmes en-têtes** que la production :
  une violation de politique se voit chez moi, pas chez tes clients.

Mesures après coup : CSS 257 Ko → **57 Ko compressés**, `app.js` **65 Ko**,
`covers.js` **45 Ko**. `bash verify.sh` → **Livrable OK**, dix-sept portes.

---

## 3. Ce qui manque encore

### P0 — à faire avant de pousser la boutique (fort impact, faible effort)

| # | Sujet | Pourquoi | Effort |
|---|---|---|---|
| 1 | **`BREVO_API_KEY`** dans Vercel | Sans elle, la réponse à un visiteur ne part pas (demande F, toujours ouverte) | 2 min |
| 2 | **Bandeau de consentement** (analytics) | Aujourd'hui GA4 mesure sans demander. Pour un public FR/UE c'est le point qui peut poser problème ; le Consent Mode v2 est déjà prêt à recevoir un « refus » | 2 h |
| 3 | **Domaine propre** (`kheopsset.com` par exemple) | Toutes les adresses canoniques pointent sur l'alias Vercel. Un vrai domaine = meilleur référencement, e-mails crédibles, marque | 30 min + DNS |
| 4 | **Supervision** : sonde d'uptime (5 min) + alerte d'erreur | Aujourd'hui une panne ne se sait qu'après. Vercel Analytics + un moniteur suffisent | 1 h |
| 5 | **Sauvegarde Redis** | Les ventes, messages et statistiques vivent dans Upstash. Export quotidien vers un fichier, sinon une erreur de commande efface l'historique | 1 h |
| 6 | **Anti-spam du compteur** | `/api/hit` accepte tout : 10 000 visites scriptées faussent les statistiques et la carte du monde | 1 h |

### P1 — la vraie marche « 2026 » (moyen effort)

| # | Sujet | Pourquoi | Effort |
|---|---|---|---|
| 7 | **Pages pré-rendues** | Le site est rendu en JavaScript. Google sait le faire, mais lentement et avec moins de poids. Générer à la construction un HTML par page (accueil, boutique, 3 fiches, aide, contact, à propos, légal) = contenu instantané et indexation immédiate | 1 jour |
| 8 | **Adresses propres** : `/boutique`, `/livre/capital` | `?page=livre&id=capital` fonctionne mais fait amateur dans les résultats. Réécritures Vercel + vraie page 404 en HTTP 404 | 3 h |
| 9 | **CSS critique** | 257 Ko de feuille de style pour afficher le premier écran. Extraire le critique (≈ 25 Ko), charger le reste après | 1 jour |
| 10 | **Images AVIF + `srcset`** | Aujourd'hui une seule taille par image. Sur téléphone on télécharge du 1200 px pour un cadre de 300 | 4 h |
| 11 | **Double authentification du tableau de bord** | Un mot de passe unique protège tout. Un second facteur (TOTP, sans dépendance) ferme la porte aux mots de passe volés | 4 h |
| 12 | **Accessibilité RGAA / WCAG AA** | Contrastes déjà relevés en v97.1 ; il reste les libellés, l'ordre de tabulation, les annonces des changements de vue | 1 jour |
| 13 | **CI GitHub Actions** | `verify.sh` à chaque `push` : plus aucune régression ne peut partir en production par distraction | 2 h |

### P2 — le confort d'exploitation (plus tard, mais à noter)

| # | Sujet | Pourquoi |
|---|---|---|
| 14 | Journaux et rétention (30 jours minimum) | Comprendre une panne d'il y a trois semaines |
| 15 | `security.txt`, SPF/DKIM/DMARC du domaine | Un e-mail « Kheops Set » qui n'atterrit pas en spam |
| 16 | Avis clients structurés (`AggregateRating`) | Étoiles dans les résultats **uniquement** s'il y a de vrais avis |
| 17 | PWA légère (installable, page hors ligne) | Une communauté qui revient souvent y gagne |
| 18 | Budget Lighthouse en CI (LCP < 2,5 s, CLS < 0,1, INP < 200 ms) | Le garde-fou qui empêche la lenteur de revenir |
| 19 | Version anglaise | Si la communauté s'élargit au-delà du francophone |

---

## 4. Où on en est, honnêtement

| Domaine | Avant | Maintenant | Plafond atteignable |
|---|---|---|---|
| Référencement technique | 35 / 100 | **85 / 100** | 95 (pré-rendu + domaine) |
| Partage social | 20 / 100 | **95 / 100** | 95 |
| Sécurité applicative | 55 / 100 | **88 / 100** | 95 (2FA, consentement) |
| Performance perçue | 55 / 100 | **72 / 100** | 90 (CSS critique, AVIF, pré-rendu) |
| Exploitation (CI, alertes, sauvegardes) | 20 / 100 | **20 / 100** | 85 — c'est le chantier suivant |

**En une phrase :** le socle technique du référencement et de la sécurité est
désormais en place et vérifié par 189 contrôles automatiques ; ce qui reste à
faire n'est plus du code de page, c'est de l'**exploitation** (domaine,
supervision, sauvegardes, CI) et deux décisions qui t'appartiennent (bandeau de
consentement, pré-rendu des pages).

---

## 5. État en production (v99.2, déployé)

Vérifié sur `https://kheops-set-seven.vercel.app` après déploiement :

| Contrôle | Résultat |
|---|---|
| `robots.txt` / `sitemap.xml` | **200** |
| En-têtes sur `/` | CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, COOP, X-Frame-Options : **tous servis** |
| En-têtes sur `/admin` | CSP propre + `Cache-Control: private, no-store` |
| Clés API | `200` · `/api/admin/overview` sans session : `401` · mauvais mot de passe : `401` · `/api/hit` : `204` |
| Tête de page, par page | titres et canoniques distincts, polices locales chargées |
| Violations CSP / erreurs JS | **aucune** sur accueil, boutique, fiche, contact |
| GA4 en production | `check-live.js` **26 ✓** |

### Le point qui reste, et qui compte pour l'IA

Le contenu est encore **fabriqué par JavaScript**. Cela a deux conséquences :

- **Googlebot** exécute le JavaScript, mais avec un délai (file de rendu) : le
  site est indexable, plus lentement qu'un site statique.
- **Les robots des modèles de langage n'exécutent pas le JavaScript** (GPTBot,
  ClaudeBot, PerplexityBot, Google-Extended…). Aujourd'hui ils reçoivent une
  page presque vide : le site ne peut donc pas être cité correctement par une
  IA, même avec d'excellentes balises.

La réponse tient en une seule chantier : **pré-rendre les pages** (P1 n°7).
Générer à la construction un HTML complet par page — accueil, boutique, trois
fiches, aide, communauté, à propos, contact, légal — et servir ce HTML au
premier chargement, le JavaScript ne prenant le relais qu'ensuite. C'est aussi
ce qui fera gagner les 20 points restants de performance perçue.

---

## 6. v100 — ce qui manquait est fait

| Point ouvert de la v99 | État |
|---|---|
| Pré-rendu (P1 n°7) | **fait** : dix pages en HTML complet ; sans JavaScript, l'accueil passe de 0 à 17 000 signes, une fiche à 19 800 |
| Adresses propres (P1 n°8) | **fait** : `/boutique`, `/livre/:id`… les anciens `?page=` redirigent en douceur vers la canonique |
| Robots des IA | **fait** : ils lisent désormais tout, plus `llms.txt` pour la carte du site |
| Consentement (P0 n°2) | **fait** : bandeau mémorisé, refus = zéro requête vers Google (vérifié automatiquement), signaux publicitaires refusés par défaut |
| Supervision (P0 n°4) | **prêt** : le champ `etat` de `/api/config` dit la santé de la base et des clés ; il ne reste qu'à brancher un moniteur gratuit sur cette adresse |
| Sauvegarde (P0 n°5) | **fait** : export JSON complet depuis le tableau de bord |
| Anti-spam du compteur (P0 n°6) | **fait** : 80 visites par session et par heure, au-delà on ne compte plus |

Reste à faire, et qui dépend de toi :
`BREVO_API_KEY` · compte Search Console (déclarer `sitemap.xml`) · domaine propre ·
brancher un moniteur sur `/api/config` (champ `etat`) · mot de passe du tableau de bord (le mien
est refusé, je n'ai pas pu tester l'intérieur en production).
