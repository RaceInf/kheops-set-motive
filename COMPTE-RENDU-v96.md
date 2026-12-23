# Kheops Set — compte rendu de la v96

**Trois demandes, trois réponses.** La réponse atteint maintenant le visiteur,
le tableau de bord bouge comme le démo TailAdmin, et il tient sur un téléphone,
une tablette et un grand écran.

Version `?v=96`. Livrable vérifié : `bash verify.sh` → **Livrable OK**, quinze
portes, **aucune erreur JavaScript**.

---

## 1. « Le visiteur ne reçoit pas » — c'est réparé, et prouvé

### Ce qui se passait vraiment

Votre capture montrait « non envoyé (copié dans votre messagerie) ». Le bouton
n'était pas en cause. La cause est du côté du service d'e-mail :

> **Resend, tant qu'aucun domaine n'est vérifié, n'écrit qu'à l'adresse du
> compte Resend.** Votre compte est `raceinferieure@gmail.com`. Chaque envoi
> vers un visiteur était donc refusé par Resend (`403`), et le code prenait ce
> refus pour une clé invalide — d'où un message à côté de la plaque.

Autrement dit : l'alerte qui vous prévenait, elle, partait (c'est votre propre
adresse). La réponse au visiteur, jamais.

### Ce qui a changé

1. **Deux fournisseurs d'e-mail** dans `api/_mail.js` : **Brevo** dès que
   `BREVO_API_KEY` est posée, sinon Resend. Brevo accepte une simple adresse
   d'expéditeur validée par e-mail — **aucun domaine, aucun DNS**.
2. **Le tableau de bord dit la vérité** : `/api/admin/reglages` et `/messages`
   renvoient `peutEcrireAuxVisiteurs`. Si c'est non, un bandeau orange explique
   la marche à suivre, avec le nom exact des variables. Si c'est oui, un
   bandeau vert l'affirme.
3. **Les refus sont expliqués dans le bon ordre** : « testing emails » passe
   avant le code HTTP (Resend répond `403` dans les deux cas), puis « adresse
   d'expéditeur non validée », puis « clé refusée », puis « trop d'envois ».
   Chaque message dit **quoi faire**, en français.

### La preuve, hors ligne

`tools/fake-brevo.js` rejoue l'API Brevo en local — aucun e-mail réel ne sort.
`check-mail.js` (**47 contrôles**) vérifie le trajet complet :

| Contrôle | Résultat |
|---|---|
| l'alerte part au propriétaire, `Reply-To` = visiteur | ✓ |
| **la réponse part au visiteur** (`to` = son adresse) | ✓ |
| l'objet devient `Re : …`, le texte est transmis | ✓ |
| le message passe à « répondu », la boîte le garde | ✓ |
| l'accusé de réception atteint le visiteur (si activé) | ✓ |
| « Sender not valid » → explication Brevo, en français | ✓ |
| sans clé : repli `mailto:`, rien n'est perdu | ✓ |
| clé fausse → « la clé BREVO_API_KEY est refusée… » | ✓ |

Et sur les captures : `captures-v96/08-reponse-envoyee-au-visiteur-1440.png`
montre « Répondus 1 », la pastille **répondu**, la mention « envoyé par e-mail »
et « Alerte e-mail branchée — vous et le visiteur ». Le script imprime aussi le
journal des envois :

```
→ kheopset@gmail.com      · [Kheops Set] Un avis sur un guide — Nadia Sow
→ nadia.sow@exemple.com   · Re : Un avis sur un guide
```

### Ce qu'il vous reste à faire (5 minutes, gratuit)

Sans cela, la réponse restera en repli `mailto:` en production.

1. Ouvrez un compte sur **brevo.com** (gratuit, 300 e-mails par jour).
2. *Senders & Domains → Senders* : ajoutez **kheopset@gmail.com**, cliquez sur
   le lien reçu par e-mail. (Pas de domaine à vérifier.)
3. *SMTP & API → API Keys* : créez une clé, elle commence par `xkeysib-`.
4. Dans Vercel → *Settings → Environment Variables* : ajoutez
   **`BREVO_API_KEY`** = votre clé (Production), puis **redéployez**.

Dès le redéploiement, le bandeau des Réglages passe au vert et « Envoyer la
réponse » écrit directement au visiteur. **Donnez-moi la clé et je fais le test
réel dans les deux sens** : envoi du formulaire, réception, réponse, réception
chez le visiteur.

---

## 2. Les animations du démo TailAdmin

Tout est **en CSS** (aucune bibliothèque, rien chargé de l'extérieur), et comme
le tableau de bord repeint son contenu, **chaque page rejoue ses animations**.

| Endroit | Mouvement |
|---|---|
| Cartes et chiffres | entrée en fondu qui monte, décalée de 50 ms carte par carte |
| Grands chiffres | ils **se comptent** de 0 jusqu'à leur valeur (520 ms) |
| Courbes | le tracé **part du premier point** et progresse (longueur mesurée), l'aire suit, les points apparaissent |
| Barres | elles **poussent du sol**, l'une après l'autre (40 ms d'écart) |
| Jauges / anneaux | remplissage de la gauche, anneau en zoom |
| Tableaux | lignes en cascade, survol qui éclaire |
| Menu, boutons | le lien glisse, le bouton s'enfonce au clic, le menu latéral suit le doigt |
| Tiroirs, fenêtres, notifications | entrée propre (glissement à droite, zoom) |

**Et un interrupteur** : *Réglages → Apparence → « Animations des graphiques et
des cartes »*. Il coupe réellement tout (`data-anim="non"`), s'en souvient au
rechargement, et le réglage système « réduire les animations » est respecté.

Vérifié par `check-dashboard.js` : la carte joue bien `kh-monte`, le chiffre est
compté jusqu'à sa valeur, la courbe connaît sa longueur (`--long`), les barres
poussent depuis le bas, la bascule coupe **et** rallume, et le choix survit à un
rechargement.

---

## 3. Le responsive : téléphone, tablette, ordinateur

Le tableau était mesuré à six largeurs (1440, 1280, 1024, 834, 768, 390) sur
dix pages. Avant : six débordements, dont des tableaux de **781 px dans un écran
de 390**. Après : **aucun débordement**, et les tableaux ne sont plus coupés.

| Largeur | Ce que vous voyez |
|---|---|
| ≥ 1281 px | menu 248 px, quatre cartes par ligne, chiffres alignés d'une carte à l'autre |
| 1025–1280 px | menu 218 px |
| 641–1024 px | deux cartes par ligne ; **les tableaux restent des tableaux**, plus denses : les six colonnes tiennent à 834 px |
| ≤ 760 px | marges resserrées, boutons pleine largeur, pagination sur deux lignes, notifications en bas |
| ≤ 640 px | **chaque ligne de tableau devient une fiche étiquetée** (Réf., Personne, Téléphone, Pays, Guide, Achat, Date) — plus rien à faire défiler de travers |
| ≤ 420 px | titres et chiffres réduits, actions empilées |

Détails corrigés au passage : cartes de graphique qui s'étiraient à la hauteur
de leur voisine, badge de tendance qui passait à la ligne, étiquettes d'axe qui
sortaient de l'écran, barre de recherche qui écrasait les filtres.

**Nouveau garde-fou** : `audit-resp.js` repasse les 6 largeurs × 10 pages et
signale tout débordement — c'est lui qui a trouvé les six problèmes.

---

## Les chiffres de la v96

| Porte | Résultat |
|---|---|
| `check-mail.js` | **47** ✓ (dont « LE VISITEUR REÇOIT LA RÉPONSE ») |
| `check-dashboard.js` | **142** ✓ (animations, bascule, tablette 834, fiches 390) |
| `check-admin.js` | 44 ✓ |
| `check-form.js` | 48 ✓ |
| `check-pay.js` | 53 ✓ |
| `check-dist.js` | 26 ✓ |
| `audit-resp.js` | 6 largeurs × 10 pages → **aucun débordement** |
| `bash verify.sh` | **Livrable OK** — quinze portes |
| `captures-v96.js` | **22 images** (1440, 834 et 390 px) |

---

## 4. En ligne, vérifié sur la vraie adresse

La v96 est **déployée** (`b6da581`, build Vercel `dPL_HczZfTJB…` READY, alias
`kheops-set-seven.vercel.app`) et contrôlée sur la production :

| Contrôle en production | Résultat |
|---|---|
| `check-live.js` | **26 ✓** — dont « la page charge bien la v96 du script » |
| animations servies | `data-anim="oui"`, la carte joue `kh-monte` |
| débordement horizontal | **0 px** en 1440 et en 390 |
| erreurs JavaScript | **aucune**, aux deux largeurs |
| état e-mail réel | `fournisseur: resend`, `peutEcrireAuxVisiteurs: false` |

Ce dernier point est exactement ce que le tableau de bord affiche désormais, en
clair : « Alerte e-mail branchée — les alertes arrivent, pas encore les
réponses », suivi du chemin Brevo. Vous voyez donc l'état vrai, pas une
promesse. Captures prises sur la production : `captures-v96/PROD-1440-*.png` et
`captures-v96/PROD-390-*.png`.

---

## Ce que je ne peux pas faire sans vous

1. **La clé Brevo** (§1) : elle débloque la réponse au visiteur en production.
   Je pose la variable, je redéploie, et je fais le test réel dans les deux sens.
2. Le test « dans les deux sens » en production demande cette clé : sans elle,
   je ne peux prouver que la moitié (l'alerte qui vous arrive). Tout le reste est
   déjà prouvé hors ligne, fournisseur compris.
