# Plan — les animations du modèle, section par section

Mesuré le 18 décembre 2026 sur `https://application-microsite-template-v1.21st.app/`,
avec trois sondes Playwright (`sonde.js`, `sonde3.js`, `audit-anim.js`) qui relisent
les styles calculés avant, pendant et après le défilement. Rien n'est deviné :
chaque chiffre ci-dessous vient d'une mesure sur le site du modèle et sur le nôtre
(`http://127.0.0.1:4300/`).

---

## 1. Ce que le modèle fait vraiment

**Son mécanisme.** Le modèle n'anime pas en CSS pur. Son JS pose des styles en
ligne, du type :

```html
style="translate: none; rotate: none; scale: none; opacity: 0; transform: translate(0px, 90px);"
```

C'est la signature de GSAP. Il combine donc **deux** systèmes :

| Système | Où | Effet |
| --- | --- | --- |
| `.reveal` (transition CSS) | 30 éléments | opacité 0→1 **et** `translateY(26px)→0`, 0,7 s, `cubic-bezier(.22,1,.36,1)` |
| styles en ligne (JS) | une dizaine d'éléments | décalages plus grands, propres à chaque bloc (90 px, −20 px, `scale`, `blur`) |

**Le point important** : chez le modèle, **30 éléments** montent, pas un de plus.
Chez nous : **61**. Voilà pourquoi « le texte monte partout » chez nous et pas chez lui.

## 2. Relevé section par section

| # | Section (modèle) | Ce qui bouge chez le modèle | Chez nous aujourd'hui |
| --- | --- | --- | --- |
| 1 | `#top` héros | `hero__inner` : `translate` piloté au défilement. Titre mot par mot, pastilles `am-rise-in` à 1 s / 1,12 s / 1,24 s. Aucun `.reveal`. | **identique** (0 `.reveal`, mêmes délais) |
| 2 | `#roles` | 5 `.reveal` : intro (2) + 3 `role-slot`. Le reste est au survol. | 6 `.reveal` — un de trop (`.combination__close`) |
| 3 | `#work` | 4 `.reveal` (intro 2 + `section-intro__side` + `extra`) + `work-slide__figure` et `work-slide__card` décalés de **108 px** en JS | 4 `.reveal` ✔ · lames empilées, pas de décalage 108 px |
| 4 | `#method` | 10 `.reveal` : intro 3 + 6 `step` + `manifesto` | **identique** (10) |
| 5 | `#why` | 3 `.reveal` d'intro **et** les 4 `.observation` en JS : `opacity 0`, `translateY(90px)` | 3 `.reveal` ✔ · **les 4 cartes ne bougent pas** (aplaties) |
| 6 | `#tools` | `toolfield__headline` : `scale(.7)` + `blur(28px)` → net. Pastilles placées par `data-angle`, `am-chip-float 5 s` en boucle, décalage par pastille | pastilles fixes, **`am-chip-float 0 s` : l'flottement est mort** |
| 7 | `#background` | frise : `chrono__track` translaté, `chrono__line` opacité, `chrono-stop__dot` **`scale(0)→1`**, années / h3 / org depuis `translateY(-20px)` + `opacity 0` | 3 `.reveal` d'intro ✔ · **points et textes de la frise sans animation** |
| 8 | `#personal` | 5 `.reveal` : intro 2 + 3 `personal-row` | `#regles` : 5 ✔ (même rôle) |
| — | (pas d'équivalent) | — | `#questions` : **28 `.reveal`** (26 lignes de FAQ), `#ecrire` : 2 |

## 3. Ordre de travail

Chaque étape est mesurée avant / après, puis capturée. On ne passe à la suivante
qu'une fois la précédente juste.

1. **La règle de révélation** — ramener 61 à la trentaine du modèle. La FAQ perd
   ses 26 révélations (elle n'existe pas chez lui ; ses `<details>` ont déjà leur
   ouverture comme animation). `.combination__close` perd la sienne.
2. **`#pourquoi`** — rendre aux 4 `.observation` leur montée de 90 px.
3. **`#outils`** — l'arrivée du titre (`scale` + `blur`) et l'flottement des pastilles.
4. **`#parcours`** — les points `scale(0)→1`, les textes depuis −20 px, la ligne.
5. **`#work`** — le décalage de 108 px des figures et des cartes.
6. **`#top`, `#roles`, `#method`, `#regles`, `#ecrire`** — vérification fine,
   rien à refaire a priori.

## 4. Ce qui est hors de portée, et pourquoi

Le modèle tire ses styles en ligne de GSAP. Nous n'embarquons pas GSAP : les mêmes
valeurs, les mêmes durées et les mêmes courbes sont reproduites en CSS + une
`IntersectionObserver`, ce qui donne le même résultat à l'œil et évite 70 Ko de
bibliothèque. La différence est technique, pas visuelle.

## 5. Mesure de réussite

- `.reveal` : **≈ 30**, et plus aucun sur la FAQ.
- `.observation` : `opacity 0` + `translateY(90px)` au repos, `0` une fois en vue.
- Pastilles : `am-chip-float 5s` en boucle infinie.
- Points de la frise : `scale(0)` au repos, `1` en vue.
- Aucune régression : `bash verify.sh` → Livrable OK, `node check-live.js` → 0 échec.
