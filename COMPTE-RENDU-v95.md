# v95 — le tableau de bord est-il vraiment relié au site ?

Compte rendu de l'audit demandé : le lien tableau de bord ↔ site, les clés une
par une, ce qui remplit quoi, à quoi sert chaque page, ce qui a été supprimé, et
la boîte de réception du formulaire de contact (recevoir **et** répondre depuis
le tableau de bord).

---

## 1. Ce qui était cassé, et qui ne se voyait pas

**Le formulaire de contact n'était relié à rien.**

Il ouvrait la messagerie du visiteur (`mailto:kheopset@gmail.com`) : le message
partait de son téléphone, ou ne partait pas du tout s'il n'avait pas de logiciel
de messagerie — et **rien n'arrivait dans le tableau de bord**. Aucun message
n'était conservé, aucun compteur ne bougeait, aucune trace n'existait. C'était le
seul endroit où le site et le tableau de bord ne se parlaient pas.

C'est corrigé (section 3). Tout le reste du lien, lui, fonctionnait : vérifié
route par route dans la section 2.

---

## 2. Le lien tableau de bord ↔ site, clé par clé

Chaque ligne a été vérifiée en local (fausse base Redis + serveur réel +
navigateur) **et** en production.

| Le site envoie | La route | Ce qui est écrit | Où on le voit dans le tableau de bord |
| --- | --- | --- | --- |
| Une visite (chaque page) | `POST /api/hit` | `kh:hit:<jour>`, `kh:page:`, `kh:source:`, `kh:appareil:` | **Trafic**, **Vue d'ensemble**, les 5 graphiques, **Calendrier** |
| Un panier validé (le formulaire des 4 champs) | `POST /api/checkout` | `kh:leads` + `kh:evenements` + `kh:compteur:*` | **Clients**, **Commandes**, **Journal**, l'export CSV |
| Un clic « acheter » | `POST /api/pay` | ouvre la passerelle Chariow (aucun montant n'est décidé par le site) | **Commandes** (état « passerelle ouverte ») |
| Un paiement terminé | `POST /api/webhook/chariow` (signé HMAC) | `kh:ventes` (datée de `paid_at`) | **Ventes**, **Transactions**, **Factures**, **Vue d'ensemble** |
| Les prix publiés depuis le tableau de bord | `PUT /api/admin/catalogue` → `GET /api/config` | `kh:config` | Le site public les affiche : prix barré, badge promo, remise calculée |
| **Un message de contact** (nouveau) | `POST /api/contact` | `kh:message:<id>` + `kh:messages` + `kh:evenements` | **Messages** (non lus, réponse), **Journal**, le compteur du menu |

Les clés d'intégration (page **Clés & intégrations**, qui lit `api/diag.js`) :
Redis Upstash (`stockage: "redis"`), Chariow (`CHARIOW_API_KEY`, produits
`prd_09id6x`, `prd_9d45hw`, `prd_9ss1pe`, webhook signé), GA4
(`G-TNY1XY2XXW`). Une clé absente ou refusée est dite en clair, avec la
conséquence (« les ventes Chariow ne remonteront pas »), pas un code d'erreur.

---

## 3. Le formulaire de contact, maintenant

### Ce qui se passe quand un visiteur écrit

1. Le navigateur envoie `POST /api/contact` (le formulaire ne dépend plus d'un
   logiciel de messagerie).
2. Le serveur vérifie : nom (2 lettres), adresse e-mail, message (10
   caractères), champ piège contre les robots, **5 messages par heure et par
   adresse IP**.
3. Le message est **toujours enregistré** — `kh:message:<id>`, avec sa date, son
   sujet, sa page d'origine. Il apparaît **non lu** dans **Messages**, et le
   compteur du menu s'allume.
4. Une alerte e-mail part si `RESEND_API_KEY` est posée (voir plus bas).
5. Le visiteur lit « Message reçu. Réponse sous 24 heures. » — et si le stockage
   est en panne, il reçoit l'adresse e-mail et le WhatsApp en secours, pas une
   erreur muette.

### Ce que vous faites, vous, depuis le tableau de bord

- **Lire** : un clic sur la ligne ouvre la conversation ; le message passe
  automatiquement en « lu » (et le serveur l'enregistre).
- **Répondre** : vous écrivez, le bouton envoie.
  - **Clé Resend posée** → la réponse part par e-mail, signée par vos réglages ;
    l'état devient « répondu ».
  - **Pas de clé** → la réponse est **quand même gardée** dans la conversation et
    votre messagerie s'ouvre avec le texte déjà écrit. Le message passe en
    « à envoyer ». Rien ne se perd.
- **Marquer lu / non lu**, **supprimer** (avec confirmation).

### Recevoir l'alerte sur votre adresse (5 minutes, une fois)

1. `resend.com` → compte gratuit (100 e-mails par jour, largement assez).
2. *API Keys* → *Create* → copiez la clé `re_…`.
3. Vercel → votre projet → *Settings* → *Environment Variables* :
   - `RESEND_API_KEY` = la clé ;
   - `CONTACT_EMAIL` = `kheopset@gmail.com` (facultative, c'est déjà la valeur
     par défaut) ;
   - `MAIL_FROM` (facultative) = `Kheops Set <contact@votredomaine>` dès que
     votre domaine sera vérifié chez Resend. Sans domaine vérifié, Resend
     n'accepte que l'adresse de test.
4. *Deployments* → *Redeploy*. C'est tout : la page **Réglages** affiche alors
   « E-mail branché » au lieu de « Pas encore branchée ».

Tant que la clé n'est pas posée, le tableau de bord **le dit franchement** (bandeau
bleu dans Messages, avertissement dans Réglages) — il ne fait pas semblant.

### Être prévenu, et répondre depuis sa boîte mail

L'alerte envoyée sur votre adresse contient **tout** : nom, adresse email, sujet,
date, texte entier, plus l'adresse du tableau de bord. Et surtout, l'en-tête
`Répondre à` porte **l'adresse du visiteur** : dans Gmail, un clic sur
« Répondre » écrit directement à la personne — rien à copier, aucun fil à
retrouver. Vous avez donc les deux chemins : votre boîte (rapide) ou le tableau
de bord (l'échange reste noté dans la conversation).

Un bouton **`Réglages → Envoyer un e-mail de test`** fait le tour de la chaîne en
un clic et affiche le résultat exact — ou la raison du refus, en français, et
quoi corriger. À faire une fois la clé posée.

**Ce qui a été constaté en production** : le compte Resend est
`raceinferieure@gmail.com`. Tant qu'aucun domaine n'est vérifié, Resend n'écrit
qu'à cette adresse — pas à `kheopset@gmail.com`. `CONTACT_EMAIL` a donc été
réglée sur `raceinferieure@gmail.com` dans Vercel, et la chaîne fonctionne :
l'e-mail de test et l'alerte d'un message sont partis (identifiants Resend
renvoyés). Pour recevoir aussi sur `kheopset@gmail.com`, deux solutions :
une redirection depuis `raceinferieure@gmail.com`, ou vérifier un domaine chez
Resend puis mettre les deux adresses dans `CONTACT_EMAIL` (séparées par une
virgule, c'est prévu).

**La limite à connaître** : Resend, tant qu'aucun domaine n'est vérifié, n'écrit
qu'à l'adresse du compte Resend. Vos alertes arrivent donc tout de suite ; en
revanche, répondre **au visiteur** depuis Resend (réponse directe ou accusé de
réception) demande de vérifier un domaine chez Resend et de mettre `MAIL_FROM`
sur ce domaine. En attendant, le bouton prépare le message dans votre messagerie
— et le tableau de bord le dit franchement au lieu de faire croire que c'est
parti.

### Réglages de réponse

Dans **Réglages → Vos réponses** : nom de signature, adresse de réponse,
signature ajoutée aux e-mails, et la case « envoyer un accusé de réception au
visiteur ». Enregistrés dans `kh:reglages`, ils s'appliquent aux réponses
suivantes.

---

## 4. À quoi sert chaque page (et ce qui a été supprimé)

Le menu passe de **58 entrées à 25**, en 6 groupes. Les entrées supprimées
n'étaient pas « à moitié utiles » : elles n'affichaient que des exemples figés,
ou faisaient doublon avec une page réelle.

| Page | À quoi elle sert vraiment | Données réelles |
| --- | --- | --- |
| Vue d'ensemble | Le mois en un écran : visites, paniers, encaissé, objectif, courbe 12 mois, dernières ventes | `/api/admin/overview` |
| Ventes | Ce qui est encaissé, par guide, avec les ventes Chariow lues à la volée | `orders` + `/v1/sales` |
| Trafic | Visites par jour, pages, sources, appareils | `stats` |
| Marketing | Ce qui amène les gens : sources, pages d'entrée, paniers par guide | `stats` + `leads` + `ventes` |
| **Messages** | **Nouveau.** La boîte de réception du formulaire de contact | `messages` |
| Clients | Toutes les personnes connues, avec recherche, tri, filtre, export | `leads` |
| **Ajouter un contact** | **Nouveau.** Quelqu'un écrit sur WhatsApp : on le saisit, il rejoint Clients et l'export | `POST contacts` |
| Guides | Les trois guides, leur état, leurs prix | `catalogue` |
| Prix & promotions | Publier un prix, une promo — le site change dans la seconde | `PUT catalogue` → `/api/config` |
| Commandes | Chaque panier et son état (passerelle, payé, abandonné) | `leads` + `ventes` |
| Transactions | Le détail des paiements, référence par référence | `ventes` |
| Factures | Une facture imprimable / PDF par vente | `ventes` |
| Calendrier | Ce qui s'est passé chaque jour du mois | `stats` + `ventes` |
| 5 graphiques | Courbe, barres, camembert, radar, radial — les mêmes chiffres, cinq lectures | `stats` + `leads` |
| Tableau simple / de données | Deux façons de lire les listes (recherche, tri, filtre, pagination) | `leads` + `ventes` |
| Journal | Tout ce qui vient de se passer, y compris les messages reçus | `journal` |
| Clés & intégrations | L'état réel de Redis, Chariow, GA4 — et ce qu'il faut faire si une clé manque | `diag` |
| Réglages | Réponses aux messages, objectif du mois, apparence, données (exports) | `reglages` + `catalogue` |
| Profil | Qui est connecté, comment changer le mot de passe, se déconnecter | `session` |
| Aide | Les questions qui reviennent sur les clés et les exports | texte |

**Supprimées** (et retirées du code, pas seulement du menu — plus aucune
fonction morte) : les 24 démonstrations de composants (alertes, avatars, badges,
boutons, cartes, carrousel, dialogues, menus, notifications, pagination,
popovers, progression, rubans, spinners, onglets, tooltips, vidéos, étapes…),
les pages 404, 500 et 503, « Bientôt », « Maintenance », « Succès », « Vide »,
« États vides », les gabarits de formulaire, et les écrans *Connexion*, *Mot de
passe*, *Double authentification* (le tableau de bord n'a qu'une porte : un mot
de passe). `Paramètres` devient `Réglages` et gagne les réponses types.

Une adresse tapée à la main qui n'existe plus affiche désormais **« Page
introuvable »**, proprement, au lieu d'une page blanche.

---

## 5. Ce qui a été vérifié, et comment

`check-dashboard.js` — **122 contrôles** dans un vrai navigateur (fausse base
Redis, aucun octet vers Internet). Le parcours du message y est complet :

- le **vrai formulaire du site** est rempli dans un navigateur ; une saisie
  incomplète est refusée avec la raison, un envoi correct affiche « Message
  reçu » et vide le formulaire ;
- le message apparaît **non lu** dans la boîte **et** dans le compteur du menu ;
- l'ouvrir le marque lu — vérifié côté serveur, pas seulement à l'écran ;
- une réponse vide est refusée avec un message clair ; une réponse écrite est
  conservée dans la conversation avec son état d'envoi ;
- marquer non lu / lu, supprimer (avec confirmation), disparition réelle du
  stockage ;
- les réglages enregistrés (nom, adresse, signature, accusé) reviennent du
  serveur et laissent une trace dans le Journal ;
- une adresse e-mail fausse dans « Ajouter un contact » est refusée sans rien
  écrire, une adresse valide rejoint Clients et l'export CSV ;
- le champ piège écarte un robot sans rien stocker ; un message incomplet est
  refusé en `400` ;
- une adresse inconnue affiche « Page introuvable » ;
- **25 pages** se peignent sans débordement à 1440 px, aucune erreur JavaScript,
  et tiennent à 390 px (menu hors écran → burger → fermeture).

Un défaut a été trouvé par ces contrôles et corrigé : marquer lu ou répondre
réécrivait toute la liste des messages — un message arrivé au même moment
pouvait être écrasé. Chaque message a maintenant **sa propre clé** : une
modification n'en touche qu'une.

`captures-v95.js` — **16 captures** (`captures-v95/`) : la vue d'ensemble avec
le compteur, la boîte remplie, un message ouvert, la réponse envoyée, les
réglages, l'ajout d'un contact, le journal, le formulaire du site avant et après
l'envoi, le message arrivé du site, et cinq vues à 390 px.

`check-mail.js` — **33 contrôles** avec une fausse API Resend (aucun e-mail
ne sort) : alerte, `Reply-To`, réponse, accusé, refus traduit, e-mail de test.

`bash verify.sh` → **15 portes**, **Livrable OK**. `?v=95`.

---

## 6. Ce qui reste à faire à la main

1. ~~Poser `RESEND_API_KEY`~~ — fait (`RESEND_API_KEY`, Production, type
   sensitive). Un redéploiement était nécessaire pour qu'elle prenne effet :
   c'est fait par le push.
2. Envoyer un vrai message depuis `/contact` en production, puis
   `Réglages → Envoyer un e-mail de test` pour voir la chaîne complète se
   dérouler sur votre adresse.
3. Pour pouvoir répondre **aux visiteurs** par e-mail (et activer l'accusé de
   réception), vérifier un domaine chez Resend et poser `MAIL_FROM`. Sinon, la
   réponse directe passe par votre messagerie, texte déjà écrit — sans perte.
