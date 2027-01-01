# Plan — nouveau projet Kheops Set (v200)

> Le site actuel est **supprimé** et réécrit de zéro, sur le modèle de
> `application-microsite-template-v1.21st.app`. Le paiement — Chariow, le
> webhook, la base Redis, le tunnel — **reste identique**, à la ligne près.
> Rien n'est encore effacé : ce plan attend ton feu vert.

---

## 1. Ce qui disparaît

| Supprimé | Pourquoi |
|---|---|
| `style.css` (3 485 lignes) | refait à neuf : ~700 lignes, un système de composants, pas d'exceptions accumulées |
| `assets/js/app.js` (2 600 lignes de rendu) | refait à neuf : routeur court + 5 vues |
| Les pages `/boutique`, `/aide`, `/communaute`, `/apropos` | fusionnées dans la page unique du modèle |
| La démo de navigateur, les neuf cartes animées, les nuages, les dégradés | le modèle n'a rien de tel |
| `build.py` et les onze fichiers HTML autonomes | plus de sens sans les anciennes pages |
| `check.js`, `check-top.js`, `check-frame.js`, `audit-resp.js` | réécrits pour la nouvelle structure |

**Sauvegarde** : l'ancien site est archivé dans `_archives/kheops-v102/` et
reste dans l'historique git (`6179bd5`). On peut revenir en arrière à tout
moment d'une commande.

---

## 2. Ce qui reste **exactement identique**

| Conservé | Vérifié par |
|---|---|
| `api/pay.js`, `api/checkout.js`, `api/webhook/chariow.js` | `check-pay.js` (53 contrôles) |
| `api/_chariow.js`, `api/_store.js`, `api/_auth.js`, `api/_mail.js` | `check-admin.js`, `check-mail.js` |
| `api/admin.js` (prix, promotions, paniers, ventes, messages, export, sauvegarde) | `check-dashboard.js` (163 contrôles) |
| `admin.html` et son interface | idem |
| `data/`, `vercel.json` (routes, en-têtes, CSP), `robots.txt`, `sitemap.xml`, `llms.txt` | `check-secu.js` (72), `check-seo.js` |
| GA4 + Consent Mode + bandeau de mesure | `check-analytics.js`, `check-secu.js` |
| Le pré-rendu (`build-prerendu.js`), adapté aux nouvelles pages | porte 16 |

Autrement dit : **la machine à encaisser ne bouge pas**. On refait la vitrine.

---

## 3. L'architecture du nouveau site

Le modèle est une page unique. Un site qui vend a besoin de trois choses de plus :
une fiche par guide, un tunnel de commande, les mentions légales.

| Adresse | Rôle | Statut |
|---|---|---|
| `/` | **la page unique**, neuf blocs, tout le discours et tous les liens d'achat | neuf |
| `/livre/capital`, `/livre/code`, `/livre/protocole` | la fiche courte : sommaire, ce que tu reçois, prix, bouton | refait |
| `/commande` | le tunnel de paiement, rebranché sur `/api/pay` | refait, logique inchangée |
| `/legal` | mentions légales et confidentialité | refait |
| `/admin` | le tableau de bord | **inchangé** |

**Supprimées** : `/boutique`, `/aide`, `/communaute`, `/apropos`, `/contact`.
Leur contenu devient des sections de la page unique. Les anciennes adresses
renvoient vers `/` par une redirection 301, pour ne pas perdre le référencement.

---

## 4. Le système de design (le cœur du travail)

On prend la grammaire du modèle, pas son identité : Kheops garde sa couleur.

| Élément | Décision |
|---|---|
| Fond | ivoire `#faf8f3` ; blocs alternés `#f2eee4` ; cartes `#fffdf9` |
| Encre | `#141414` ; texte secondaire `#6b6862` ; gris des fins de phrase `#a8a49b` |
| Accent | or `#b08a3e`, utilisé une fois par écran, jamais en aplat |
| Titres | **Manrope** (déjà auto-hébergé, aucune police à télécharger), graisse 600, `clamp(34px, 6vw, 82px)`, interlettrage −0.035em |
| Texte | **DM Sans**, 16–19 px |
| Étiquettes | monospace système, 11 px, majuscules, interlettrage 0.2em |
| Rayons | 28 px (cartes), 20 px (fiches), 999 px (puces) |
| Grille | 1180 px, gouttières 24 px, sections de 96 px de haut |
| Mouvement | un seul effet : l'apparition douce des blocs (IntersectionObserver), désactivée si `prefers-reduced-motion` |

**Composants** (11, pas un de plus) : `eyebrow`, `display`, `lead`, `chip`,
`card`, `media-card`, `steps`, `timeline`, `tabs`, `faq`, `cta-row`.

---

## 5. Le contenu de la page unique

Neuf blocs, exactement la grammaire du modèle, avec la copie déjà validée en v101 :

| # | Bloc | Contenu |
|---|---|---|
| 1 | Héros | « Ce n'est pas ta motivation qui manque. C'est ta méthode. » + mascotte dans le titre + 4 repères + 2 boutons |
| 2 | Trois pièces | L'argent · La décision · Le temps → « Tu n'as pas trois problèmes. Tu as un ordre à mettre. » |
| 3 | Les trois guides | couverture plein cadre + fiche posée dessus, prix, lien d'achat |
| 4 | Ce qu'ils ne font pas | 3 cartes, l'honnêteté avant le paiement |
| 5 | Six étapes | de l'achat au troisième mois |
| 6 | Notre façon de parler | franc, jamais humiliant |
| 7 | Les neuf règles | liste numérotée serrée |
| 8 | Le parcours | jour 1 → jour 100 |
| 9 | Le code | trois choses que le Bâtisseur ne fait pas |
| + | Questions | la FAQ (26 réponses) |
| + | Premier pas | Protocole offert + les trois guides |

Le contrôle `check-copie.js` s'applique : phrases ≤ 22 mots, zéro mot interdit,
lisibilité ≥ 60, un seul titre. La copie actuelle passe déjà.

---

## 6. Les étapes d'exécution

| # | Livrable | Contrôle |
|---|---|---|
| 1 | Nouvelle base : `index.html`, `style.css` (système), `app.js` (routeur + vues vides) | `node --check`, page blanche servie |
| 2 | La page unique, neuf blocs + FAQ | captures 1440 / 390, 0 débordement, `check-copie` vert |
| 3 | Les fiches guides (3) | prix et boutons branchés sur `/api/pay` |
| 4 | Le tunnel `/commande` rebranché | `check-pay.js` **53 ✓**, `check-form.js` **48 ✓** |
| 5 | `/legal` + redirections des anciennes adresses | `check-seo.js` |
| 6 | Réglages : pré-rendu, sitemap, llms.txt, CSP, consentement, GA | portes 16 à 18 |
| 7 | Bancs réécrits, `verify.sh` complet, déploiement | **Livrable OK** en production |

**Ordre de sécurité** : à chaque étape, `check-pay.js` et `check-form.js`
tournent avant tout le reste. Si l'achat casse, on s'arrête et on répare : rien
d'autre n'a d'importance.

**Effort** : 7 étapes, une par échange. Les étapes 3 à 5 sont les plus longues.

---

## 7. Les risques, dits franchement

1. **L'achat** — c'est le seul point qui coûte de l'argent s'il casse. Il est
   isolé dans `api/`, qu'on ne touche pas ; le tunnel est rejoué par deux bancs.
2. **Le référencement** — supprimer quatre adresses peut coûter des positions.
   Parade : redirections 301, sitemap mis à jour, pré-rendu conservé.
3. **Le temps** — sept étapes, pas une soirée. Chaque étape laisse le site
   déployable : on peut s'arrêter après n'importe laquelle.

---

## État au 18 décembre 2026 — le chantier est fait

Le nouveau site existe dans `/home/user/kheops-v200/` et **les dix-huit portes
de `verify.sh` sont vertes** (« Livrable OK »).

| Porte | Résultat |
| --- | --- |
| `check.js` | 7 adresses × 3 largeurs, 0 débordement, 0 erreur JS |
| `check-top.js` | 14 contrôles : chaque page s'ouvre en haut |
| `check-frame.js` | 25 contrôles : en-tête et pied identiques sur les 5 pages, 5 largeurs |
| `check-pay.js` | **53** contrôles de paiement (inchangés depuis la v102) |
| `check-form.js` | **48** contrôles : le tunnel refuse une saisie fausse |
| `check-admin.js` | 44 contrôles (dont prix, promotions, paniers) |
| `check-dashboard.js` | 163 contrôles d'interface |
| `check-mail.js` | 47 contrôles d'e-mail |
| `check-analytics.js` | 27 contrôles GA4 (refus par défaut, `?ga=0`) |
| `build-prerendu.js` | 6 pages en HTML complet |
| `check-dist.js` | 28 contrôles sur `dist/` |
| `check-copie.js` | 29 contrôles : 2 176 mots, 9,4 mots/phrase, lisibilité 92 |
| `check-seo.js` | 130 contrôles |
| `check-secu.js` | 72 contrôles |

Copie mesurée de la page unique : **2 176 mots · 9,4 mots par phrase · phrases
de 22 mots au maximum · indice de lisibilité 92/100**.

### Ce qui a été porté sans y toucher

`api/pay.js`, `api/checkout.js`, `api/webhook/chariow.js`, `api/config.js`,
`api/hit.js`, `api/admin.js`, `api/contact.js`, `api/_store.js`,
`api/_chariow.js` : **aucune ligne modifiée**. Le formulaire du tunnel garde ses
identifiants (`#checkout-form`, `#co-*`), ses règles de vérification et ses
messages : c'est ce qui permet à `check-form.js` de rester vert à 48/48.

### Ce qui reste bloqué sur des accès, pas sur du code

1. **La mise en ligne** : le commit est prêt (`/home/user/deploy-repo`, commit
   `e9de566`) mais le `git push` demande un identifiant GitHub que le bac à
   sable n'a plus. Dès qu'un jeton est fourni (ou le dépôt poussé à la main),
   Vercel reconstruit et `node check-live.js` vérifie la production.
2. `BREVO_API_KEY` / `RESEND_API_KEY` : sans elles, le message de contact est
   enregistré dans le tableau de bord mais l'e-mail n'est pas envoyé.
3. Domaine propre + Search Console, et le mot de passe du tableau de bord.
