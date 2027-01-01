# Plan v203 — le héros qui reste debout, et GSAP

## 1. Ta remarque, vérifiée

Tu dis que le passage **« Application · Web Designer à → My combination »** ne
défile pas comme chez le modèle. Mesure faite sur le site de référence, un point
tous les 150 px :

| Défilement | `opacity` du héros | `scale` du héros |
| --- | --- | --- |
| 0 px | 1,00 | 1,000 |
| 150 px | 0,90 | 0,995 |
| 300 px | 0,80 | 0,990 |
| 450 px | 0,70 | 0,985 |
| 600 px | 0,60 | 0,980 |
| 750 px | 0,50 | 0,975 |
| 900 px | 0,40 | 0,970 |

C'est **linéaire** : −0,6 d'opacité et −0,03 d'échelle sur 900 px. Et le
mécanisme est visible dans son CSS :

```css
.hero-scene        { position: relative; z-index: 1; }
.hero-scene > .hero{ position: sticky; top: 0; z-index: 0; }  /* le héros reste */
.combination       { position: relative; z-index: 2; min-height: 100svh; background: var(--mist); }
```

**Le héros ne défile pas : il reste collé, rétrécit, pâlit, et « My combination »
passe par-dessus.** Chez nous, le CSS de ce mécanisme a bien été copié, mais la
`<div class="hero-scene">` qui l'enclenche **n'existe pas dans le HTML** : sans
elle, `position: sticky` n'a pas de parent à qui se coller, donc le héros défile
normalement. C'est toute la différence que tu vois.

## 2. Ta deuxième remarque — pourquoi « coder en HTML »

Réponse honnête : dans un navigateur, il n'y a pas d'autre langage que HTML, CSS
et JavaScript. Le modèle n'utilise pas un langage différent — il utilise
**GSAP**, une bibliothèque d'animation JavaScript. C'est pour cela que ses
éléments portent des styles en ligne du type `opacity: 0; transform: translate(0px, 90px)` :
c'est GSAP qui les écrit, image par image, en fonction du défilement.

Jusqu'ici je refaisais ces effets **à la main** en CSS et avec
`IntersectionObserver` : ça donne des entrées correctes, mais ça ne sait pas
« suivre » le défilement (le *scrub*), donc ce ne sera jamais identique.

**Décision : on prend GSAP.** Version 3, avec ScrollTrigger, **auto-hébergée**
dans `assets/js/vendor/` (116 Ko, aucun CDN, aucune requête vers un tiers).

## 3. Ce qui change, concrètement

| # | Geste | Fichier |
| --- | --- | --- |
| 1 | `<div class="hero-scene">` autour du héros → le héros se colle | `assets/js/app.js` |
| 2 | GSAP 3.13 + ScrollTrigger copiés depuis `node_modules/gsap/dist/`, chargés avant `app.js` | `assets/js/vendor/`, `index.html`, `app.js` |
| 3 | Le héros suit le défilement : `opacity 1→0,4`, `scale 1→0,97`, `scrub`, départ `top top`, fin `bottom top` | `assets/js/app.js` |
| 4 | Les animations maison passées en ScrollTrigger, mêmes valeurs : lames **108 px**, frise (`track`, `line`, points `scale 0→1`, textes `−20 px`), titre des outils (`scale .7`, `blur 28px`) | `assets/js/app.js` |
| 5 | `ScrollTrigger.kill()` à chaque changement de page, puis reconstruction : le site est une application à quatre pages | `assets/js/app.js` |
| 6 | Les bancs : `node --check`, `check.js`, `check-frame.js`, `check-dist.js` (nouveaux fichiers vendor) | `check-*.js` |

## 4. Mesure de réussite

- Héros : aux mêmes 7 positions de défilement, **les mêmes chiffres** que le
  tableau ci-dessus, à 0,01 près.
- `#roles` couvre le héros : à 900 px de défilement, le haut de `#roles` est à
  0 px et le héros est toujours à `top: 0` (collé).
- Aucune régression : `bash verify.sh` → Livrable OK, `node check-live.js` → 0 échec.
- Mobile 390 px : le héros collé ne provoque aucun débordement.

## 5. Ordre

1. Structure et CSS d'abord (la `hero-scene`), **sans** GSAP : on vérifie que le
   héros se colle et que `#roles` passe dessus.
2. GSAP ensuite, pour le fondu et l'échelle.
3. Puis les autres sections, une par une, avec la même méthode de mesure.

---

## 6. Résultat, mesuré en production

| Défilement | Modèle : opacité / héros collé / `#roles` | Nous : opacité / héros collé / `#roles` |
| --- | --- | --- |
| 0 px | 1 · 0 · 900 | **1 · 0 · 900** |
| 300 px | 0,8 · 0 · 600 | **0,8 · 0 · 600** |
| 600 px | 0,6 · 0 · 300 | **0,6 · 0 · 300** |
| 900 px | 0,41 · 0 · 0 | **0,40 · 0 · 0** |

Le héros se détache à la même hauteur (68 px) une fois `#roles` passé.

Effet de bord corrigé au passage : les pages se rouvraient **au milieu** après un
rechargement (la restauration de défilement du navigateur gagnait la course). Un
fichier de douze lignes, `assets/js/scroll-top.js`, chargé dans la tête et non
différé, règle la question — le script en ligne était refusé par la politique de
sécurité (`script-src 'self'`), ce qui est une bonne nouvelle en soi.

Portes : `bash verify.sh` → Livrable OK · `node check-live.js` → 30 contrôles,
0 échec. Commit `b3197c7`.
