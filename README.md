# Kheops Set Motivation

Nouveau projet reconstruit à partir de zéro. Lancer localement : `node server.js`.

## Paiement Chariow
Le site comprend un formulaire et une fonction serveur, mais les paiements ne sont pas actifs sans configuration. Créer et publier les trois produits dans Chariow, joindre les ebooks et vérifier les prix (7 990 XAF, 3 995 XAF et gratuit). Dans l'hébergement Vercel, configurer `CHARIOW_API_KEY`, `CHARIOW_PRODUCT_CAPITAL`, `CHARIOW_PRODUCT_CODE`, `CHARIOW_PRODUCT_PROTOCOLE`. La clé doit avoir le droit `checkout.write` et ne doit jamais être exposée au navigateur. Redéployer et tester les parcours payants et gratuits avant ouverture. Chariow héberge la page de paiement et doit être configuré pour livrer les fichiers. Aucune base de commandes ni webhook de confirmation n'est inclus.

## Conversion
Le site utilise les taux de référence Frankfurter les plus récents (souvent quotidiens, pas des cotations continues) ; la date est affichée. Les montants EUR et USD sont indicatifs ; le paiement reste en XAF. Si le service est indisponible, les prix sont affichés en XAF.

## À compléter
Renseigner les mentions légales, les conditions de vente, la politique de confidentialité et les modalités de livraison et de remboursement. Les deux autres PDF fournis ne sont pas publiés dans la boutique : leur statut et leur prix n'ont pas été précisés. Les PDF restent dans le dossier d'uploads et ne sont pas exposés publiquement.

## Mise à jour : animations des cartes et icônes SVG

- La section « Dans l'esprit du bâtisseur » reprend le principe de la référence : la section reste fixée à l'écran, le défilement vertical fait glisser les cartes horizontalement.
- Chaque carte anime maintenant son contenu en boucle : la carte blanche apparaît, la ligne de validation se dessine, puis une pastille (blanche ou noire) descend, avec des halos qui bougent en parallaxe.
- Les animations se mettent en pause hors écran et se désactivent si le visiteur préfère réduire les animations.
- Tous les symboles ont été remplacés par des icônes SVG intégrées (aucun emoji), y compris les coches de la boutique et les boutons + / – de la FAQ.

## Section communauté : reprise de « New in 1.1.8 »

- Structure identique à la référence : petit titre, grand titre centré, phrase courte, onglets ronds, fenêtre de navigateur avec les trois pastilles, légende sous la fenêtre.
- Quatre onglets (Facebook, Instagram, YouTube, WhatsApp) avec le même état actif en pastille blanche, le survol et la navigation au clavier (flèches, début, fin).
- Le contenu change dans la fenêtre avec un fondu et une légère montée ; la légende et le bouton changent en même temps.
- La section apparaît en deux temps au défilement, comme la référence.
- Les écrans sont dessinés en HTML et CSS, donc nets à toutes les tailles, et se réduisent proprement sur téléphone.

## Section « Comment commencer » : reprise de « How it works »

- Même disposition que la référence : titre à gauche, colonne d'onglets étroite, trois cartes à droite.
- Chaque onglet a ses icônes, son titre, sa phrase et une fine barre de progression qui se remplit.
- Les cartes s'éclairent l'une après l'autre (anneau doré, ombre, numéro coloré) alors que les autres passent à 60 % d'opacité.
- Un minuteur unique enchaîne les neuf étapes ; il se met en pause au survol, au clavier et hors écran.
- Clic sur un onglet ou une carte pour aller directement à une étape, flèches du clavier pour changer d'onglet.
- Sur téléphone, les cartes s'empilent et restent toutes lisibles ; les animations se coupent si le visiteur préfère réduire les mouvements.

## Effets d'écriture, de curseur et de clic

- **Écriture** : le texte des cartes « Comment commencer » s'écrit caractère par caractère (52 ms par caractère) avec un curseur clignotant ; il recommence à chaque fois que la carte devient active.
- **Curseur simulé** : une flèche se déplace vers la ligne ou la phrase concernée, appuie, déclenche une onde dorée, puis le résultat apparaît (encadré doré dans le parcours, notification noire, surbrillance de la phrase).
- **Clic réel** : ondulation au clic sur les boutons, onglets, cartes de livres et cartes sociales, avec un léger enfoncement.
- Toutes ces animations sont coupées si le visiteur préfère réduire les mouvements (textes affichés directement, sans curseur).

## Section « Ce qui change » : reprise de « Features »

- Même grille en bento que la référence : trois colonnes, deux rangées de 300 px, une grande carte au centre qui occupe deux rangées, numérotation 01 à 05.
- Titre centré avec la première phrase en gris et la seconde en noir.
- Chaque carte contient une vignette animée en haut et le texte en bas, avec un dégradé qui protège la lisibilité.
- Les cinq vignettes bouclent avec le même langage d'animation que la référence : notification qui descend, lignes qui apparaissent en décalage, balayage lumineux sur la page, coches qui se posent.
- Les cartes apparaissent en cascade au défilement, puis les vignettes démarrent ; tout se coupe si le visiteur préfère réduire les mouvements.
- Le message sur l'auteur anonyme est conservé dans la cinquième carte.

## Section « Ce qui change » — recalage sur la référence (v10)
La section a été reconstruite à partir des règles réelles de `tryminmin.com/#features`, pas seulement de son idée :
- **Fond** `.fb-sky` : dégradé vertical blanc → crème → sable → blanc, plus deux halos radiaux doux (16 % / 36 % et 86 % / 60 %).
- **Carte** : verre dépoli `blur(18px) saturate(1.15)`, fond `blanc 62 % → 34 %`, liseré interne 0,7 px + reflet 1 px, ombre `rgba(120,80,40,.3) 0 30px 60px -40px`, rayon 20 px.
- **Vignette** : `mask-image` qui fond les 96 → 124 derniers pixels, donc le texte reste net en bas.
- **Grille** : 3 colonnes, rangées de 300 px, `gap` 16 px, `max-width` 1020 px, carte 03 sur deux rangées.
- **Composition des vignettes** : encoche noire (78 % / 34 % de largeur), panneaux translucides `blanc 45 %`, lignes à pastille, valeurs alignées à droite, brouillon surélevé avec badge dégradé + dithering + ligne de scan, panneau en pointillés pour la carte 05.
- **Animations** : mêmes durées et courbes (`cubic-bezier(.22,1,.36,1)`) — descente de l'encoche 6,5 s, brouillon 6 s, correction des lignes 8 s, scan 8 s, apparition 6 s, synchro 7 s ; déclenchement à l'entrée dans l'écran, coupées si `prefers-reduced-motion`.
- **Responsive** : 2 colonnes ≤1024 px (carte 03 pleine largeur, 492 px), 1 colonne ≤700 px (carte 03 à 472 px, brouillon ancré en bas, plus aucun texte masqué).

## Section « Dans l’esprit du bâtisseur » — recalage sur `#tour` de la référence (v11)
Reconstruction complète d'après le balisage et les mesures réels de « Inside Minmin » :
- **En-tête** sur deux colonnes : surtitre 14 px, titre `clamp(32px,3.3vw,46px)` en deux tons (gris 50 % puis noir), paragraphe de 16 px aligné sur la dernière ligne, 420 px de large.
- **Piste horizontale** pilotée par le défilement vertical : scène collante de `100svh`, piste `translate3d` calculée sur la distance réelle, rembourrage `max(5vw, (100vw − 1440)/2 + 72px)` pour laisser les cartes sortir à droite.
- **Carte** : 400 × 500 px (mobile `min(82vw,330px)` × `min(440px, 100svh − 290px)`), rayon 24 px, dégradé vertical champagne → ivoire, deux halos blancs et un halo sable flous.
- **Vignette** : contenu à 86 % de largeur, centré, échelle 0,84 en mobile ; parallaxe à deux profondeurs (0,14 et 0,04).
- **Composants recopiés** : bulle `blanc 70 %` avec surtitre 11 px, barre vocale noire (fermer, mascotte, forme d’onde, valider), carte blanche cerclée d’un filet 1 px avec grande ombre douce, encoche noire à 54 %, tuiles pastel, panneau pointillé, pastilles d’état.
- **Légende sous la carte** : numéro 13 px, titre 15,5 px, description 15 px.
- **Pied** : bouton noir à gauche, filet de progression de 280 px à droite qui se remplit au défilement.
- **Animations** : entrée décalée à l’apparition, forme d’onde qui respire, barres qui poussent, anneau qui tourne ; tout est coupé si `prefers-reduced-motion`.

## Animations des cartes du parcours (v12)
La référence n'anime pas ces cartes en CSS : les valeurs sont poussées image par image par un ressort (type framer-motion). Le site refait donc la même chose avec un petit moteur de ressorts (raideur 170, amortissement 26, pas de 32 ms max), déclenché à l'entrée de la carte dans l'écran :
- **Encoche qui grandit** (cartes 02, 03, 08) : `height` 20 px ↔ hauteur réelle du contenu, `width` 34 % ↔ 78 %, ressort d'environ 0,55 s ; le texte apparaît en opacité + translation 6 px avec 120 ms de retard. Cycle : ouverte à 0,5 s, refermée à 3,96 s, période 7 s.
- **Forme d'onde** (cartes 01, 06, 09) : dix barres dont la hauteur est tirée au hasard entre 2 et 13 px toutes les 90 ms, avec `transition: height 75ms linear`, plus la mascotte qui tremble (`translateY` et `scale`) ; la voix s'arrête à 2,75 s, les barres retombent à 3 px.
- **Carte « Kheops a retenu »** (cartes 01, 06, 09) : entrée en ressort (opacité 0 → 1, translation 14 px → 0) à 2,86 s, sortie à 6 s.
- **Lignes qui arrivent une par une** (cartes 04, 05, 07) : opacité 0 → 1 et translation 9 px → 0, décalage de 230 ms par ligne, sortie à 5,4 s.
- Les cartes hors écran mettent leur cycle en pause ; en `prefers-reduced-motion`, les encoches restent ouvertes et tout est figé.

## Régression corrigée (v13)
En remplaçant le bloc CSS du parcours, la règle globale des icônes a été supprimée par erreur : `.ic{width:1em;height:1em;display:inline-block;flex:none;vertical-align:-.125em;line-height:1}`. Sans elle, tous les SVG du site reprenaient la taille de leur conteneur (flèches géantes, icônes invisibles, mises en page cassées). La règle est rétablie et les numéros de version des fichiers passent à `?v=13`, pour forcer le rechargement.

## Le concept du bâtisseur (v16) — sans section nouvelle
Aucune section ajoutée : les sections existantes ont été réécrites.
- **Hero** : « Personne ne viendra te sauver. C'est la meilleure nouvelle de ta journée. », « Le code du bâtisseur. Rien d'autre. », et la maquette devient « L'ARSENAL — Trois outils. Pas trois rêves. ».
- **Le déclic** : « Tu n'as pas un problème de volonté. Tu as un problème de méthode. Personne ne viendra… » ; les quatre chiffres deviennent 1 heure fixe / 90 jours / 0 excuse / l'infini.
- **Le parcours** : neuf règles réécrites (Tu commences petit, ou tu ne commences pas ; Ce que tu promets, tu le tiens ; Ton attention se paie ; Le compte ne ment pas ; Le cercle trie, ou il coule ; Se forger, pas se distraire ; Ton chemin ne se compare pas ; Non est une phrase complète ; La durée décide) et sous-titre « Neuf règles. Aucune excuse. ».
- **Comment commencer → La méthode** : Constat, Tranchage, Exécution, trois onglets et neuf étapes, avec les cartes animées existantes.
- **Ce qui change** : « Ce qui change. À partir de ce soir. » et cinq titres de comportement.
- **FAQ** : deux questions réécrites (« Qui est derrière Kheops Set ? », « Que trouve-t-on dans le canal WhatsApp ? »).
- **Fin de page** : « Personne ne viendra. C'est déjà bon signe. » et bouton « Choisir mon outil ».
Navigation et bouton du bandeau laissés tels quels.

## Captures d'écran des pages (v17)
`const communityShots={facebook:'',instagram:'',youtube:'',whatsapp:''};` — il suffit de remplir une clé avec le chemin d'une image (`assets/web/facebook.webp`) pour que la capture remplace l'écran simulé dans la fenêtre de navigateur, sans rien changer au reste. L'image est recadrée en haut (`object-fit:cover;object-position:top center`) dans la fenêtre de ratio 1120 × 728.

## Captures des réseaux (v18)
Les trois captures fournies sont placées dans la fenêtre de navigateur de la section « La communauté » : `assets/web/facebook.webp`, `instagram.webp`, `youtube.webp` (1920 px de large, webp qualité 82). Sur ordinateur et tablette, l'image est calée sur la largeur de la fenêtre et le bas se fond dans la couleur de fond de chaque réseau ; sur téléphone, elle remplit la fenêtre et se cale sur le bloc d'identité de la page (`object-position:14% top`). L'onglet WhatsApp garde l'écran simulé.
Les images sont intégrées en base64 dans `kheops-set-autonome.html` par `build.py`.

## Section « Nos guides » (v19) — tableau de prix de la référence
La grille de cartes est remplacée par le tableau de la référence (tryminmin, `#pricing`) :
- panneau de verre unique, `max-width:1080px`, rayon 28px, `rgba(255,255,255,.55)` + `backdrop-filter:blur(18px)`, anneau 1px, ombre douce ;
- trois colonnes séparées par un filet, en-tête sur fond `white/.4` (thème, titre, promesse, prix 48px, mention), liste de bénéfices à cases cochées, puis pied avec bouton pleine largeur ;
- badge noir « RECOMMANDÉ » posé sur le filet du pied, au centre de la colonne du milieu ;
- fond de section en dégradé crème → pêche + nuages filaires qui dérivent (masqués sous 1024px) ;
- sous le panneau : « Une question avant de choisir ? Écris-nous. » et « Les prix sont en FCFA, payés une fois. Chaque guide se lit seul. Des questions ? » (l'ancienne note EUR/USD, fausse depuis le passage au XAF seul, a disparu).
- `#faq` ajouté sur la section FAQ pour que le lien « Des questions ? » fonctionne.
- Sous 1024px : colonnes empilées, filets horizontaux, largeur max 560px.

## Agrandir la fenêtre de la communauté (v20)
Un bouton « Agrandir » (icône quatre coins, 23 px de haut) est posé dans la barre de la fenêtre, à droite. Un clic sur le bouton ou sur l'écran ouvre un aperçu plein écran : voile sombre flouté, la même fenêtre de navigateur agrandie (max 1 180 px, ou `82vh × ratio`), la capture entière visible. Fermeture par le bouton rond, un clic à côté ou Échap ; le défilement de la page est bloqué pendant l'aperçu et le focus revient au bouton. `--ar` vaut 1.839 pour les captures et 1.538 pour l'écran simulé WhatsApp.

## Couvertures en 3D (v22)
Les listes de key points ont disparu du tableau des guides. À leur place, chaque colonne montre son livre en maquette 3D, construite en CSS (aucune image de mockup externe) :
- `perspective:1500px` sur `.book3d`, volume `rotateY(-21deg) rotateX(5deg)` sur `.book3d-in` ;
- bloc de pages `.book3d-pages` décalé à droite et en bas (filets `repeating-linear-gradient` papier) qui dépasse sous la couverture et donne l'épaisseur ;
- `.book3d-front::before` ombre de pliure sur le chant gauche, `::after` reflet diagonal, ombre portée douce sous le livre ;
- couvertures haute résolution `assets/web/{capital,code,protocole}-hi.webp` (760 px, 760 px, 440 px), intégrées en base64 dans la version autonome ;
- au survol, le livre pivote de -21° à -13° et monte de 6 px (`prefers-reduced-motion` respecté).
Les informations utiles des anciennes listes ont été remontées dans l'en-tête : « 49 pages · PDF », « Sept principes · PDF », « PDF · sans carte bancaire ».

## FAQ (v23) — anatomie de la référence, 40 questions
- Deux colonnes `0.85fr / 1.15fr`, écart 80 px ; l'en-tête de gauche est collant (`top:112px`) : eyebrow FAQ, h2 `clamp(32px,3.3vw,46px)`, phrase avec lien souligné vers Contact.
- À droite, les volets : carte blanche `border-radius:18px`, anneau 1px (`rgb(23 24 23/.07)`, renforcé à l'ouverture), question 16 px medium `padding:20px 24px`, pastille ronde de 28 px à droite.
- Pastille fermée : fond crème `#f6efdf`, plus doré `#a8853f`. Ouverte : fond doré, icône blanche tournée de 45° (le + devient ×). Transition de `.3s`.
- Réponse : `grid-template-rows:0fr → 1fr` (animation sans hauteur calculée en JS), texte 15 px/1.6 à 62 %.
- Un seul volet ouvert à la fois ; le premier est ouvert au chargement ; `aria-expanded` et `aria-controls` à jour ; `&nbsp;` inséré devant `? ! : ;`.
- 40 entrées couvrant : le contenu, l'auteur anonyme, l'ordre de lecture, le format, les prix, la devise, les moyens de paiement, la livraison, l'absence de compte, la confidentialité, le canal WhatsApp, le contact, les limites (pas un conseil financier).

## FAQ v24 — réécrite depuis le manuscrit
27 questions, réponses développées, toutes adossées au contenu réel des PDF (`txt/capital.txt` etc.) : budget zéro-famille (ch. 2), urgence vs incompétence, hémorragie / boule de neige / audit de la hachette (ch. 3), actif-passif et règle des 72 heures (ch. 1 et 4), loi de Parkinson, jeûne de trente jours et tabouret (ch. 5), temps de levier et croisement de compétences (ch. 6), audit de remplaçabilité (ch. 7), moteurs/neutres/ancres et démission silencieuse (ch. 8), les trois étapes du Protocole, les 7 principes du Code.

## « À toi de jouer » v27 — mise en page de la référence
La bannière arrondie et centrée est remplacée par la section finale de tryminmin (`#download`) : fond dégradé crème → pêche avec nuages filaires qui dérivent, grille `1fr / 460px`.
- Gauche : eyebrow, h2 `clamp(34px,3.6vw,50px)`, paragraphe de 17 px, trois points avec pastille blanche et coche dorée.
- Droite : carte de verre `rgba(255,255,255,.8)` + `blur(18px)`, rayon 24 px, ombre douce ; dedans un panneau crème avec la pastille OFFERT, le titre du Protocole et sa promesse, puis deux boutons pleine largeur (Télécharger le Protocole, Voir les trois guides) ; sous la carte, la ligne « PDF · téléphone, tablette, ordinateur ».
- La mascotte qui débordait en bas à droite de l'ancienne bannière a disparu ; elle reste dans le hero.

## Pied de page v28 — le panneau et le grand nom
Le fond sombre (`#171817`) est remplacé par la structure du pied de page de la référence : un panneau arrondi posé dans la page, avec un halo doré qui monte du bas.
- `.site-footer` : `padding:64px 12px 12px` ; `.foot-panel` : rayon 28 px, `#f4f0e7`, `overflow:hidden` ; `.foot-glow` : trois dégradés radiaux dorés (`#f2d8a6`, `#e9cb92`, `#f8e6c8`) ancrés en bas.
- `.foot-inner` : `calc(100% - 2 * clamp(28px,7vw,200px))`, max 1408 px — la même marge latérale que la référence.
- Ligne haute : la marque + la baseline « Des idées simples. Une vie à construire. » à gauche ; « Suis-nous » + quatre pastilles rondes de 36 px (Facebook, Instagram, YouTube, WhatsApp) à droite, séparées par un filet 1 px `rgb(23 24 23/.1)`.
- Cinq colonnes de liens : Les guides, Le mouvement, L'aide, Nous joindre, Légal. Filets verticaux entre les colonnes à partir de 1024 px (`1px rgb(23 24 23/.1)`), passage à trois colonnes en tablette, deux en mobile. Tous les liens mènent à une page réelle (WhatsApp, `tel:`, `mailto:`, mentions légales).
- Le grand mot : `.foot-mark span` en `clamp(58px,17.5vw,280px)`, `line-height:1`, `letter-spacing:-.065em`. Il est centré et ne dépasse jamais la colonne (vérifié à 1440/768/390 : 1 181/628/283 px pour une largeur utile de 1 214/636/330 px).
- Ligne de copyright de 12 px, avec la mention « Prix et paiements en FCFA (XAF) » : l'ancien bloc `#rate-info`, logé dans le footer sombre, a disparu avec lui.
- Piège rencontré : les motifs de suppression `footer{…}` ont d'abord emporté `.tour-footer{…}` et une règle d'un `@media` — d'où dix-neuf échecs de `check.js` et un débordement de 383 px. Les règles supprimées le sont maintenant par correspondance exacte, une par une.

## En-tête v29 — la barre puis la pilule de verre
L'ancienne barre crème collée en haut de page est remplacée par la mécanique de la référence (relevée dans son bundle : `.nav-pill` + `::before` en verre).
- `<header class="site-head">` est `fixed`, transparent, hauteur 72 px, grille `1fr auto 1fr` : marque à gauche, navigation centrée, devise + bouton à droite. La marge latérale suit `--nav-x` (24 px, 40 px dès 768 px, 72 px dès 1 280 px) comme `min(100%,1440px)` chez la référence.
- Au moindre défilement (`scrollY > 10`) la pilule passe à `min(860px, 100% - 28px)`, hauteur 56 px, marge haute 12 px, rayon 28 px. Transition de 700 ms en `cubic-bezier(.22,1,.36,1)` sur largeur, hauteur, marge, padding et rayon.
- Le verre est un `::before` : `backdrop-filter: blur(18px) saturate(1.9) brightness(1.04)`, dégradé blanc 46 % → 18 % → 34 %, trois liserés internes, anneau `rgba(23,24,23,.07)` et ombre `0 16px 36px -16px`.
- Navigation en 14 px medium (13 px sous 1 000 px), chaque lien dans une pastille au survol ; le lien de la page courante reçoit `aria-current` et reste teinté.
- Le bouton noir rétrécit au défilement (42 → 38 px) ; sous 1 000 px son libellé passe à « La boutique » pour ne pas déborder.
- Sous 800 px : navigation masquée, bouton hamburger rond à deux traits qui se croisent en croix, panneau plein écran crème avec liens de 31 px qui montent en cascade (délais 60/120/180/240 ms), verrou de défilement, fermeture par Échap, par un lien ou en revenant au-delà de 800 px.
- `.hero` et `.page-intro` reçoivent la hauteur de l'en-tête en padding (139 px et 174 px) pour que rien ne passe dessous. Respect de `prefers-reduced-motion`.

## Animation du grand nom (v29) — l'effet de la référence
Trouvé dans le bundle de tryminmin (`function Rp`) : au survol du mot, le mot se floute (`blur(22px)`, opacité .5, échelle .97) et une mascotte surgit au centre avec un ressort et un dandinement.
- `.foot-mark` porte `role="img"`, `tabindex="0"` et une `.foot-mascot` superposée.
- Survol, focus clavier ou appui (mobile) : le mot passe en `blur(22px)` en 450 ms, la mascotte arrive de 40 px plus bas en `cubic-bezier(.34,1.56,.64,1)`.
- La mascotte danse ensuite en boucle (`foot-wiggle` 1,3 s, rotations 0/-14/11/-9/6/0, délai .25 s), comme les keyframes `rotate` de la référence.
- Image : `assets/web/mascot-hi.webp` (520 px), détourée du fond blanc par canal alpha calculé sur la luminance et démattée, puis `drop-shadow` — elle flotte au lieu de poser un disque blanc. Animation coupée en `prefers-reduced-motion`.

## Pages créées pour les liens du pied de page (v29)
Le pied de page pointait vers des pages vides ou inexistantes. Trois corrections :
- **`?page=aide`** (nouvelle) : « Comment acheter » en trois étapes, « Recevoir mon guide » en trois étapes, puis un bloc « Nous répondons nous-mêmes » avec WhatsApp, email et renvoi vers la FAQ. Chaque bloc a son ancre (`#acheter`, `#recevoir`).
- **`?page=legal`** réécrite : elle disait « Informations à compléter ». Elle contient désormais trois articles ancrés — `#mentions`, `#cgv`, `#confidentialite` — avec les seules informations vraies (contact, prix en XAF, paiement Chariow, livraison par email, aucune donnée bancaire conservée, aucun cookie publicitaire). Le seul point encore inconnu, l'hébergeur, est écrit noir sur blanc.
- « Les questions fréquentes » menait à l'accueil sans ancre : il pointe maintenant sur `?page=accueil#faq`. Un petit script fait défiler jusqu'à l'ancre après le rendu (le routeur est côté client), et `scroll-margin-top:104px` évite que l'en-tête fixe ne recouvre le titre visé.
- Audit automatique des 28 liens distincts du site : 19 liens internes, tous résolus (page existante + ancre présente).

## v30 — le rythme de la référence, mesuré puis appliqué
Valeurs relevées directement sur tryminmin.com (desktop et mobile) et reportées à l'identique :

| Élément | Référence | Avant | Maintenant |
|---|---|---|---|
| h1 (hero) | 80 px / 42,9 px, interligne 1.02, approche -0.045em | 86 / 46,8 | 80 / 42 |
| h2 de section | 46 px / 32 px, interligne 1.08, approche -0.035em | 62, -0.045em | 46 / 32 |
| h2 de la section guides | 56 px / 34 px | 62 | 56 / 34 |
| chapô | 18 px | 16-17 px | 18 px |
| phrase du déclic | 43,2 px / 28 px, interligne 1.2 | 53 px | 43,2 / 28 |
| tour | pt 96 | 70 (mobile) | 96 |
| communauté | 96 / 96 | 96 / 110 | 96 / 96 |
| méthode | 112 / 112 | 80 / 80 (mobile) | 112 / 112 |
| Facebook | 96 / 96 | 72 / 72 (mobile) | 96 / 96 |
| guides | 112 / 96 (mobile 80 / 96) | 110 / 110 | 112 / 96 |
| FAQ | 112 / 112 (mobile 80 / 80) | 110 / 110 | 112 / 112 |
| à toi de jouer | 112 / 112 | 110 / 120 | 112 / 112 |

Au passage, deux défauts corrigés :
- le chapô des blocs centrés était en `display:flex` : le texte se collait au bord gauche au lieu de se centrer sous le titre ;
- le h2 du parcours restait à 30 px sur mobile au lieu de 32.

## v30 — la bande défilante est désormais bornée
La bande des réseaux défilait à ciel ouvert : les noms entraient et sortaient par les bords de l'écran. La référence, elle, referme la fenêtre avec un masque (`[mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]`). J'ai copié ce principe :
- le markup a une `.marquee-window` (`flex:1`, `min-width:0`, `overflow:hidden`) qui porte le masque, et une `.marquee-track` qui porte l'animation ;
- les noms apparaissent et disparaissent en fondu sur 10 % de chaque côté, plus rien ne « sort » de l'écran ;
- la bande passe à `padding:16px 5% 80px`, comme le bloc équivalent de la référence (`pt-4 pb-20`) ;
- l'animation se met en pause au survol et s'arrête si `prefers-reduced-motion`.
Vérifié aussi : le parcours horizontal s'arrête net sur la dernière carte (1 368 px pour 1 440 px d'écran), il ne fuit pas.

## v30 — la mascotte n'a plus de disque blanc
Elle était posée dans un cercle blanc (`border-radius:50%` + `object-fit:cover` sur une photo à fond blanc). La référence laisse son personnage flotter. Le hero utilise maintenant `assets/web/mascot-hi.webp` — l'image détourée du pied de page — sans cercle, à `clamp(120px,16vw,168px)`, avec une ombre portée calculée sur la silhouette (`drop-shadow`). Elle passe devant la fenêtre de démonstration (`z-index:6`).

## v30 — la phrase du déclic
« Tu n'as pas un problème de volonté. Tu as un problème de méthode. Personne ne viendra te sauver et ce n'est pas une mauvaise nouvelle. »
La révélation mot à mot au défilement continue de fonctionner (le script reconstruit les mots, donc le `<strong>` n'est plus utile : les mots s'allument d'eux-mêmes en blanc).

## v31 — la bande des réseaux, corrigée pour de bon
Trois défauts distincts, tous les trois réels :

1. **La bande entrait sur le texte.** La phrase et la piste étaient deux enfants d'un même `flex`, sans le moindre espacement : le premier logo venait buter contre « toi ». La référence, elle, sépare les deux par 48 px et empile les blocs en mobile. Le libellé fait maintenant 220 px fixes, la fenêtre commence 48 px plus loin, et le fondu démarre à l'intérieur de la fenêtre : aucun mot ne peut plus approcher le texte. En mobile, la phrase passe au-dessus de la bande.
2. **La boucle sautait.** Le code dupliquait la liste `[...social, ...social]` dans une seule piste, avec `gap:55px`, et animait vers `translateX(-50%)`. Or la largeur totale comprend 7 espaces : la moitié vaut 4 logos + 3,5 espaces, alors qu'un tour complet vaut 4 logos + 3 espaces. Il manquait 27,5 px — d'où la coupure suivie d'une reprise que tu voyais. Corrigé par la structure classique : **deux groupes rigoureusement identiques**, chacun avec son `padding-right` égal à son `gap`. Total = 2 × groupe, donc `-50%` = exactement un groupe, et l'image qui entre est pixel pour pixel celle qui sort. Mesuré : 2 178,0 px et 2 178,0 px, écart 0,00 px ; sur 22 s le déplacement vaut 1 089 px, soit la moitié d'un groupe. Aucune couture possible.
3. **Une double animation.** L'ancienne règle `.social-marquee>div` s'appliquait aussi à la nouvelle fenêtre, qui se mettait donc à translater en plus de la piste. Supprimée : la fenêtre ne bouge plus, seule la piste est animée.

Chaque groupe contient trois fois les quatre réseaux (12 entrées), pour qu'il reste toujours plus large que l'écran : 2,1× la fenêtre en 1440, 5,1× en 390. Plus jamais de trou au bout du ruban.

**Nouvelle phrase** : « On ne bâtit pas seul. » — courte, dans la doctrine, et elle tient à côté des logos sans les commenter.
Alternatives si le ton ne te va pas : « Le chantier continue ailleurs. » · « Ceux qui bâtissent se retrouvent ici. » · « La même exigence, partout où tu es. »

## v32 — le logo, et où va chaque forme
Les quatre fichiers reçus sont deux dessins, chacun en deux couleurs :

| Fichier | Ce que c'est | Format source | Rapport |
|---|---|---|---|
| Asset 3 | verrou horizontal, **blanc** (fond sombre) | 4 767 × 1 244 | 3,83 |
| Asset 4 | verrou horizontal, **noir** (fond clair) | 4 767 × 1 244 | 3,83 |
| Asset 5 | symbole seul, **blanc** | 2 917 × 2 569 | 1,135 |
| Asset 6 | symbole seul, **noir** | 2 917 × 2 569 | 1,135 |

**La règle qui a décidé de tout** : le verrou contient la ligne « MOTIVATION ». Mesuré à l'écran, elle ne se lit plus en dessous de 64 px de hauteur — à 44 px ce n'est déjà qu'un trait gris. Or l'en-tête du site est une pilule de 56 px : le verrou y entrerait, mais sale. D'où la répartition :

- **En-tête** → symbole (Asset 6, noir) à 30 px, accolé à un nom composé en capitales espacées (« KHEOPS SET » / « MOTIVATION ») qui reprend les letterforms du logo. Empreinte 144 × 30 px, identique à l'ancien bloc : la pilule ne bouge pas.
- **Pied de page** → verrou complet (Asset 4, noir) à 64 px, largeur automatique (245 px). La place est libre, tout est lisible, y compris « MOTIVATION ».
- **Partage social** → verrou blanc (Asset 3) sur noir, image 1 200 × 630 composée pour l'occasion.
- **Favicon et icônes** → symbole blanc sur tuile noire, aux formats 16/32/48 (.ico), 192, iOS 180 et maskable 512.
- **Avatar des réseaux** → symbole dans une tuile 1 024 avec marge de 24 %, pour survivre au recadrage circulaire.

**Aucune déformation** : chaque `<img>` a `width`/`height` dans le HTML (réserve de place, pas de saut de mise en page), et le CSS ne fixe qu'une hauteur, la largeur suit. Vérifié en direct : le symbole rend 34,1 × 30 px pour un fichier de rapport 1,1355, soit un rapport affiché de 1,137 — l'écart d'un demi-pixel est l'arrondi du moteur, pas un étirement.

Fichiers : `assets/web/logo-lockup-noir.webp`, `logo-lockup-blanc.webp`, `logo-mark-noir.webp`, `logo-mark-blanc.webp`, `favicon.ico`, `favicon-192.png`, `apple-touch-icon.png`, `icon-maskable-512.png`, `og-kheops.jpg`, plus `avatar-kheops-1024.png` à la racine du projet.

Ajouts techniques : balises `og:` / `twitter:` et favicon dans `index.html` (le 32 px est embarqué en data URI, il fonctionne donc aussi dans le fichier autonome), types MIME `.jpg` et `.ico` et nouvelles entrées dans la liste blanche de `server.js`. `build.py` inline les quatre `.webp` : le fichier autonome reste complet.

## v33 — inversion demandée : verrou en haut, symbole en bas
- **Barre de navigation** → verrou complet avec texte (Asset 4, noir), 38 px de haut dans la pilule de 56 px (29 px en mobile). Largeur automatique : 146 px sur ordinateur, 111 px en mobile. Le bloc marque conserve ainsi son empreinte et la pilule ne bouge pas.
- **Pied de page** → symbole seul (Asset 6, noir), 64 px (52 px en mobile), à côté de « Des idées simples. Une vie à construire. ». Le nom reste écrit en grand plus bas, dans l'effet de fin de page.
- Le nom composé en capitales de la v32 est supprimé, ainsi que ses règles `brand-word`.
- Hauteurs mesurées à l'écran : 146 × 38 px pour un rapport de fichier 3,832 → 3,831 affiché ; symbole 73 × 64 px pour 1,135. Toujours aucune déformation.

## v34 — retour en arrière sur l'en-tête, signature retirée du pied de page
- **Barre de navigation** : retour à la composition de la v32 — symbole (Asset 6) à 30 px, accolé à « KHEOPS SET / MOTIVATION » composé en capitales espacées (Manrope 700, approche 0,06 em). Empreinte 144 × 30 px. Le verrou-image de la v33 est abandonné : à 38 px la ligne MOTIVATION n'y tenait que par un trait.
- **Pied de page** : la phrase « Des idées simples. Une vie à construire. » est supprimée. Il reste le symbole seul (64 px, 52 px en mobile) à gauche, et « Suis-nous » avec les quatre réseaux à droite. La grille du pied de page n'a pas bougé, la rangée se referme proprement.

## v35 — quatre corrections
**1. Les mentions sous les prix sont supprimées.** « 49 pages · PDF », « Sept principes · PDF » et « PDF · sans carte bancaire » n'existent plus. La colonne va désormais : thème, titre, promesse, prix. Plus court, plus dur.

**2. Le bouton ne sort plus de la pilule.** Le défaut était mesurable : à 1 440 px, le bouton finissait **34 px à l'extérieur** de la pilule (bord droit 1 184 pour une pilule qui s'arrête à 1 150). Cause : la grille `1fr auto 1fr` répartit la largeur en trois, et la colonne de droite (devise + bouton, 219 px) dépassait sa part (180 px). Correctif : la devise s'effface en fondu quand la barre est réduite, ce qui ramène la colonne à 166 px. Vérifié à 1 440, 1 200, 1 024, 900, 820 et 801 px : le bouton reste entier, avec au moins 9 px de marge de chaque côté.

**3. Nouvelle phrase de la bande** : « Rejoins le chantier. Ce que tu bâtis ce soir compte plus que ce que tu promets demain. » Trois lignes dans sa colonne de 220 px sur ordinateur, deux sur mobile.

**4. Les ondes autour de la mascotte.** La référence fait partir trois cercles de la taille du personnage : `scale` de 1 à 1,9, opacité de 0,9 à 0, `2,4 s` en `easeOut`, décalés de 0, 0,8 et 1,6 s, trait de 1,25 px non mis à l'échelle. Reproduit à l'identique, en or (`rgba(238,177,73,.62)`) puisque notre fond est crème et non noir. Les ondes sont posées **derrière** la fenêtre de démonstration (`.demo-browser` en `z-index:2`, ondes en `z-index:1`, mascotte en `6`) : les cercles s'arrêtent au bord du mockup au lieu de le traverser. Elles flottent avec la mascotte (même animation `float`) et se figent en trois cercles fixes si `prefers-reduced-motion`.

## v36 — cinq corrections
**1. Trois applis dans les cases vides.** La carte « Ton attention se paie. » affichait trois rectangles colorés sans rien dedans. Ils contiennent maintenant Instagram, TikTok et YouTube, dessinés en SVG au trait (24 px, `currentColor`, épaisseur 1,8) — donc nets à toutes les tailles et hérités de la couleur de la tuile, sans image à charger.

**2. Le menu mobile est réparé.** Ce n'était pas un bug de routage : `.site-head` est en `pointer-events:none` pour laisser la page défiler sous la barre ; le panneau héritait de l'interdiction, donc **aucun** de ses liens ne recevait le clic. Une seule règle suffit : `.site-head .sh-panel{pointer-events:auto}`. Vérifié : un clic sur « La communauté » du panneau mène bien à `?page=communaute`.

**3. « TON RAPPEL DU JOUR / Un petit pas compte aussi. » supprimé** du hero.

**4. Les ondes de la mascotte, refaites sur le modèle exact.** J'ai lu l'implémentation de la référence : trois cercles, `r = 52` dans un `viewBox` de 200 rendu à 260 px, soit 1× / 1,28× / 1,56× la taille du personnage, opacités 0,55 / 0,39 / 0,23, trait de 1,25 px non mis à l'échelle. Les trois cercles ne pulsent que lorsque la mascotte « écoute » ; au repos, on voit trois cercles concentriques fixes. Ma version précédente faisait pulser trois cercles de même taille en permanence : d'où l'impression de cercles flottants sans rapport avec le personnage. Corrigé : le repos est identique à la référence (trois cercles concentriques), et **au survol** ils pulsent (1 → 1,9, opacité 0,9 → 0, 2,4 s, décalage 0,8 s, `ease-out`), comme le fait la référence quand la mascotte écoute. Le cercle de base épouse la silhouette (71 % de la boîte, centré sur le personnage, pas sur l'image).

**5. Barre de navigation.** « Kheops Set / MOTIVATION » retiré : il ne reste que le symbole. La devise ne disparaît plus au défilement — elle a changé de place, à droite du symbole, comme un sélecteur de langue. C'est ce qui règle le problème sans rien casser : dans la pilule de 860 px, la colonne de droite n'a que 180 px de place et le couple devise + bouton en réclame 219 ; à gauche, il y a toute la marge. Vérifié à 1 440, 1 200, 1 024, 900 et 820 px : devise visible, bouton entier, rien qui déborde. Sur mobile elle apparaît aussi (elle n'était masquée qu'en dessous de 520 px ; elle ne l'est plus qu'en dessous de 360).

## v37 — la devise, partout, et la nav remise d'aplomb
**1. Le paiement n'est plus présenté comme réservé au franc CFA.** Sept passages corrigés, du plus visible au plus discret :
- pied de page : « Prix affichés en FCFA, débités dans ta devise au paiement. » ;
- section des guides : « Les prix s'affichent en FCFA, se convertissent dans ta devise et se paient une seule fois. » ;
- bloc final : « Prix affichés en FCFA, débités dans ta devise, une seule fois. » ;
- FAQ : « Tu choisis le guide, **tu paies dans ta devise**, et le PDF tombe dans ta boîte mail… » ;
- page Aide, étape 1 : le prix s'affiche « en FCFA, en euros ou en dollars — tu choisis la devise en haut de page » ;
- page Aide, étape 3 : « Le paiement est traité par notre prestataire, **dans ta devise** : francs CFA si tu es dans un pays de la zone, euros ou dollars ailleurs. » ;
- page Commande : « Le prix final et la devise de débit sont fixés par Chariow au moment du paiement. »
Le bandeau de taux disait « Paiement en XAF » : il dit maintenant « Tu paies dans ta devise ».

**2. Les montants des cartes se convertissent vraiment.** Ils étaient écrits en dur (« 7 990 » + « FCFA »), donc le sélecteur ne les touchait pas. Ils sont désormais reliés au taux : `≈ 12,18 EUR`, `≈ 6,09 EUR`, et le Protocole reste « Gratuit ». Vérifié en direct dans le navigateur.

**3. La devise est revenue entre « Contact » et le bouton.** Le vrai obstacle était un conflit de spécificité : `.site-head .nav-pill{padding:0 72px}` écrasait le padding de la pilule réduite, et la grille n'était pas symétrique (`118 / 410 / 218 px` au lieu de trois colonnes égales). Corrigé :
- trois colonnes strictement égales : la navigation tombe **exactement** au centre (vérifié de 900 à 1 440 px : centre de la nav = centre de la pilule, au pixel) ;
- pilule réduite élargie de 860 à 960 px, ce qui laisse 20 px de marge à droite du bouton et 20 px à gauche du symbole — symétrique ;
- entre 900 et 999 px, le bouton passe au libellé court et les liens se resserrent ;
- sous 900 px, les quatre liens passent dans le panneau et le burger apparaît : plus de barre comprimée.

## v38 — la page Les livres, mise au niveau de l'accueil
Elle faisait un écran et demi : un titre, trois cartes, une ligne. Elle en fait maintenant cinq, avec la même langue visuelle que l'accueil.

1. **Ouverture** — titre à l'échelle du h1 du site (clamp 42→80 px), deux halos dorés qui respirent en 13 s, et une bande de chiffres qui **comptent** à l'arrivée (3 guides, 150K+ abonnés), avec apparition en cascade (`--d` décalés de 80 ms).
2. **« Dis-nous ce qui te bloque »** — trois phrases cliquables. Choisir « Je commence, puis j'abandonne » allume la carte du Code d'un liseré or, fait remonter la page jusqu'à elle et écrit la recommandation sous les boutons, en `aria-live` pour les lecteurs d'écran.
3. **Les trois cartes** — couverture sur un fond crème avec halo, numéro 01/02/03, thème, promesse, trois bénéfices à coche, prix et bouton. La couverture **suit la souris** de 9° en rotation Y et 7° en X, remise à zéro à la sortie. Les prix sont branchés sur le taux de change (`price-num` / `price-cur`), donc le sélecteur de devise agit ici aussi.
4. **Le comparatif** — un vrai tableau (pour qui / ce que tu règles / format / prix) avec la première colonne en retrait, défilement horizontal sur téléphone pour ne jamais casser la page.
5. **Trois étapes** puis **quatre questions** en accordéon (`<details>`, le plus rouvre/ferme avec rotation de l'icône) et un **bloc final sombre** avec la couverture du Protocole et un halo doré.

Détails techniques : tout passe par le `.reveal` existant (IntersectionObserver du site), les animations sont neutralisées si `prefers-reduced-motion`, le basculement 3D n'est activé que sur `pointer:fine`, et chaque carte garde ses `transition-delay` en cascade. Aucune image ajoutée : uniquement les couvertures et les icônes SVG déjà présentes.

## v39 — la page Les livres, allégée et calée sur la charte de l'accueil
**Le diagnostic :** la page en faisait trop. Le comparatif, les trois étapes, les stats, les numéros de carte, les rotations à la souris — autant de couches qui parlaient plus fort que les livres. Et un comparatif ne survit pas à un quatrième guide.

**Ce qui est parti :** le tableau comparatif, les trois étapes, la bande de chiffres, les numéros 01/02/03, le suivi de souris en 3D, les sur-titres dédoublés. Le fichier a perdu 13 037 octets de CSS d'un seul coup.

**Ce qui reste, dans l'ordre :**
1. **Ouverture** — même échelle que le h1 de l'accueil (`clamp(42px, 5.6vw, 80px)`), un badge, deux halos dorés lents, un seul bouton « Voir les guides ».
2. **« Dis-nous ce qui te bloque »** — trois phrases, une seule ligne. La carte concernée s'allume d'un liseré or et la recommandation s'écrit dessous.
3. **Les trois guides** — une grille de cartes sobres : couverture en **mockup 3D** (`.book3d` de l'accueil, inclinaison portée à −26° pour que le dos et la tranche se lisent), thème, titre, promesse, trois bénéfices, prix branché sur le taux, bouton. **Sans numéro ni comparatif, un quatrième livre s'ajoute sans rien casser** : 3 colonnes au large, 2 colonnes sous 1 080 px (la dernière carte prend la ligne), 1 colonne sous 760 px.
4. **« D'autres guides arrivent »** — devenu une **bande dorée pleine largeur** avec icône ronde, titre à l'échelle des h2 et bouton noir « Rester informé ». C'est le seul bloc coloré de la page : il se voit.
5. **FAQ** — le composant de l'accueil, à l'identique : `.faq-list` / `.faq-item` / `.faq-q` / `.faq-a`, accordéon à ouverture unique, même hauteur fermée (68 px) et même animation `grid-template-rows`.
6. **Bloc final sombre** — « Le premier guide ne coûte rien », la couverture du Protocole en 3D, et deux boutons : télécharger, ou « Comment acheter ».

**Deux bugs trouvés à l'écran, pas au clavier :**
- la réponse de FAQ fermée **débordait** sous la question : le padding était posé sur la même div que `overflow:hidden`, donc la première ligne s'imprimait dans la zone de padding. Structure de l'accueil rétablie (`.faq-a-inner` > `.faq-a-pad`) ;
- sur téléphone, le livre 3D **sortait de son cadre crème** et recouvrait le thème. Cadre porté à 302 px sous 760 px.

**La nav gagne « Comment acheter »**, placé juste après « Les livres » pour prolonger la décision d'achat, dans les deux menus (barre et panneau). La cible est `aide#acheter`, ancre qui existait déjà : vérifié au clic, la page s'arrête 102 px sous la barre, titre « Comment acheter » en haut de l'écran.

Vérifications : `node check.js` → **TOUT EST OK** sur les 9 routes × 3 largeurs, aucune barre horizontale ; captures relues en 1440 et 390 px pour chaque bloc ; interaction du sélecteur testée en direct (clic → carte 2 allumée → phrase de recommandation).

## v40 — les libellés et les titres, calqués sur la référence
La page d'accueil mélangeait trois familles de libellés et quatre tailles de titres. La référence n'en a qu'une de chaque. C'est maintenant le cas ici aussi.

**Le libellé au-dessus d'un titre suit la recette exacte de la référence** — `text-[14px] leading-none font-medium tracking-[-0.01em] text-[var(--ink-60)]`, relevée dans son HTML :
- 14 px, graisse 500, interligne 1, interlettrage −0,01 em ;
- couleur : l'encre du site à 60 % (`rgb(23 24 23 / .6)`), plus d'or ;
- **casse naturelle** : plus de capitales forcées. « LA COMMUNAUTÉ » → « La communauté », « CE QUI CHANGE » → « Ce qui change », « NOS GUIDES » → « Nos guides », « À TOI DE JOUER » → « À toi de jouer », idem pour les 22 libellés du site, les badges d'ouverture de page (« NOTRE HISTOIRE » → « Notre histoire ») et les thèmes des guides (« FINANCES & ENTOURAGE » → « Finances & entourage ») ;
- deux exceptions assumées : le Déclic et le bloc final de la boutique sont sur fond noir, leur libellé passe en blanc à 62 %.

**Un seul titre de section pour tout le site :** `clamp(32px, 3.3vw, 46px)`, interligne 1,08, graisse 600, interlettrage −0,035 em, couleur `#171817`, et **16 px** entre le libellé et le titre (la référence pose `mt-4`). Ça remplace les quatre régimes qui cohabitaient : 56 px pour « Un livre pour chaque étape », 46 px / graisse 500 pour « Dans l'esprit du bâtisseur », 46 px / graisse 600 pour « La communauté », 46 px / graisse 700 pour la FAQ et le bloc final.

**Une seule couleur pour les titres :** les fragments gris ont disparu. « Penser. Choisir. Agir. » et « Ce qui change. » étaient écrits à 50 % d'opacité au milieu d'une phrase en pleine encre — la phrase entière est maintenant d'une seule couleur. Sur les 23 sélecteurs de titres du site, il ne reste qu'une couleur : l'encre. Seul le bloc final noir de la boutique garde un titre blanc, sinon il disparaîtrait.

Le h1 des pages garde sa propre échelle (80 px), comme sur la référence où le titre d'ouverture est hors de l'échelle des sections.

À vérifier à l'œil : les sections « La communauté », « Ce qui change » et « Nos guides » de l'accueil, la bande « La suite » de la boutique (son titre est passé de 34 à 46 px et tient toujours dans le cadre), et la fiche produit. `node check.js` → **TOUT EST OK**.

## v41 — la page Les livres repart d'une page blanche
Le diagnostic de l'auteur était le bon : la page était un catalogue, pas une page de vente. Elle avait six blocs, un sélecteur, des cartes à quatre niveaux d'information et un seul fond. Tout est reparti de zéro.

**Ce qui a été supprimé :** le sélecteur « Dis-nous ce qui te bloque » (et son JavaScript), les trois bénéfices à coche de chaque carte, l'étiquette de thème, le lien « Voir le détail » doublé sous chaque carte, la grosse bande « D'autres guides arrivent », le bloc final en carte flottante. Le CSS de la v39 a été retiré en entier.

**La page tient maintenant en quatre blocs, et chaque bloc a son fond** — c'est ce qui manquait et c'est la grammaire de l'accueil :
1. **Crème** (dégradé) — la promesse : « Trois guides. Le tien est là. », une phrase, deux boutons (Voir les trois guides / Commencer gratuitement) et une ligne de réassurance en petit.
2. **Blanc** — les trois guides : une couverture 3D, le titre, **une** phrase, le prix, **un** bouton. Rien d'autre. Les pieds de carte sont alignés (la phrase est limitée à deux lignes) pour que les prix tombent sur la même ligne. Sous les cartes, « Un quatrième guide est en écriture » tient sur une seule ligne.
3. **Crème** — les objections : trois questions, le composant de FAQ de l'accueil à l'identique.
4. **Noir** — la clôture : « Le premier guide ne coûte rien », la couverture du Protocole, deux boutons.

**Ce qui rend la page vendable sans la surcharger :** le prix et le bouton sont les seuls éléments en bas de carte, la carte entière n'a ni bordure ni ombre (c'est la couverture qui porte le poids visuel), et il n'y a plus qu'un seul appel à l'action par écran.

Vérifié en direct : le bouton d'ouverture descend bien sur `#les-guides` (104 px sous la barre), l'accordéon n'ouvre qu'une question à la fois, le sélecteur de devise convertit les prix des cartes (`≈ 12,18 EUR`), les trois boutons pointent sur la bonne commande. `node check.js` → **TOUT EST OK** ; 3 618 px de haut au lieu de 4 205, et une page qui respire.

## v42 — retour à la page Les livres de la v40
La refonte de la v41 (quatre blocs, quatre fonds, cartes sans cadre) a été annulée sur demande. `app.js` et `style.css` ont été restaurés depuis la sauvegarde prise juste avant la refonte : la page Les livres est de nouveau celle de la v40 — ouverture « Un livre pour chaque étape », sélecteur « Par où commencer », trois cartes complètes (couverture 3D, thème, promesse, trois bénéfices, prix, bouton, lien vers le guide), bande « La suite », FAQ à quatre questions, bloc final sombre.

Les corrections de la v40 (libellés en bas de casse à 14 px, un seul régime de titres, une seule couleur) sont conservées : elles vivaient dans la même sauvegarde. Le code de la v41 est gardé de côté dans `/tmp/app_v41.js` et `/tmp/style_v41.css` si la refonte doit être reprise un jour.

Version `?v=42`, `node check.js` → **TOUT EST OK**.

## v43 — la page Les livres, construite sur l'étude de la référence
Sept pages de `tryminmin.com` ont été ouvertes et capturées en entier (`/`, `/pricing`, `/features`, `/how-it-works`, `/dictation`, `/brand`, `/changelog`), puis son CSS a été dépouillé : 56 `@keyframes`, 13 `transition`, 24 animations en boucle. Voilà ce qui en est ressorti, et ce qui a été repris.

**Ce que la référence fait, et que nous ne faisions pas**
- **Elle montre le produit dès la première seconde.** Son ouverture n'est pas un texte suivi d'une promesse : c'est une grande « fenêtre » arrondie, avec une barre de navigateur, l'écran de l'appli dedans, des cartes flottantes sur les côtés et la mascotte qui dépasse du coin. Le visiteur voit l'objet avant de lire un argument.
- **Un seul panneau pour les offres.** Sa page tarifs n'aligne pas trois cartes séparées : c'est **une** surface blanche, coupée par deux filets verticaux, la colonne du milieu teintée et surmontée d'une pastille noire « Most popular ». Trois boîtes = trois îlots ; une surface = une grille qu'on lit d'un coup d'œil.
- **Le mouvement est lent et discret.** Nuages filaires qui dérivent en 24–31 s, mascotte qui respire en 5,5 s, bandeau qui défile en 40–46 s. Les entrées : `opacity 0 → 1`, `blur(6px) → 0`, `translateY(14px) → 0`, sur `cubic-bezier(.22, 1, .36, 1)`.
- **Chaque section a son fond**, et la page se termine sur une **bande de clôture en dégradé**, avec de grands cercles concentriques fixes derrière le titre.

**Ce qui a été construit**
1. **Ouverture** — ciel crème, trois nuages filaires qui dérivent, puis la fenêtre « kheopsset / bibliothèque » : barre à trois points, les trois couvertures en 3D posées sur une étagère, leurs titres, leurs prix, deux cartes flottantes (« Une soirée, un guide », « Paiement sécurisé ») et la mascotte qui dépasse du coin. Sous la fenêtre, un bandeau qui défile (six arguments, 46 s).
2. **Le panneau des trois guides** — une seule surface, trois colonnes, filets verticaux, colonne du milieu teintée + pastille « Le plus choisi ». Chaque colonne : vignette, thème, titre, promesse, trois coches, prix, bouton. Les coches sont alignées d'une colonne à l'autre, et les boutons tombent sur la même ligne.
3. **Les objections** — fond crème, composant FAQ de l'accueil.
4. **La clôture** — bande en dégradé, quatre cercles concentriques fixes, mascotte, « Commence par le gratuit », deux boutons.

**Détail technique :** les couvertures ne sont plus mises à l'échelle par `transform: scale()` (ce qui débordait de leur colonne au format téléphone) mais par un `aspect-ratio` fluide : la vignette de la fenêtre, celle du panneau et celle du téléphone partagent le même composant `.book3d` du site, à trois tailles.

Vérifié : ancres, accordéon (une seule question ouverte), sélecteur de devise (la fenêtre **et** le panneau passent en euros), liens de commande, `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px.

## v44 — la page « Comment acheter », en documentation
La page d'aide était deux gros encadrés posés sur un fond crème. Pour une page où l'on vient chercher une réponse précise, c'est le mauvais format. La référence a exactement le bon : ses pages `/docs` et `/billing` (capturées dans `/home/user/ref/`).

**Ce qui a été repris de la référence**
- **Trois colonnes** : sommaire à gauche, article au centre, « Sur cette page » à droite. Le sommaire de gauche est groupé par thème (« Acheter », « Avant de choisir », « Nous joindre ») et l'entrée courante est sur un fond clair, comme son « Manage billing ».
- **Une barre fine** en haut de page (« Aide » à gauche, « Une question ? Écris-nous » à droite), qui sépare la navigation du site et le contenu — c'est sa barre « Support / Search ».
- **Une carte de résumé** en haut de l'article, avec une ligne principale et trois cases séparées par des filets (comme son encadré « Your plan ») : c'est là que le lecteur pressé trouve sa réponse en trois secondes.
- **Des numéros ronds** pour les étapes, du texte de lecture à 15,5 px, et un encadré discret pour les précisions (« Aucune donnée de carte ne passe par ce site »).
- **Aucun fond coloré.** C'est une page de lecture : le blanc et deux gris suffisent.

**Ce qui est nouveau et qui n'existe pas dans la référence**
- Le sommaire de droite **suit la lecture** : un observateur repère le titre passé sous la barre et déplace le filet doré, dans le sommaire de droite comme dans celui de gauche.
- Les ancres `#acheter` et `#recevoir` sont conservées telles quelles : le lien « Comment acheter » du menu et le lien « Recevoir mon guide » du pied de page continuent de tomber au bon endroit (vérifié : 112 px sous la barre).
- Sur téléphone, le sommaire de gauche devient une rangée de pastilles qui défile, avec un fondu à droite pour montrer qu'il y a une suite.

Contenu ajouté au passage : une section **« Le prix et la devise »** qui explique la conversion et précise que le débit se fait dans la devise proposée par Chariow — la question revenait souvent. `node check.js` → **TOUT EST OK**.

## v45 — la page « La communauté », construite sur `/careers`
Même méthode que la v44 : on a ouvert et capturé en entier `tryminmin.com/careers` et `/roadmap` (`/home/user/ref/ref_careers.png`, `ref_roadmap.png`), relevé la hauteur des blocs à la console, puis transposé le squelette.

**Ce que la référence fait, et qui a été repris**
- **Une ouverture à deux colonnes** : à gauche un sur-titre à pastille, un titre de trois lignes très gros, un paragraphe gris et **deux pastilles** (une noire, une blanche) ; à droite une **carte de papier quadrillé** avec un objet tracé au trait fin. Chez nous : « La communauté / On avance mieux ensemble. », un bouton noir « Rejoindre le canal WhatsApp » et un bouton blanc « Voir les guides », et à droite un papier quadrillé doré avec la pyramide, le cercle et la croix du site.
- **Une grille 2×2 sans cartes** : la référence ne dessine pas quatre boîtes, mais **des filets de 1 px qui forment une croix**, avec un numéro gris (`01`→`04`), une icône, un titre et deux lignes de texte. C'est devenu « Les quatre rendez-vous » : Facebook, Instagram, YouTube, groupe WhatsApp — mêmes filets, mêmes numéros, une seule surface au lieu de quatre îlots.
- **Une bande d'action en fin de section**, titre à gauche, bouton à droite : « À quoi ça ressemble / Des pages, pas des promesses. » avec « Ouvrir Facebook ».
- **Un panneau de clôture en dégradé** avec de grands anneaux fixes derrière le titre — le même vocabulaire que la clôture des « livres » et de l'accueil, pour qu'on ne sente pas de rupture d'une page à l'autre.

**Ce qui est nouveau**
- **Les trois captures sont cliquables.** Chacune ouvre le réseau qu'elle montre (Facebook, Instagram, YouTube), l'image se soulève légèrement au survol, et la légende dit ce qu'on y trouve. Sur téléphone, les trois deviennent un carrousel qui défile avec un fondu à droite.
- **Le groupe WhatsApp a sa propre formulation** : les trois réseaux disent « Nous suivre », lui dit « Demander à rejoindre » et pré-remplit le message dans WhatsApp.
- Sur téléphone, les quatre rendez-vous s'empilent, séparés par des filets horizontaux. (Le héros illustré, d'abord masqué sur téléphone, est ensuite devenu la démo animée de la v46 — voir plus bas.)

Version `?v=45`, fichiers autonomes régénérés (`kheops-set-autonome.html`, `kheops-livres.html`, `kheops-comment-acheter.html`, `kheops-communaute.html`), `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (hauteur desktop 3 285 px, téléphone 3 567 px).

## v46 — l'en-tête de « La communauté » devient une démo animée
L'ouverture de la v45 était une carte de papier quadrillé avec la pyramide tracée : jolie, mais muette. Or la référence n'est pas un site d'illustrations — c'est un site de **démonstrations** : on y voit une souris se déplacer et cliquer. L'en-tête fait maintenant ça.

**Ce que la démo montre**
Une petite fenêtre de navigateur (`kheops.set · communauté`), les quatre réseaux alignés avec leur pastille d'action, et un **curseur** qui descend, se pose sur « S'abonner », clique, et la pastille passe au noir : « Abonné ✓ ». Puis le curseur glisse sur Instagram, YouTube, et enfin le groupe WhatsApp (« Rejoindre » → « Rejoint »). Une ligne de journal en bas égrène ce qui vient de se passer, un point doré clignote, la boucle repart après une pause.

**Comment c'est fait**
- Tout le décor est en CSS (fenêtre, barre à trois points, filets, pastilles, ombres) ; le JS ne fait que trois choses : calculer la position de la pastille visée, y déplacer le curseur, et cocher la ligne.
- Le déplacement est une transition `transform` de 860 ms en `cubic-bezier(.22,1,.36,1)`, exactement la courbe du reste du site. Le clic = curseur qui s'écrase à 84 % + une onde dorée qui s'élargit et s'efface en 620 ms.
- Avant chaque clic, la pastille visée reçoit un **survol simulé** (filet plus marqué, levée de 1 px) — c'est ce détail qui fait lire l'image comme une capture d'écran plutôt que comme un dessin.
- Deux garde-fous : `prefers-reduced-motion` fige la démo sur l'état final (les quatre réseaux cochés, pas de curseur), et l'animation s'arrête quand l'onglet passe en arrière-plan. Un compteur de génération empêche deux boucles de tourner en même temps.
- Le papier quadrillé de la v45 reste autour de la fenêtre : c'est la même matière que la référence, la démo est simplement posée dessus.
- Sur téléphone, l'en-tête garde son texte, puis la démo se place dessous, pleine largeur (elle était masquée en v45).

Version `?v=46`, fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (3 284 px de haut sur ordinateur, 3 920 px sur téléphone).

## v47 — « La communauté » raccourcie et son ouverture agrandie
La page s'arrêtait sur deux sections de trop : la galerie de captures (« À quoi ça ressemble ») et la clôture « Rejoins le chantier ». Elles sont parties. **La page se termine maintenant juste après la grille des quatre rendez-vous**, puis vient le pied de page. Rien d'autre.

L'ouverture, elle, a été refaite : plus de boutons du tout (les deux pastilles « Rejoindre le canal WhatsApp » / « Voir les guides » ont été retirées — les liens vivent dans la grille juste en dessous), et le bloc passe en **une colonne centrée** : sur-titre à pastille, titre à `clamp(46px, 6vw, 82px)`, paragraphe gris de 540 px, puis **la démo animée en grand**, centrée, 820 px de large.

Ce qui a grandi avec elle : la fenêtre (barre de navigateur à 14 px de haut, pastilles de 8 px), les lignes (16 px de respiration, icônes de 38 px, noms à 16 px), les pastilles d'action (136 px de large, 13 px de texte), le curseur (32 px) et le papier quadrillé (mailles de 28 px, 20 px de marge). Sur téléphone, tout redescend d'un cran par paliers (980 px et 760 px) pour que les quatre lignes tiennent sans déborder.

Le CSS des deux sections supprimées (`.cm-look`, `.cm-shots`, `.cm-shot*`, `.cm-final`, `.cm-rings`, `.cm-actions`) a été retiré en même temps : le fichier de style ne garde plus une ligne inutilisée pour cette page.

Version `?v=47`, fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (2 637 px de haut sur ordinateur, 2 740 px sur téléphone).

## v48 — « Notre histoire », en journal daté
La page était une seule section : une mascotte dans un rond et deux paragraphes. Trop court pour une page qui doit dire d'où vient le projet. La référence a le bon gabarit : son `/changelog` (capturé dans `/home/user/ref/ref_changelog2.png`), déjà dépouillé pendant l'étude de la v43.

**Ce que la référence fait, et que la page reprend**
- **Un en-tête de lecture**, pas un en-tête de vente : un sur-titre, un très gros titre, une phrase grise. Rien d'autre.
- **Deux colonnes par entrée** : à gauche le repère (son couple date + étiquettes), à droite le texte (titre + liste à puces). Chez nous : le numéro `01`→`04`, une étiquette (« L'idée », « Les guides », « La communauté », « Maintenant ») et, à droite, un chapitre avec son titre et ses points.
- **Des filets, pas des cartes** : chaque entrée est séparée par un trait de 1 px sur toute la largeur de la colonne. Aucun encadré, aucune ombre.
- **Des puces rondes de 6 px** devant chaque point, comme ses puces bleues.

**Ce qui est propre à la page**
- **Quatre chapitres**, dans l'ordre de l'histoire : l'idée, les guides (les trois titres cités, en gras), la communauté, et ce qui vient ensuite. Pas de dates inventées : le repère est un numéro d'étape, pas une année.
- **La mascotte a enfin son bloc** : « Une silhouette, pas un visage. » L'image est posée sur un panneau crème, cerclé d'un anneau doré, avec `mix-blend-mode: multiply` pour que son fond blanc disparaisse — sinon la photo s'affichait comme un rectangle blanc sur le fond crème. Le texte dit pourquoi un auteur anonyme préfère une pierre taillée à un visage.
- **Une clôture d'une ligne** : « Le reste, c'est toi qui l'écris. » et deux liens texte, pas de panneau, pas de gros bouton.

Version `?v=48`, cinq fichiers autonomes (`kheops-set-autonome.html`, `kheops-livres.html`, `kheops-comment-acheter.html`, `kheops-communaute.html`, `kheops-notre-histoire.html`), `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (2 915 px de haut sur ordinateur, 3 428 px sur téléphone).

## v49 — « Notre histoire », corps refait sur `/dictation`
Le journal daté de la v48 (deux colonnes de texte séparées par des filets) a été remplacé : pour le **corps** de la page, la consigne est le gabarit de `tryminmin.com/dictation` (capture : `/home/user/ref/ref_dictation2.png`, découpes `crop_dict_0` à `crop_dict_3`). L'en-tête ne change pas.

**Les trois motifs repris**
- **La bande de chiffres** : une seule surface arrondie, quatre cases, trois filets verticaux, un très gros chiffre et une ligne de légende par case. Chez nous : `3` guides, `4` réseaux, `1` idée par jour, `0` visage à montrer.
- **Les rangées qui alternent** : texte d'un côté (sur-titre, titre à 42 px, paragraphe gris, liste de coches rondes, lien texte avec flèche) et **panneau quadrillé** de l'autre — un fond très clair traversé d'une grille fine, avec des cartes de verre posées dessus. Trois rangées : *L'idée* (panneau à droite, deux cartes « Le soir » / « Le lendemain » reliées par une pastille flèche, la première avec des mots barrés), *Les guides* (panneau à gauche, les trois couvertures en cartes-menu), *Le visage* (panneau à droite, la mascotte au centre de son quadrillage).
- **La grille de trois cartes** : bordure fine, rayon 16 px, icône dans un carré teinté, titre à 18 px, texte gris. Ici : « Une idée par jour », « Le canal WhatsApp », « La relecture ».

**Ce qui reste à la charte Kheops** : le bleu de la référence devient notre doré (coches, pastilles, icônes), les sur-titres gardent leur recette v40 (14 px, casse normale, une seule couleur), et les titres de section restent en 600 / `-.035em`.

**Détail de mise en page** : les deux cartes du panneau « L'idée » ne tenaient pas côte à côte dans une colonne de 440 px (elles passaient l'une sous l'autre, la flèche se retrouvant sur le côté). La colonne du panneau est passée à `1.2fr` et les cartes à `flex:1 1 0` : elles se partagent maintenant la largeur, la flèche bien entre les deux.

Version `?v=49`, cinq fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (3 833 px de haut sur ordinateur, 5 153 px sur téléphone).

## v50 — la page « Contact », sur le gabarit de `/contact`
La page était trois encadrés côte à côte (WhatsApp / Email / Téléphone) — un annuaire, pas une page de contact. La référence a une vraie page `/contact` (capture `/home/user/ref/ref_contact2.png`) : on l'a reprise.

**Ce que la référence fait, et que la page reprend**
- **Un en-tête de lecture** : sur-titre, très gros titre, phrase grise qui dit quoi faire. Rien d'autre.
- **Six sujets en cartes** (2 colonnes × 3 rangées) : une icône dans un carré teinté, un titre, une ligne d'explication. Chez nous : *Une commande*, *Avant d'acheter*, *Un souci de paiement*, *La communauté*, *Un avis*, *Presse et partenariats* — et **chaque carte est un lien** : WhatsApp pré-rempli, l'ancre `#acheter` ou `#souci` de la page d'aide, la page communauté, ou un email dont l'objet est déjà écrit.
- **Le bandeau « une seule boîte »** : un panneau teinté, l'icône, la phrase avec l'adresse en gras, et la pastille noire à droite. Ici : « Tout arrive dans la même boîte : kheopset@gmail.com » + *Écrire un email*.
- **Deux notes de lecture** en bas : « Ce qu'il faut nous dire » (liste à puces de ce qui aide à répondre) et « Sous quel délai » (une personne, 24 h, week-end compris).

**Ce qui est propre à la page**
- Un **deuxième bandeau**, volontairement plus discret (bordure fine au lieu du fond crème) : « Le plus rapide : WhatsApp au +237 654 172 703 », avec le lien `tel:` « ou appeler ». Le numéro et l'adresse restent donc joignables en un clic, comme avant.
- Le doré de la charte remplace le bleu des icônes ; les sur-titres et les titres gardent leur recette v40.

**Détail mobile** : dans les bandeaux, l'icône passait seule sur sa ligne au-dessus du texte. Elle partage maintenant la ligne avec la phrase, et seule la pastille passe en dessous, pleine largeur.

Version `?v=50`, six fichiers autonomes (`kheops-set-autonome.html`, `kheops-livres.html`, `kheops-comment-acheter.html`, `kheops-communaute.html`, `kheops-notre-histoire.html`, `kheops-contact.html`), `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (2 253 px de haut sur ordinateur, 2 996 px sur téléphone).

## v51 — « Contact » : une démo qui remplit le formulaire, et un corps qui n'est plus une grille de cartes
Deux reproches à la v50 : le corps n'était qu'une grille de six cartes, et il manquait l'essentiel — voir la page faire quelque chose. Les deux sont corrigés.

**La grande fenêtre, juste sous l'en-tête**
- Une fenêtre de navigateur (`kheopsset / contact") de 1 040 px de large, avec la barre à trois points, l'adresse et une pastille « démo » qui clignote.
- Dedans, un vrai formulaire dessiné : *Ton nom*, *Ton email*, *Le sujet*, *Ton message* (deux colonnes, puis le message en pleine largeur) et la pastille noire « Envoyer le message ».
- **Le curseur du site** descend, se pose sur chaque champ, un curseur doré clignote, et le texte s'écrit lettre par lettre : *Awa Diallo*, *awa.diallo@mail.com*, *Une commande*, puis le message en entier. Il glisse ensuite sur le bouton, le survole, clique (l'écrasement et l'onde dorée de la démo de la communauté), et l'écran de confirmation apparaît : coche, « Message envoyé. », « On te répond sous 24 h. », avec le formulaire encore lisible derrière un léger flou.
- Puis la boucle repart. `prefers-reduced-motion` fige tout : formulaire rempli, message envoyé, pas de curseur.

**Le corps, refait**
- **« Quatre portes, la même réponse. »** — un panneau à filets (une surface, quatre rangées) : WhatsApp, Email, Téléphone, La communauté. À gauche l'icône et la raison, à droite la valeur et la flèche ; toute la rangée est cliquable (WhatsApp pré-rempli, `mailto:`, `tel:`, page communauté).
- **Les deux notes** de la v50 sont conservées (« Ce qu'il faut nous dire », « Sous quel délai »), séparées par un filet.
- **La FAQ du site** ferme la page : « Les questions qui reviennent » — guide non reçu, devise, délai de réponse, remboursement. C'est le composant accordéon déjà utilisé par la boutique, donc une seule question ouverte à la fois.

Le gabarit des deux blocs de corps vient de la référence : le panneau à filets de ses pages tarifs/docs, et l'accordéon de sa FAQ. Les cartes à icône de la v50 ont été supprimées, code et CSS compris.

Version `?v=51`, six fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (3 293 px de haut sur ordinateur, 3 776 px sur téléphone).

## v52 — « Contact » : la fenêtre de l'accueil sur le papier de la communauté, et un corps réduit à trois choses
Deux corrections demandées, plus une simplification.

**La fenêtre**
- Elle reprend **exactement la coquille de la page d'accueil** : barre d'onglets grise (`#f5f5f3`) avec le point doré, un onglet actif blanc (« Nous écrire »), un onglet inactif (« Kheops Set ») et le `+` ; **barre d'adresse** (`#fbfbfa`) avec la pastille blanche « kheopsset / contact » ; contenu blanc ; cadre `8px solid rgb(255 255 255 / .66)` et rayon 22 px. Plus de barre « trois points » maison : c'est la même fenêtre qu'à l'accueil, en plus grand.
- Elle est **posée sur le papier quadrillé de la page Communauté** : `.ct-paper`, rayon 28 px, mailles de 28 px, 18 px de marge, même ombre. La démo à l'intérieur (curseur, saisie, envoi) n'a pas changé.

**Le corps, réduit à ce qui compte**
- **À gauche, un vrai formulaire** : nom, email, sujet (menu), message, bouton « Envoyer le message ». Il fonctionne : à l'envoi, il compose un `mailto:` vers kheopset@gmail.com avec l'objet et le corps déjà écrits, ouvre la messagerie, et affiche la ligne de confirmation. Aucune donnée n'est stockée sur le site.
- **À droite, trois cartes WhatsApp** : WhatsApp direct (numéro cliquable), Le canal (les nouveautés), Le groupe (l'entraide).
- **En bas, une bande à filets** : l'email et le téléphone, en gros, cliquables.
- Tout le reste a été supprimé : les six cartes à icônes de la v50, le panneau « Quatre portes », les notes « Ce qu'il faut nous dire » / « Sous quel délai », et la FAQ.

Version `?v=52`, six fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (2 676 px de haut sur ordinateur, 3 276 px sur téléphone).

## v53 — la fenêtre de la section communauté, et deux moyens de contact seulement
**La fenêtre.** La bonne référence n'était pas la démo du héros de l'accueil mais **la fenêtre de sa section « La communauté »** : le composant `.ct-device` du site, avec sa barre `.ct-chrome` de 36 px et ses trois pastilles macOS (rouge, jaune, vert). La coquille maison de la v52 (onglet, barre d'adresse, pastille) a été jetée : la fenêtre du contact utilise maintenant **exactement les mêmes classes** que celle de l'accueil, posée sur le **papier quadrillé** (`.ct-paper`) comme demandé. La démo intérieure ne change pas.

Effet de bord réparé au passage : mes règles `.ct-tabs` de la v51/v52 écrasaient les onglets de la section communauté de l'accueil (même nom de classe). Elles sont supprimées, les onglets de l'accueil reprennent leur style d'origine (vérifié à la capture).

**Les moyens de contact, réduits à deux.**
- Le **canal** et le **groupe** ne sont pas des moyens de contact : supprimés des cartes.
- Le **téléphone** disparaît partout — y compris du pied de page, qui ne garde que WhatsApp et l'email.
- Il reste donc : **WhatsApp** (le plus direct) et **Email** — et le formulaire à gauche.

**La question du doublon formulaire / email.** Oui, c'est la même boîte : le formulaire ne stocke rien, il ouvre la messagerie du visiteur avec le message déjà écrit et adressé à `kheopset@gmail.com`. C'est d'ailleurs ce que dit la petite ligne sous le bouton. La carte « Email » reste donc pour une seule raison : afficher l'adresse à ceux qui préfèrent écrire depuis leur propre messagerie — et sa description le dit maintenant explicitement (« la même boîte que le formulaire »).

Version `?v=53`, six fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px (2 479 px de haut sur ordinateur, 2 834 px sur téléphone).

## v54 — une seule respiration verticale, celle de l'accueil
Les cinq pages intérieures avaient chacune leur rythme : « Notre histoire » enchaînait une bande de chiffres à 4 px de la rangée suivante, « Contact » collait sa fenêtre à 56 px du titre, la communauté finissait sur 100 px, la boutique sur 88, 92 ou 100 selon la section. Rien de faux, mais rien d'aligné.

Mesure prise sur l'accueil : ses sections respirent de **96 px en haut et 96 px en bas** (112 px pour deux d'entre elles), soit **192 px entre deux blocs de contenu**. C'est devenu la règle commune.

| Page | Avant (haut / bas) | Après |
|---|---|---|
| Notre histoire | 60/4, 70/70, 76/12, 72/104 | **96/96** partout |
| La communauté | 96/100 | **96/96** |
| Contact | 0/88 puis 0/0 | 24/96 puis **0/96** |
| Les livres | 96/88, 92/92, 72/100 | **96/96** |
| Comment acheter | — /110 | — / **96** |

Deux exceptions voulues : le bloc de la fenêtre de « Contact » garde 24 px sous le titre (elle est l'illustration du héros, comme la fenêtre de l'accueil qui colle presque à sa phrase), et l'article de « Comment acheter », qui est une page de lecture, garde son rythme interne (ses titres sont espacés de 56 px — c'est celui de la documentation de la référence).

Sur téléphone, la même échelle s'applique : **64 px** haut et bas (80 px sur tablette), au lieu des valeurs disparates d'avant. Vérifié par mesure sur les cinq pages : plus aucune section ne s'écarte du 96/96.

Version `?v=54`, six fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px.

## v55 — une seule fenêtre de navigateur pour les trois pages
Trois fenêtres différentes cohabitaient :

| | Les livres | La communauté | Contact |
|---|---|---|---|
| Taille (1440) | 1080 × 484 | 780 × 379 | 1044 × 479 |
| Largeur du papier | — | 820 px | 1080 px |
| Barre | 53 px, fond transparent | 45 px, `#fbfaf7` | 36 px, `#f6f7f9` |
| Pastilles | 9 px, beige pâle | 8 px, beige pâle | 12 px, `#ff5f57 #febc2e #28c840` |
| Rayon / ombre | 22 px | 18 px | 18 px |

Désormais un seul objet. **Le design est celui de Contact** : barre de 36 px en `#f6f7f9`, filet `#e9e6de`, trois pastilles macOS de 12 px, rayon 18, ombre `0 0 0 1px #17181714, 0 40px 80px -40px #4a3a1f59`. **Les dimensions sont celles des Livres** : 1080 × 484 (36 px de barre + 448 px de corps), soit 351 × 320 sur téléphone (30 + 290).

Pour que la largeur soit identique à tout écran, le papier quadrillé de la Communauté et de Contact **déborde de sa propre épaisseur** (`width:calc(100% + 36px)`, `margin-inline:-18px`) : la fenêtre qu'il porte retombe pile sur la largeur de celle des Livres — 1080, 922, 810, 691, 351, quelle que soit la fenêtre du navigateur. Vérifié par mesure de 320 à 1920 px : les trois fenêtres ont exactement la même largeur et la même hauteur à chaque palier.

Le contenu de chaque page n'a pas bougé : l'étagère des Livres garde ses couvertures, la Communauté ses quatre rendez-vous (rangées réparties sur la hauteur, séparateurs réguliers), Contact sa démo de formulaire — resserrée en deux colonnes sur téléphone pour tenir dans les 290 px, sans rien retirer.

Version `?v=55`, six fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**, aucun débordement de 320 à 1440 px, aucune erreur JS. La fenêtre de la section « La communauté » de l'accueil est inchangée — c'était la référence du design.

### v55 bis — centrage
Le premier essai décalait la Communauté et Contact de 18 px sur la droite : le papier quadrillé débordait bien de 36 px, mais son `max-width` le plafonnait à 1116 px en l'accrochant à gauche (boîte plus large que son conteneur + marges automatiques → Chrome annule les marges au lieu de les rendre négatives).

Correction : le papier n'a plus de plafond de largeur (`max-width:none`, `width:calc(100% + 36px)`, `margin-inline:-18px`), c'est la **fenêtre** qui porte le plafond (`width:100%; max-width:1080px; margin-inline:auto`). Elle est donc centrée dans une boîte intérieure de papier qui est, elle aussi, parfaitement centrée.

Mesure après correction, de 320 à 1920 px : les trois fenêtres affichent exactement la même largeur et la même hauteur, et l'écart gauche/droite est **0 px** à chaque palier — 1080×484 au-dessus de 1120 px, 1080×484 à 1280, 1008×484 à 1120, 900×484 à 1000, 351×320 à 390. `node check.js` → TOUT EST OK.

## v56 — le carrelage retiré de derrière les fenêtres
La feuille carrelée (fond crème `#fdfaf3`, trame de 28 px, ombre portée) qui portait les fenêtres de « La communauté » et de « Contact » est supprimée : plus de fond, plus de trame, plus de marge intérieure. La fenêtre repose nue sur le fond de la page, exactement comme celle des Livres.

`.cm-hero-art` et `.ct-paper` ne sont plus que des boîtes de centrage : `background:none`, `box-shadow:none`, `padding:0`, `max-width:1080px`, `margin-inline:auto`. Vérifié de 320 à 1920 px : les trois fenêtres gardent la même largeur, la même hauteur et un écart gauche/droite de 0 px (1080×484 sur ordinateur, 351×320 sur téléphone).

Version `?v=56`, six fichiers autonomes régénérés, `node check.js` → **TOUT EST OK**.

## v57 — page « Mentions légales »
La page traînait encore sur l'ancien gabarit : un héros centré avec la pastille « INFORMATIONS », puis trois blocs de texte pleine largeur, listes à puces rondes, sans sommaire. Rien qui ressemble au reste du site.

Elle reprend maintenant le gabarit de la page **/terms de la référence**, celui-là même qui sert déjà à « Comment acheter » : barre de section en haut (`Légal` + lien vers Contact), colonne de navigation à gauche, article au centre, sommaire « Sur cette page » à droite qui suit la lecture.

| Élément de la référence | Ici |
|---|---|
| Sur-titre « Legal » + h1 | `Légal` + « Mentions légales » |
| Ligne de métadonnées sous le chapeau | `Mise à jour 18 décembre 2026 · Éditeur Kheops Set · Nature Guides numériques` (`.doc-meta`, nouveau) |
| Puces à intitulé gras | `.doc-list`, nouvelle : pastille dorée, intitulé en gras, phrase derrière |
| Encadré d'avertissement | `.doc-note` avec icône, contrasté pour être lisible |
| Sommaire à droite | `.doc-toc`, alimenté par le même script de suivi de lecture |

Les trois textes : **Qui édite ce site** (`#mentions`), **Comment se passe une commande** (`#vente`), **Ce que deviennent tes informations** (`#confidentialite`). Contenu inchangé sur le fond — éditeur, contact, Chariow, devise XAF/EUR/USD, licence personnelle, réclamation au cas par cas — réécrit plus court et mieux ordonné. Les deux anciens liens du pied de page (`#cgv`) pointent désormais vers `#vente`, l'ancre réelle.

Un point à compléter : le nom de l'hébergeur. La page l'annonce honnêtement (« sera nommé ici dès la mise en place de la boutique ») plutôt que d'inventer.

Version `?v=57`, sept fichiers autonomes (dont `kheops-mentions-legales.html`, nouveau), `node check.js` → **TOUT EST OK**, aucun débordement de 390 à 1440 px.

### v58 — recollée à la référence
Trois signatures de /terms manquaient, elles sont reprises :

1. **La barre d'onglets des textes**, sous l'en-tête, comme la barre « Terms of service / Acceptable use / Privacy / Refund » : les trois textes deviennent des onglets soulignés, avec « Écris-nous » à droite. Sur téléphone, la barre glisse horizontalement et remplace la colonne de gauche (le groupe « Les textes » y est masqué pour éviter le doublon).
2. **L'encadré « La version courte »**, juste après le chapeau — l'équivalent du « The short version » bleu de la référence, en crème et or : cinq phrases qui résument tout le cadre légal avant le texte long.
3. **Le bouton « Copier »** collé à droite du titre, avec son état « Copié » : il copie le texte de l'article dans le presse-papiers.

La ligne de métadonnées reprend les icônes de la référence (`Mise à jour`, `Éditeur`) sur une seule ligne. Contenu et ancres inchangés (`#mentions`, `#vente`, `#confidentialite`).

Version `?v=58`, sept fichiers autonomes, `node check.js` → **TOUT EST OK**.

## v59 — passage mobile et tablette
Tour complet de la référence en 390 × 844 et 768 × 1024, puis tour du site aux mêmes largeurs, page par page (accueil, livres, fiche livre, comment acheter, communauté, notre histoire, contact, commande, mentions légales).

**Ce que fait la référence sur mobile** : en-tête de 72 px avec le bouton principal à droite, h1 entre 32 et 43 px, chapôs à 17-18 px, texte courant à 16 px, une seule colonne, cartes pleine largeur, boutons empilés sur toute la largeur. Aucun débordement horizontal. Notre échelle était déjà dans ces valeurs (h1 34-45 px, corps 15-16 px) : le problème n'était pas la typographie, c'était l'interaction et l'alignement.

**Défauts trouvés et corrigés**

| Défaut | Mesure avant | Après |
|---|---|---|
| En-tête décentré sous 900 px | 62 px de vide à droite à 390, **270 px à 768**, 302 px à 834 | 18 px / 18 px sur téléphone, 40 px / 40 px au-delà |
| Liens du pied de page | rangées de **17 px** de haut | 40 px, texte 14 px |
| Icônes sociales du pied | 36 × 36 | 44 × 44 |
| Sélecteur de devise | 28-30 px | 40 px |
| Lien logo | 34 px | 44 px |
| Boutons d'onglets communauté, bouton Copier, lien de doc, zoom | 23 à 33 px | 40 à 44 px |
| Texte de la fenêtre de démonstration du héros | 8-9 px | 9,5 à 11,5 px |
| Légendes des chiffres, légende communauté | 10 px / 13 px | 12 px / 14 px |

**Cause du décentrage de l'en-tête** : la pilule est une grille à trois colonnes. Sous 900 px la navigation passe dans le panneau, mais une règle plus spécifique (`.site-head .nav-pill`, écrite après le palier 800) laissait la grille en trois colonnes : les commandes tombaient dans la colonne du milieu au lieu de la dernière. Corrigé par `grid-template-columns:minmax(0,1fr) auto` + `justify-self:end` dans le bon palier.

**Vérification** : 7 largeurs (320, 390, 414, 768, 834, 1024, 1120) × 9 pages — aucun débordement horizontal, aucune cible tactile sous 35 px, aucune erreur JS. Sur appareil tactile (`hover:none`), les cibles confortables s'appliquent même au-delà de 1024 px (iPad Pro en paysage). Sur ordinateur à la souris, les liens de pied de page restent fins, comme sur la référence.

Version `?v=59`, sept fichiers autonomes, `node check.js` → **TOUT EST OK**.

**Reste à faire (signalé, non traité ici)** : les pages « fiche livre » et « commande » sont encore sur l'ancien gabarit (fil d'Ariane à 11 px, blocs `.product` / `.checkout`) ; elles passent le contrôle tactile mais ne sont pas au niveau visuel des autres pages.

## v60 — la page d'erreur (404)

**Ce qu'il y avait avant** : rien. Une adresse inconnue — `?page=blog`, `?page=Contact`, un lien mort, un `id` de livre inexistant — retombait silencieusement sur l'accueil. Le visiteur croyait avoir cliqué juste alors qu'il s'était perdu.

**Ce que fait la référence** : `tryminmin.com/cette-page-nexiste-pas` répond une vraie 404 avec un surtitre discret « 404 », un très gros titre (« This page drifted off. »), une phrase d'explication, la mascotte, un seul bouton noir pour rentrer, puis le pied de page complet. Pas de moteur de recherche, pas de liste de liens utiles à rallonge.

**Ce qu'on a repris** : le même squelette, un ton un peu moins chiffré. Surtitre « Erreur 404 » (petit, gris, une pastille dorée), titre « Cette page n'existe pas. » (46 à 92 px selon la largeur), une phrase (« Le lien est peut-être ancien, ou la page n'a jamais existé. Rien n'est cassé : c'est juste le mauvais chemin. »), deux boutons — « Revenir à l'accueil » en noir, « Voir les livres » en clair — et la mascotte du site, qui flotte doucement, 232 px (190 sous 980, 160 sous 760), en `mix-blend-mode:multiply` pour disparaître sur le fond crème.

**Ce qu'on a ajouté** : quatre portes de sortie sous le titre de section « Ou reprendre par ici » — Les trois guides, Comment acheter, La communauté, Nous écrire — parce qu'une page d'erreur utile n'est pas seulement un aveu, c'est une redirection. Les mêmes quatre cartes se replient en deux colonnes sous 980 px et en une colonne sous 760 px.

**Routage** : `views[route]?views[route]():notfound()` — une route inconnue ne retombe plus sur l'accueil. `product()` renvoie `notfound()` quand l'`id` du livre n'existe pas, au lieu d'un ancien encart « Oups ». Le titre de l'onglet devient « Page introuvable — Kheops Set ».

**Limite à connaître** : le site est un fichier unique à routes `?page=` — tant qu'il est servi ainsi, la page d'erreur est côté client et le serveur renverra toujours un code 200. Sur un vrai hébergement avec réécriture d'URL, il faudra faire pointer le gestionnaire 404 du serveur vers ce même fichier (ou vers `?page=inexistant`) pour que les moteurs de recherche voient un vrai 404.

**Vérification** : `?page=nimportequoi`, `?page=livre&id=xyz`, `?page=Contact`, `?page=blog` → page d'erreur en 390, 768 et 1440 ; aucun débordement horizontal, quatre cartes, aucune cible tactile sous 35 px, aucune erreur JS. Le dégradé crème du héros rejoint le blanc bien avant la fin de la section pour qu'aucune ligne d'arrêt ne soit visible sous la mascotte.

Version `?v=60`, huit fichiers autonomes (dont `kheops-page-introuvable.html`), `node check.js` → **TOUT EST OK**.

**Reste à faire (toujours signalé, non traité ici)** : les pages « fiche livre » et « commande » restent sur l'ancien gabarit.

## v61 — la fiche livre devient une page de vente

**Ce qu'il y avait avant** : la fiche livre était restée sur l'ancien gabarit — un fil d'Ariane à 11 px qui passait sous l'en-tête, la couverture, un prix, un bouton doré, puis deux blocs gris. Elle informait. Elle ne vendait pas.

**La page de référence** : `/dictation` sur `tryminmin.com` — sa page produit. Son squelette, relevé et repris ici :
1. ouverture centrée (libellé discret, très gros titre, une phrase, deux boutons) ;
2. une « fenêtre » qui montre l'objet, avec deux cartes flottantes ;
3. une bande de quatre chiffres séparés par des filets ;
4. les bénéfices en lignes : libellé + titre + paragraphe + liste à coches, avec une preuve à droite ;
5. une grille « à qui ça sert » (six tuiles icône + titre + une ligne) ;
6. « Questions, answered. » en deux colonnes, l'accordéon à droite ;
7. quatre tuiles vers les autres pages, puis un appel final.

**Ce qu'on en a fait, guide par guide** (le contenu change, la structure non) :

| Bloc | Rôle commercial |
|---|---|
| Ouverture | la promesse en un titre, le prix, le bouton, et trois réassurances (Chariow, mobile money, lien immédiat) |
| Fenêtre produit | la couverture en grand, deux cartes flottantes (« Extrait · page 9 », « À toi à vie ») |
| Bande de chiffres | une fois / PDF / zéro compte / deux minutes — les quatre objections de départ, traitées avant d'être posées |
| « Tu te reconnais ? » | la douleur nommée en trois phrases, à côté du paragraphe du guide |
| Sommaire | trois chapitres numérotés, une phrase chacun, puis « À la fin, tu sais » : trois résultats concrets |
| Extrait | une vraie page de papier, à gauche, et le bouton à droite |
| Clôture | le dernier argument + la boîte d'achat (couverture, prix, bouton, trois coches, la note légale du guide) |
| FAQ | cinq questions par guide, dont toujours « et le paiement, comment ça se passe » |
| Deux autres guides | la vente croisée, en tuiles, sans insister |

**Ajouts pensés pour la conversion** : une barre d'achat collante en bas sur téléphone et tablette (elle apparaît quand l'ouverture est passée, disparaît quand la boîte d'achat est à l'écran et en fin de page) ; le guide gratuit vend les deux guides payants au lieu de se vendre lui-même ; aucun compte à rebours, aucune promotion, aucun faux témoignage — le site n'en a aucun, on n'en invente pas.

**Deux choses à relire de près** : les titres de chapitres et l'extrait sont écrits pour la démonstration, à partir des bénéfices déjà annoncés sur le site. Si le PDF dit autre chose, il suffit de corriger les trois textes dans `SALE` (app.js) — rien d'autre ne bouge.

**Vérification** : trois guides × huit largeurs (320 à 1440) — aucun débordement, aucune erreur JS, aucune cible tactile sous 35 px hors liens de texte. Sous 400 px, les boutons longs passent sur deux lignes au lieu de pousser la page. `node check.js` → **TOUT EST OK**.

Version `?v=61`, onze fichiers autonomes (les trois fiches en plus), `python3 build.py` → 1 504 Ko.

**Reste à faire (toujours signalé)** : la page « commande » est encore sur l'ancien gabarit — c'est la dernière.

## v62 — la fiche livre refaite : le livre, pas une page de site

La v61 est abandonnée. Le client n'en a rien gardé : c'était un calque de la page produit de la référence, donc un air déjà vu. Le principe change : **la fiche n'est plus une page de site qui parle d'un livre, c'est une page composée comme le livre lui-même.** Et tout ce qui y est écrit sort des PDF fournis.

### Ce qui n'allait pas, dans les faits

La v61 annonçait « trois chapitres, un plan » et un extrait qui commençait par « Tu n'as pas un problème d'argent, tu as un problème de sorties ». **Cette phrase n'existe dans aucun des trois livres.** Le chapitre 1 du Capital s'appelle « Le Suicide du Paraître », la phrase d'ouverture est « Si tu dois t'endetter pour impressionner des gens qui ne t'aiment pas, tu n'es pas riche. Tu es le clown du village. » Inventer des extraits pour vendre un PDF que l'acheteur va ouvrir deux minutes plus tard, c'est le meilleur moyen de perdre le client au moment où il reçoit le fichier.

### Ce que la page contient maintenant, et d'où ça vient

| Élément | Source exacte |
|---|---|
| Titre, sous-titre, nombre de parties, de chapitres, de pages | page de titre et fichier (`LE CAPITAL DU BATISSEUR.pdf` : 49 pages, 3 parties, 8 chapitres) |
| Citation d'ouverture | phrase du livre, avec son chapitre et sa page (« Le Suicide du Paraître », page 5) |
| Les trois passages « Feuilleter » | texte recopié tel quel, page par page (5-6, 9-10, 39-40 pour le Capital) |
| Sommaire | « Le Plan de Construction » du livre, repris chapitre par chapitre avec ses numéros de page |
| « Ce que ce livre est / n'est pas » | tiré de l'avertissement légal, de la conclusion et du contenu réel |
| Les deux autres guides, le bon de commande | données du site (prix, Chariow, licence) |

Les trois livres ont été relus dans leurs fichiers : `LE CAPITAL DU BATISSEUR.pdf` (49 p.), `LE CODE DU BÂTISSEUR.pdf` (24 p., 7 principes pages 8 à 20), `LE PROTOCOLE D'ISOLATION.pdf` (6 p., 3 étapes). Aucune phrase des extraits n'a été réécrite : elles sont coupées, jamais reformulées, et leurs numéros de page sont ceux du fichier.

### La composition, nouvelle de bout en bout

1. **L'ouverture est noire** — comme une couverture posée sur une table : le titre en serif, un filet doré, le sous-titre du livre en italique, la fiche technique (parties / chapitres / pages), le prix et le bouton. La couverture est photographiée sur un carton crème, légèrement de travers, avec son étiquette.
2. **La citation du livre**, en très gros serif sur papier crème, signée de sa page. Le livre parle avant nous.
3. **Feuilleter** — un livre ouvert à deux pages : titre courant en italique, numéro de chapitre, titre, lettrine, texte en serif, et une citation en doré dans la marge. Trois passages, trois onglets, chacun avec ses numéros de page en bas de page. Sur téléphone, les deux pages se lisent l'une sous l'autre.
4. **Le sommaire** — le vrai, avec points de conduite et numéros de page, groupé par parties en chiffres romains.
5. **Ce que ce livre est / ce qu'il n'est pas** — deux colonnes sur fond noir. C'est ce bloc qui protège l'achat : on dit ce que le lecteur ne trouvera pas.
6. **Le bon de commande** — un coupon : titre, sous-titre, prix, bouton, puis les quatre conditions (format, paiement, livraison, licence) et la note légale du livre. Les deux autres guides, en pastilles, en dessous.

**Typographie** : les textes du livre sont en `Georgia` (serif système, donc rien à télécharger, et lisible même hors ligne) ; les libellés et les boutons restent en `DM Sans`. C'est ce mélange qui fait la différence avec le reste du site, sans en changer la palette.

**En-tête** : sur cette page seulement, la pilule de navigation garde son fond crème en permanence — sinon le logo et les liens disparaissent dans l'ouverture noire.

**Vérification** : trois guides × dix largeurs (320 à 1440) — aucun débordement, aucune cible tactile sous 35 px, aucune erreur JS. Onglets au clavier (flèches gauche/droite). `node check.js` → **TOUT EST OK**.

Version `?v=62`, onze fichiers autonomes, `python3 build.py` → 1 511 Ko.

**Reste à faire** : la page « commande », toujours sur l'ancien gabarit.

## v63 — la fiche livre passe en trois dimensions

La v62 était propre, mais plate. Le client a demandé autre chose : du mouvement, de la 3D, des pages qui tournent au défilement, « quelque chose qui sorte du coma ». La référence donnée cette fois est `sybiosme.com`.

### Ce que la visite de la référence a montré

Le site est bâti sur trois idées, et ce sont elles qui ont été reprises :

1. **Un champ de points** qui occupe tout le fond et réagit (le sien est en WebGL, avec des formes en demi-teintes qui se transforment au scroll). Ici, un `canvas` dessine une trame de points qui s’allume autour du curseur et respire au défilement — même famille visuelle, sans WebGL ni dépendance.
2. **Des sections qui s’inversent** : le noir et le papier se succèdent, et c’est ce contraste qui rythme la page. Chez nous : ouverture noire, pages crème, plan crème, verdict noir, commande noire.
3. **Des scènes épinglées** : une section qui se bloque à l’écran et dont le contenu change au fur et à mesure du scroll (`sticky` + progression). C’est exactement le mécanisme demandé pour « les pages du livre qui défilent ».

Il a aussi pris : le très grand mot en contour qui déborde des bords, les libellés en petites capitales précédés d’un losange doré, les cartes en perspective qui glissent latéralement, et les gros titres à deux registres (une ligne pleine, une ligne en creux).

### La page, section par section

1. **Ouverture noire, plein écran.** Le titre en deux lignes (la seconde en doré), le champ de points qui suit le curseur, le mot « Bâtisseur » en contour sur 270 px en bas, et **le livre en 3D** : couverture, dos avec son titre à la verticale, tranche de pages, ombre portée. Il tourne de 10° quand on défile et s’incline sous le curseur. **Au survol, la couverture s’ouvre** et révèle la première page du livre, avec sa citation et son numéro de page.
2. **Le bandeau** qui défile en continu : parties, chapitres, pages, édition.
3. **Feuilleter — la scène épinglée.** La section fait 330 % de la hauteur de l’écran et se bloque. À mesure que l’on descend, **les pages tournent en 3D** (rotation sur l’axe vertical, profondeur, dépassement) : chapitre 1, chapitre 2, conclusion. Le texte est celui des PDF, à sa page, avec titre courant, lettrine, citation en marge et folio. Une barre dorée mesure la progression ; les trois pastilles permettent d’aller directement à un passage (flèches du clavier comprises).
4. **Le plan — le livre qui se vide.** Les chapitres **sortent du livre** en perspective : une bande horizontale de cartes inclinées qui glisse latéralement au défilement, chaque carte avec son numéro, son titre, son sujet et sa page. Les trois parties sont des cartes noires, avec leur chiffre romain.
5. **Le verdict**, sur le noir : ce que le livre est / ce qu’il n’est pas.
6. **Le bon de commande**, sur le noir, avec les quatre conditions et les deux autres guides.

### Ce qui reste vrai

Tous les textes viennent des PDF. Rien n’a été inventé ni « amélioré » : les citations sont mot pour mot, les titres de chapitres sont ceux des sommaires, les numéros de page sont ceux des fichiers. Les chiffres affichés (3 parties, 8 chapitres, 49 pages pour le Capital ; 7 principes pour le Code ; 3 étapes pour le Protocole) sont ceux des livres, et le titre du plan se calcule tout seul à partir du sommaire — il ne peut pas se contredire.

### Technique, sans dépendance

Aucune bibliothèque ajoutée : CSS 3D (`transform-style: preserve-3d`), un `canvas` 2D, `IntersectionObserver`, `requestAnimationFrame` avec verrou pour ne pas recalculer à chaque pixel. Tout est désactivé proprement si `prefers-reduced-motion`.

**Mesures** : 3 guides × 12 largeurs (320 → 1600) — aucun débordement, aucune cible tactile sous 34 px, aucune erreur JS. Sur téléphone, la scène épinglée redevient une pile de pages que l’on fait défiler, le livre reste en 3D mais ne s’ouvre plus (pas de survol), et une barre d’achat collante apparaît.

Version `?v=63`, onze fichiers autonomes vérifiés hors ligne (`file://`), `python3 build.py` → 1 526 Ko.

**Reste à faire** : la page « commande », toujours sur l’ancien gabarit.

## v64 — retour à la première version de la fiche

Le client a demandé de revenir à la première version de cette page. C'est donc le retour à la **page de vente crème**, celle du départ : la même langue visuelle que le reste du site — cartes à 20 px de rayon, pastilles, filets, Manrope et DM Sans, dégradé crème en ouverture. La 3D de la v63 et la composition « page de livre » de la v62 sont retirées : les classes `bx-*` et `bk-*` ont disparu du CSS et du JS, il ne reste rien des deux essais.

**Ce qui revient** : l'ouverture crème avec la couverture posée sur son carton (`book3d`, celui de la page Les livres), la bande de quatre chiffres, le sommaire par parties, trois extraits en cartes, « ce que ce livre est / n'est pas », la FAQ, le bon de commande et la barre d'achat collante sur téléphone.

**Ce qui reste de la v62 et qu'on ne perd pas** : le contenu. Le sommaire est le vrai, les trois extraits sont mot pour mot avec leur page, le verdict et les quatre conditions du bon de commande sont ceux du livre. Les chiffres de la bande sont tirés des fichiers, avec une quatrième donnée propre à chaque guide :

| Guide | Bande de chiffres |
|---|---|
| Le Capital du Bâtisseur | 3 parties · 8 chapitres · 49 pages · 14 cas réels |
| Le Code du Bâtisseur | 7 principes · 24 pages · 2025 édition · 1 principe par jour |
| Le Protocole d'Isolation | 3 étapes · 6 pages · 1 soirée · 3 archétypes |

La FAQ de la fiche ne reprend que les questions qui concernent le livre ouvert (les questions générales plus celles qui renvoient à ce guide), six au maximum.

**Mesures** : 3 guides × 9 largeurs (320 → 1600) — aucun débordement, aucune cible tactile sous 34 px, aucune erreur JS. `node check.js` → **TOUT EST OK**. Version `?v=64`, onze fichiers autonomes vérifiés hors ligne, `python3 build.py` → 1 514 Ko.

**Note** : les versions v61, v62 et v63 ne sont pas conservées dans le projet (le code a été remplacé à chaque fois). Si l'une doit revenir, elle est à reconstruire.

## v65 — la fiche se règle

Retouches demandées sur la v64, une par une :

1. **Le livre est un objet 3D qui suit la souris.** La couverture s'incline de quelques degrés dans le sens du curseur et se soulève de 7 px, puis revient à sa place quand on sort. C'est le même geste que sur la page Les livres, en plus vivant : les variables `--rx/--ry/--lift` sont pilotées au `pointermove`, avec une transition de 280 ms. Les deux couvertures de la nouvelle section réagissent pareil. Désactivé au doigt et si `prefers-reduced-motion`.
2. **Les pastilles sont retirées** (3 parties · 8 chapitres · 49 pages). Elles faisaient doublon avec la bande de chiffres juste en dessous.
3. **Feuilleter devient un carrousel sur téléphone.** Une carte à la fois, deux boutons ronds de 52 px, un compteur « 01 sur 03 », et le glissement au doigt. Le balayage horizontal remplace 2 400 px de page. Sur ordinateur, les trois passages restent côte à côte.
4. **Les deux autres guides ont leur propre section**, après le bon de commande : « Ça pourrait t'intéresser. » — les cartes des livres, la couverture en 3D, le nom et le prix, rien d'autre.
5. **Cette section se marie avec le pied de page** : même crème (`#f4f0e7`), même halo chaud, et le pied de page perd sa marge haute sur cette page pour que les deux ne fassent qu'un seul champ. Plus aucune bande blanche entre le bon de commande et le bas de page.
6. **Le lien « Les trois guides » passe au-dessus de la couverture** sur mobile : lien, puis le livre, puis le titre. Il ne se retrouve plus coincé sous l'image.
7. **« Avant d'acheter » est refait** : un seul panneau, deux côtés séparés par un filet, un losange doré au sommet, des numéros en chiffres anciens (01, 02, 03) et deux pastilles — cochée à gauche, cerclée à droite.

**Mesures** : 3 guides × 10 largeurs (320 → 1600) — aucun débordement, aucune cible tactile sous 34 px, aucune erreur JS. Version `?v=65`, onze fichiers autonomes vérifiés hors ligne, `python3 build.py` → 1 520 Ko.

## v66 — depuis la boutique, on entre dans le livre

Deux corrections sur la page **Les livres**, plus la fiche de la v65 qui n'avait pas encore été gravée dans les fichiers autonomes.

1. **Le bug de navigation est corrigé.** Depuis un fichier autonome, cliquer une autre fiche ouvrait toujours *Le Capital* : le générateur (`build.py`) réécrivait en dur `id=routes.get('id')` par l'id de la fiche en cours de génération, donc la fiche affichée ne dépendait plus du lien cliqué. Le générateur se contente maintenant d'**ajouter un défaut** — `id=routes.get('id')||'capital'` — et ne touche plus au routeur. Vérifié en `file://` : `fiche-capital → boutique → Code → Protocole → capital`, chaque clic ouvre bien la fiche demandée.
2. **Les cartes des livres mènent à la fiche.** Sur chaque colonne, le bouton devient **« Voir la fiche »** (`?page=livre&id=…`) et un lien discret passe dessous : **« Commander directement »** pour les deux guides payants, **« Télécharger directement »** pour le protocole (`?page=commande&id=…`). La couverture reste cliquable. On entre donc dans le livre, et c'est la fiche qui vend.
3. **Le badge « Le plus choisi » remonte en haut à droite** de la colonne Code (`top:16px`, `12px` en dessous de 1000 px). Il ne chevauche plus le bouton.
4. **Cibles tactiles** : le lien direct fait 34 px de haut (marge interne) sur téléphone comme sur ordinateur. Il ne reste sous le seuil que le lien texte « Le canal WhatsApp le reçoit en premier », qui est une phrase dans un paragraphe.

**Mesures** : boutique en 320 / 390 / 768 / 1024 / 1440 — aucun débordement, 3 « Voir la fiche », 3 liens directs, badge à 12–16 px des bords, aucune erreur JS. `node check.js` → TOUT EST OK. Version `?v=66`, `python3 build.py` → 1 520 Ko + onze fichiers autonomes.

## v67 — le sommaire tourne sur un cylindre

Le client a envoyé un composant React (`tilted-grid-hero`) et l'a désigné comme **l'effet exact** qu'il veut pour la section sommaire des fiches. Le projet n'a ni React, ni Tailwind, ni TypeScript : le composant a donc été **porté en CSS et JavaScript purs**, sans aucune dépendance ajoutée, et il fonctionne tel quel dans les fichiers autonomes hors ligne.

**Ce qui a été repris du composant** : une rangée de cartes qui défile de droite à gauche en suivant l'intérieur d'un cylindre. Le centre fait face, les extrémités se rapprochent du lecteur et se courbent, et elles s'éteignent dans la page. Une boîte CSS ne peut pas se courber : chaque carte est découpée en **16 lamelles verticales**, chacune inclinée de son propre angle autour de l'axe du cylindre. La carte entière (une seule animation) porte les 16 lamelles — elles ne peuvent donc jamais se désolidariser ni montrer deux textes différents. Seul le décalage de départ change d'une carte à l'autre, et c'est lui qui décide de sa place sur l'arc. La bande est animée en `transform` seulement, le fondu latéral est un masque fixe.

**Pour chaque livre, ses propres cartes.** Le sommaire de chaque fiche donne une carte par entrée réelle du fichier — 8 pour Le Capital, 9 pour Le Code, 5 pour Le Protocole — avec le numéro de chapitre, la page, le titre, la phrase de description et la partie. Rien n'est inventé : tout sort du `toc` déjà présent dans le code. Quand une carte sort de l'écran, elle reprend l'entrée suivante, donc les huit ou neuf cartes tournent sur les 5 à 7 emplacements que la géométrie réclame.

**Réglages** : distance caméra 2,2 rayons (le 1,6 du composant écrasait les cartes des extrémités les unes sur les autres), courbure 70° sur ordinateur, 62° sur tablette, 54° sur téléphone, fondu 15 % / 13 %. Une carte avance en 6,5 s sur ordinateur et 6 s sur tablette.

**Arrêt et accessibilité** : la bande se met en pause au survol (pour lire une carte), s'arrête dès qu'elle sort du champ, et avec `prefers-reduced-motion` elle est **dessinée figée** — les sept cartes restent posées sur l'arc, on ne perd pas l'image. La bande est `aria-hidden` : le sommaire lisible (partie par partie, avec les pages) reste juste en dessous, intact.

**Mesures** : 320 / 390 / 768 / 1024 / 1440 / 1600 — aucun débordement, 3 à 7 cartes selon la largeur, 0 cible tactile sous 34 px, 60 images par seconde, aucune erreur JS. `node check.js` → TOUT EST OK. Version `?v=67`, `python3 build.py` → 1 528 Ko, onze fichiers autonomes, bande vérifiée en `file://`.

## v68 — le sommaire reste seul, et Feuilleter se dessine

**Le sommaire se réduit à ce qui tourne.** Les trois cartes statiques (La Défense, L'Offensive, L'Armure) sont retirées : il ne reste que la bande de chapitres sur son cylindre, et rien d'autre. Le plan complet n'est pas perdu pour autant — il passe en liste réservée aux lecteurs d'écran (`sr-only`), puisque la bande est décorative. La section s'arrête plus court, sans le grand vide qui suivait.

**Feuilleter reprend l'animation envoyée.** Le composant React est là encore porté en CSS et JavaScript purs, sans dépendance :

1. **Les panneaux s'empilent au défilement.** Les trois passages sont trois panneaux `sticky` : le premier se pose sous l'en-tête, le suivant monte et le recouvre, l'ancien s'efface et recule de 4,5 % — la mesure se fait sur les cartes elles-mêmes, pas sur les panneaux, sinon la carte s'effaçait alors qu'elle était encore seule à l'écran.
2. **Chaque passage a son dessin au trait, animé par une horloge.** Neuf scènes, une par passage et par livre : le théâtre de l'apparence (Capital 1), les mains tendues et le bouclier (Capital 2), les 10 % qui partent au coffre (Capital 3), la pluie et le parapluie (Code 1), la roue et le mois de cases (Code 2), l'escalier de briques (Code 3), le cercle des dix (Protocole 1), la quarantaine (Protocole 2), le pacte signé et verrouillé (Protocole 3). Tout est dessiné dans la même langue que le site : filets d'encre, points, or, légende en petites capitales.
3. **Les traits se tracent vraiment.** Un petit moteur lit `data-d` (tracé entre deux temps), `data-o` (fondu), `data-p` (apparition avec rebond), `data-m` (déplacement) et `data-spin` (rotation), puis rejoue chaque boucle de 10 à 11 secondes : tout s'efface à la fin et repart. L'horloge ne tourne que quand la scène est à l'écran, et chaque scène a la sienne.
4. **La légende dit ce qui se passe**, avec les mots du passage : « le théâtre », « l'apparence », « le prix du ticket », « quitter la scène ». Elle change de ligne au rythme du dessin.
5. **Sur téléphone et tablette**, les panneaux deviennent un carrousel qui défile au doigt (90 % de large, accroche par carte), avec les deux flèches et le compteur `01 sur 03` conservés.

**Contrôles** : dessins complets en `prefers-reduced-motion` (horloge figée sur l'image de fin, légende comprise) ; 60 images par seconde avec les trois scènes à l'écran ; aucun débordement de 320 à 1600 ; zéro cible tactile sous 34 px ; aucune erreur JS. `node check.js` → TOUT EST OK. Version `?v=68`.

## v69 — Feuilleter devient une page de livre, puis un ordre de mission

Le client a demandé ce qui pourrait remplacer la section Feuilleter. Trois constats ont guidé la réponse :

- les dessins au trait illustraient une métaphore, pas le livre : sur trois écrans de défilement, l'acheteur n'apprenait rien de ce qu'il achète ;
- les pages brutes des PDF sont très aérées (un paragraphe, beaucoup de blanc, texte sans habillage) : les montrer telles quelles aurait nui au produit ;
- la section ne finissait sur aucune action.

**Ce qui remplace tout ça**

1. **« Trois pages, telles quelles. »** Les trois passages sont désormais composés comme des pages de livre : titre courant à gauche, chapitre à droite, titre en Georgia, texte justifié avec césure, lettrine, la phrase clé posée sur un filet d'or, et le folio réel au centre du bas de page. Trois onglets (`01 Chapitre 1 · page 5`) et le glissement au doigt sur téléphone ; les flèches du clavier passent d'une page à l'autre. Aucun texte réécrit : ce sont les paragraphes déjà extraits du fichier.
2. **« Ce qu'il te reste à faire. »** Juste après, les gestes que le livre demande, recopiés mot pour mot avec leur page : pour Le Capital, l'ultimatum des 48 heures du fichier lui-même — le Garrot (ce soir), la Fondation (demain matin), la Première Brique (demain soir) ; pour Le Code, la question qui reste, le vote du jour, la brique quotidienne ; pour Le Protocole, le « Non de Bâtisseur », le silence armé, le pacte à imprimer et signer.
3. **Un bouton au bout.** La section se termine sur un bandeau : nombre de pages réel, prix, et le bouton de commande. La fiche a maintenant une relance au milieu de sa lecture, pas seulement en haut et en bas.

**Ce qui a été supprimé** : les neuf scènes dessinées, leur moteur d'horloge, l'empilement collant et le carrousel de panneaux. Les classes `pd-ex-*`, `ex-scene`, `pd-card*` ont disparu du CSS et du JS — il ne reste rien des trois écrans.

**Mesures** : `node check.js` → TOUT EST OK (aucun débordement de 320 à 1600) ; onglets à 46 px de haut, page lisible à 320 px ; aucune erreur JS ; onglets utilisables au clavier (flèches, `aria-selected`, panneaux liés par `aria-controls`). Version `?v=69`, `python3 build.py` → onze fichiers autonomes.

## v70 — Feuilleter et les missions deviennent deux scènes épinglées

Le client a refusé la version 69 : « très basique, très laid, UX obsolète ». Il ne demandait pas une autre mise en page, il demandait un **composant** : quelque chose qui bouge, qui a de la profondeur, qui réagit au geste du lecteur — dans l'esprit du cylindre du sommaire et des couvertures en 3D. Les deux sections statiques sont donc remplacées par deux scènes pilotées au défilement. Rien n'a été ajouté côté contenu : les mêmes trois pages, les mêmes trois missions, les mêmes folios.

**1. « Feuilleter » — le livre qu'on tourne (scène épinglée)**

- La scène se fixe à l'écran sur trois hauteurs de fenêtre. Le défilement n'anime rien au temps : il **écrit une position**. Chaque feuille lit deux variables, `--exit` (elle se tourne et découvre la suivante) et `--back` (elle attend, posée en retrait sous celle qui est ouverte), et en tire sa place dans l'espace.
- La page est un **bloc de papier** : deux feuilles mortes derrière, biseau, ombre portée, pli de lumière, signet doré. Elle est **tournée de 6°** au repos, comme un livre posé entrouvert.
- Le passage d'une page à l'autre est une **rotation autour de la pliure** (`transform-origin: 0% 50%`, `rotateY` jusqu'à 94°) avec la page suivante **déjà en dessous**, pleinement lisible : pas de fondu croisé, donc jamais deux textes superposés. La page qui s'en va est soulevée de 120 px vers le lecteur ; celle qui attend remonte de 90 px et reprend sa taille au moment d'être découverte.
- La dernière page **ne se tourne pas** : on ne tourne pas la page de la fin.
- À gauche, le sommaire du livre suit la scène : `01 Chapitre 1 · page 5` s'allume en noir et or quand sa page est ouverte, et le filet doré en bas de scène marque l'avancement. Une ligne verticale en marge donne le titre du livre.
- Sans JavaScript, ou si le visiteur préfère réduire les animations, la scène **redevient une pile** : les trois pages à la suite, toutes lisibles, sans épinglage ni transformation.

**2. « Après la dernière page » — les missions se gravent (scène épinglée)**

- Le fond passe du crème à l'encre : c'est la même scène, mais elle se joue en noir. La navigation flottante **s'inverse** au passage (verre sombre, logo blanc, bouton crème) et reprend ses couleurs en sortant.
- Les trois missions arrivent **de loin, l'une après l'autre** (`rotateX` et `translateZ`), séparées par une barre qui se tire en or. Un relais strict fait qu'une seule mission occupe l'écran : jamais de texte en surimpression.
- Chaque mission porte son **folio gravé** en chiffres creux à droite (39, 40, 40 — les pages réelles), et le mot qui résume le livre (« 48 heures », « Le chantier », « La purge ») se déplace en filigrane au fond, éclairé **à contre-jour** par une lueur d'or qui monte du bas.
- Trois traits de progression en bas ; le dernier reste affiché jusqu'au bout, sous le bandeau de commande (prix réel, nombre de pages réel) qui monte ensuite sur le noir.

**Mesures** : `node check.js` → TOUT EST OK (aucun débordement de 320 à 1600, sur les neuf pages) ; aucune page de texte coupée ni débordante sur les trois livres à 1440×900, 1280×800, 1024×768, 768×1024 et 390×844 ; `prefers-reduced-motion` rendu en pile lisible (deux captures) ; aucune erreur JS. Version `?v=70`.

## v71 — le hero parallax, et « Comment acheter » refaite

**1. Le composant Aceternity « Hero Parallax », porté à la main**

Le composant fourni est en React + TypeScript + Tailwind v4 + Motion. Ce site est un fichier HTML/CSS/JS autonome, sans build ni `npm i` : le composant a donc été **porté**, pas installé.

- **La mécanique est celle de la source** : un conteneur de 300 vh, `perspective:1000px`, `transform-style:preserve-3d`, un en-tête `max-w-7xl` puis un plan qui porte trois rangées de cartes `24rem × 30rem` (écart 5rem, `flex-row-reverse` sur les rangées 1 et 3). Au défilement, `translateX` va de 0 à 1000 px sur les rangées 1 et 3, de 0 à −1000 px sur la rangée 2 ; `rotateX` 15→0, `rotateZ` 20→0, `translateY` −700→300, `opacity` 0,2→1 sur les premiers 20 %.
- **Le ressort est le même** : `stiffness 300`, `damping 30`, intégré image par image dans le navigateur, au lieu de `useSpring`. Le rendu est identique à celui de Motion (même modèle masse-ressort-amortisseur).
- **Le survol est le même** : la carte remonte de 20 px, un voile sombre à 82 % descend, le titre blanc apparaît en bas à gauche. La seule différence est que le titre est **dans** le lien (la source le met à côté, donc invisible au clavier).
- **Ce qui change, et pourquoi** :
  - Tailwind → CSS : aucune dépendance dans un fichier autonome. Les valeurs utilitaires sont recopiées telles quelles (h-24rem, w-30rem, gap-5rem, mb-5rem, py-40, perspective 1000px).
  - `motion/react` → un moteur de ressort de 30 lignes dans `app.js`.
  - Les 15 cartes ne sont plus des captures de produits externes mais **des morceaux réels du site** : les trois couvertures, un extrait du Capital (page 6), son sommaire, deux billets de prix, les captures Facebook/Instagram/YouTube, « 48 heures », la mascotte, les 150 K, le canal WhatsApp, l'adresse de contact. Chaque carte mène à sa page.
  - Palette crème / noir / or de la maison, au lieu du gris Tailwind par défaut.
  - `prefers-reduced-motion` : le plan s'immobilise et les cartes se rangent en grille (la source n'a pas de traitement, Motion anime quand même).
  - Le conteneur mesure 260 vh et la dérive verticale s'arrête à 300 px : à 300 vh / 500 px il restait une bande blanche d'un demi-écran au milieu du hero.
  - Un bouton dans l'en-tête (absent de la source) : un hero de page de vente sans action n'en est pas un.

**2. Le hero est posé sur trois pages** : Les livres, Notre histoire, Comment acheter — même composant, texte d'en-tête propre à chaque page.

**3. « Comment acheter » entièrement refaite**

L'ancienne page était un document à sommaire latéral. Elle devient une page qui vend :

- **Le guichet** — un bons de commande à talon, perforé, avec code-barres, qui **se retourne** quand on change de guide ; il **s'incline** en suivant le curseur. Le prix affiché est le vrai (`data-xaf`), la page réelle du guide aussi. Trois boutons de sélection, utilisables au clavier (flèches, début, fin).
- **Le paiement** — bande noire : le site ne voit pas la carte, Chariow encaisse, la devise est la tienne, le PDF part par email. La barre de navigation s'inverse au passage.
- **Le prix et la devise** — démonstration vivante : trois boutons XAF / EUR / USD qui pilotent le vrai sélecteur du site, avec le taux Frankfurter du jour et le montant recalculé en direct.
- **Le reçu** — une feuille posée de travers qui liste ce qu'on reçoit, avec un tampon.
- **Un souci ?** — WhatsApp et `kheopset@gmail.com`, et rien d'autre, comme demandé.
- Aucun comparatif, aucun chiffre inventé, aucun numéro de téléphone affiché.

**Contrôles** : `node check.js` → TOUT EST OK (zéro débordement de 320 à 1600 sur les neuf pages) ; aucun texte tronqué sur les trois heros ; `prefers-reduced-motion` rendu en grille lisible pour le hero et en pile pour les scènes de la fiche ; changement de guide et changement de devise vérifiés au clic ; zéro erreur JS. Version `?v=71`.

## v72 — la fin des boutons à débattement

Trois demandes, trois chantiers.

**1. La page « Comment acheter » se termine comme « Les livres »**

Le bloc de fin des livres (`.lb-cta`) est repris **tel quel** : la carte crème, les quatre anneaux concentriques, la mascotte qui flotte, le titre, le paragraphe et les deux pastilles. Seul le texte change de page — le titre, les deux boutons et le renvoi vers les trois guides sont les mêmes, la phrase parle de ce qui se passe ici (le Protocole se télécharge sans carte, sans compte, sans passer par le paiement). L'ancienne fin `.aide-end` et son CSS sont supprimés.

**2. La devise se remarque, sans grossir d'un pixel**

Le `<select>` natif est remplacé par un bouton de **30 px de haut** — exactement la hauteur d'avant — mais qui se voit : filet or, fond crème translucide, code en gras espacé, chevron or qui se retourne. Le menu **s'ouvre sous le bouton** (`.sh-cur{position:relative}` + `top:calc(100% + 9px)`), pas au-dessus, pas ailleurs : trois lignes (code + nom + coche sur la devise active), ouverture animée de 7 px, fermeture au clic extérieur, à `Échap` et après choix.

- Le vrai `<select id="currency">` reste dans la page, caché : c'est lui qui porte l'état, `localStorage` et la conversion. Le bouton ne fait que le piloter (il pose la valeur puis déclenche `change`), donc **tous** les prix du site continuent de suivre.
- Clavier complet : `Entrée`/`Espace`/`↓` ouvrent, `↑↓` circulent, `Home`/`Fin`, `Entrée` choisit, `Échap` referme et rend le focus au bouton. `aria-haspopup="listbox"`, `aria-expanded`, `role="option"`, `aria-selected`.
- Sur petit écran le menu s'ancre à gauche du bouton (à droite il sortait de 23 px).

**3. Plus un seul « bouton à débattement » sur le site**

Le sélecteur segmenté XAF/EUR/USD — celui de la démonstration à côté de « Exemple en direct » — est supprimé, et le balisage qui restait sur d'autres pages avec lui. À sa place, dans la même carte : un **tableau des trois monnaies**, sans bouton, sans état, sans mouvement.

```
XAF            EUR            USD
7 990 FCFA     ≈ 12,18 €      ≈ 13,05 $
```

Les trois montants sont calculés au taux Frankfurter du jour (les taux sont désormais chargés systématiquement, même quand la devise courante est le XAF, sinon les colonnes restaient vides). Le gros chiffre au-dessus continue de suivre la devise choisie dans la barre — c'est le seul point de commande du site, et il est en haut.

**4. La pastille qui bat a disparu**

Les six pastilles à halo doré (`.hp-kick`, `.lb-kicker`, `.ab-kicker`, `.cm-kicker`, `.ct-kicker`, `.dev-live`) et leur `@keyframes devPulse` sont remplacées partout par un **trait d'or de 26 px** qui s'efface vers la droite — un filet de mise en page, immobile. Dans la maquette WhatsApp du hero, le point « en ligne » devient un petit losange plein, sans halo.

**Contrôles** : dix routes × deux largeurs (1440 et 390) → **zéro débordement, zéro erreur JS** ; le menu s'ouvre bien sous le bouton (`menu.top > bouton.bottom`), au clic comme au clavier, et `XAF → EUR → XAF` recalcule les billets (`7 990 FCFA` → `≈ 12,18 EUR` → retour) ; la page d'aide se termine par six sections dont le bloc `.lb-cta` (465 px de haut, 4 anneaux) ; les marqueurs mesurent 26 × 1 px, rayon 0. Version `?v=72`.

## v73 — des photographies dans les trois heros

Le hero parallax était le même sur **Les livres**, **Notre histoire** et **Comment acheter** : les quinze mêmes cartes, dont trois captures d'écran de réseaux sociaux et une planche de mascotte. Chaque page a désormais **son propre jeu**, et les cartes qui n'étaient pas des photos le sont devenues.

**Ce qui a été fabriqué**

Dix photographies générées pour ce site, puis recadrées à la main : 1136 × 912 à la sortie, **1000 × 800** dans le site — soit exactement le rapport de la carte (`30rem × 24rem`, 1,25, la même à toutes les tailles : 480 × 384 sur ordinateur, 336 × 269 en tablette, 256 × 205 sur téléphone). Aucune n'est déformée : `object-fit:cover`, cadrage centré, `width`/`height` déclarés pour que le navigateur réserve la place.

- **Les livres** (5 photos) — un téléphone tenu dans un lit le soir, une tablette et un café au matin, un bureau en fin de journée, un téléphone dans un bus de nuit, une tablette sur une natte. Le contexte est la lecture, pas le produit : les trois couvertures restent les vraies, les prix et l'extrait aussi.
- **Notre histoire** (4 photos) — des mains qui raturent un manuscrit au stylo rouge, une pyramide de pierre posée entre deux carnets, un chantier au lever du soleil, un homme de dos devant les toits de Douala. **Aucun visage** : la page dit « Pas de nom, pas de photo », une photo de l'auteur la contredirait. Une cinquième image (un homme écrivant, visage visible) a été écartée pour cette raison.
- **Comment acheter** (3 photos, provisoires) — le bureau, la nuit, la natte. **Elles sont empruntées au jeu des livres** : la limite de génération d'images (10 par tour) a été atteinte avant les photos propres à cette page. Les cinq images dédiées (payer sur son téléphone, la boîte mail, le reçu, la livraison, la lecture du soir) sont à produire au prochain tour ; il suffira de changer les trois lignes du jeu `aide`.

**Ce qui change dans le code**

- `HP` n'est plus une liste unique mais trois jeux : `HP.livres`, `HP.histoire`, `HP.aide`. `heroParallax()` lit `o.set` ; les trois pages passent `set:'livres' | 'histoire' | 'aide'`.
- Un helper `pho(src, alt, nom, lien)` produit une carte complète (visuel + libellé au survol + destination), pour que les photos soient cliquables comme les autres cartes.
- Chemins **littéraux** (`./assets/web/hp-livres-1.webp`) et non composés : c'est ce qui permet à `build.py` de les inliner dans les fichiers autonomes. Avec un chemin dynamique, ils restaient des liens relatifs et les images étaient cassées hors du site (vérifié : `kheops-livres.html` en `file://` charge bien 5/5, 4/4 et 3/3).
- `server.js` n'énumérait que des fichiers un par un : toute nouvelle image renvoyait 404. La liste blanche accepte désormais `/assets/….{webp,png,jpg,ico}`.
- CSS : `.hp-plate--photo` en plein cadre, léger zoom (1,03) au survol de la carte, désactivé si `prefers-reduced-motion`.

**Contrôles** : dix routes × trois largeurs (1440, 768, 390) → **zéro débordement, zéro erreur JS, zéro image cassée** ; `check.js` → TOUT EST OK ; les trois autonomes de hero chargent leurs photos en `file://` ; poids des images : 500 Ko pour les dix (WebP qualité 80), soit +790 Ko par fichier autonome (2 377 Ko pour le site entier). Version `?v=73`.

## Travailler sur ce dépôt

Deux fichiers pour les humains comme pour les agents :

- **`AGENTS.md`** — le mode d'emploi : ce qu'est le projet, les règles de contenu (aucune citation inventée, chiffres sourcés), le système de design, les huit pièges qui ont déjà coûté des versions, et ce qu'on ne casse pas. À lire avant la première ligne de code.
- **`./verify.sh`** — les portes de vérification en une commande : syntaxe des trois JS, absence de fonction définie deux fois, cohérence du `?v=`, `check.js` sur 9 routes × 3 largeurs (avec le serveur de contrôle démarré et éteint automatiquement), reconstruction des 11 autonomes et **contrôle qu'aucun chemin d'image relatif ne subsiste** dans les fichiers autonomes. Sort en erreur à la première porte qui casse.

L'idée vient d'ECC (`affaan-m/ECC`, MIT) : les règles d'un projet doivent être **écrites et exécutables**, pas redites à chaque prompt. On n'a pas installé ECC — ses 72 agents et 329 skills visent des dépôts à tests et à build, ce que ce site n'est pas — mais on a repris sa partie utile : un fichier de règles toujours chargé et un hook qui refuse une livraison cassée.

## v76 — les deux demandes annulées

La v74 (barre « tubelight », bouton de paiement Uiverse, bouton à cadre, contact en bento) et la v75 (retrait de la lampe, encadrement ovale, contact allégé) sont **annulées**. Le site revient à son état d'avant la v74, et rien d'autre n'a été touché.

### Ce qui a été retiré

| Élément | État |
|---|---|
| Lampe de navigation (`.sh-lamp`, ressort JS) | supprimée. L'onglet actif se marque par `.sh-nav a[aria-current]`, comme avant. |
| Bouton de paiement Uiverse (`.kpay*`) | supprimé, crédit MIT compris : il n'y a plus de code de cette source dans le dépôt. |
| Encadrement ovale (`.kf*`, `.kframe*`) | supprimé. |
| Bento de contact (`.ct-b*`) | supprimé. |

`grep -n "kpay\|kframe\|kf-m\|sh-lamp\|ct-b"` sur `app.js` et `style.css` ne rend plus que des homonymes sans rapport (`.ct-browser`, `.ct-body`…).

### Ce qui est revenu

- **Les boutons** sont les pastilles d'origine : `.pill dark`, `.pill gold`, `.pill light`, `border-radius:30px`, l'ombre `0 6px 12px`, le `translateY(-3px)` au survol, et la flèche `arrowUR` après le libellé. Les achats sont en `.pill gold`, les actions principales en `.pill dark`, les secondaires en `.pill light`.
- **La page contact** reprend sa disposition d'avant : le corps est `.ct-main` — la carte du formulaire à gauche (filet, rayon 20, fond blanc) et `.ct-cards` à droite, la pile de cartes WhatsApp et Email avec leurs liens. Les textes des cartes sont ceux du tableau `cards` de `contact()`, qui n'avait pas bougé.
- Le formulaire de démonstration dans la fenêtre de navigateur (`.ct-stage`, `.ct-app`) reste au-dessus, comme avant la v74.

### Ce qui n'est pas revenu à l'identique

Les libellés, les variantes et les liens des CTA sont ceux d'avant, mais **la flèche `arrowUR` a été remise sur tous les boutons convertis** — le composant à cadre l'avait fait disparaître. Si une flèche manquait sur l'un d'eux à l'époque, elle est là en trop : c'est le seul écart connu avec l'état d'avant la v74.

### Sauvegarde

L'état v75 (lampe, `.kpay`, `.kf`, bento) est gardé dans `sauvegardes/` — `app.js`, `style.css`, `README.md`, `AGENTS.md`, `index.html`. Il suffit d'écraser les fichiers du dépôt par ceux-là pour retrouver la v75.

**Contrôles** : 11 routes × 3 largeurs (1440, 768, 390) → zéro débordement, zéro erreur JS, **zéro `.kpay`/`.kf`/`.sh-lamp`** dans le DOM, et aucune pastille au rayon inférieur à 25 px ; `verify.sh` → Livrable OK ; 11 autonomes reconstruits. Version `?v=79`.

## v79 — les heros de pages secondaires deviennent des fenêtres animées

Troisième version de cet en-tête, et la bonne : on reprend le langage des pages **contact** et **communauté** — le papier, la fenêtre de navigateur, la barre à trois pastilles — et **une scène animée à l'intérieur**, différente par page. Le titre de la page reste **sous** la fenêtre, avec son chapô et ses repères. Aucun bouton.

### Le cadre — `secHero()` + `s2Scene(kind)`

`.s2-stage` → `.ct-paper` → `.ct-device` → `.ct-chrome` (les trois pastilles + un chip d'URL `kheopsset.com/livres`) → `.s2-app`. Ce sont les classes de la page contact : rien de nouveau n'a été inventé côté décor.

`.s2-app` est un conteneur de requête (`container-type:inline-size`) en `aspect-ratio` 1120/560 — 700 px sous 820, 760 px sous 560. Toutes les tailles internes sont en `cqw` : la scène se réduit d'un bloc sur téléphone, comme la maquette de la page contact.

Piège rencontré, à ne pas refaire : `.ct-paper .ct-device` impose `height:484px` (et 320 px sur mobile) pour la maquette de contact. Il faut la lever (`.s2-stage .ct-device{height:auto}`), sinon le cadre s'écrase. `width:100%` est aussi nécessaire sur `.s2-app` : en conteneur de requête, il ne prend pas la largeur de son parent tout seul.

### Les trois scènes

| Page | Scène | Durée | Détail |
|---|---|---|---|
| Les livres | La bibliothèque qui s'ouvre | 9 s | Trois fiches de guides ; un curseur entre, glisse sur *Le Capital du Bâtisseur*, la carte se soulève, une onde part du clic, puis la boutique laisse place à la fiche produit (couverture, prix, 49 pages, bouton or). |
| Comment acheter | Les quatre temps du guichet | 11 s | ① le bon de commande → ② la page Chariow et ses deux moyens de paiement, avec le spinner → ③ « Paiement confirmé » et la notification d'email → ④ le PDF et sa barre de téléchargement. |
| Notre histoire | La silhouette | 10 s | Une page « À propos » vide, cadre de photo en pointillés ; le curseur trace la pyramide, elle se remplit de pierre ; deux yeux s'ouvrent et clignent ; le titre se pose, puis « 0 visage · 1 idée par jour · 4 réseaux » et « et on répond à chaque message ». Aucun guide, aucun prix : c'est l'histoire de l'auteur anonyme. |

### La mécanique

- **Une seule durée par scène** : tout est en `@keyframes` CSS (pas de librairie, pas de `setTimeout` par élément).
- Les animations ne démarrent qu'à l'écran : un `IntersectionObserver` pose `.is-live` sur `.s2-stage` (seuil 0,3), et le CSS ne passe en `running` que sous cette classe.
- **Pause au survol** : `.s2-stage:hover *{animation-play-state:paused!important}`.
- **`prefers-reduced-motion`** : plus d'animation du tout, et chaque scène garde sa meilleure image fixe (la grille des guides, le bon de commande, la pyramide avec ses yeux et ses trois chiffres).
- Les scènes sont `aria-hidden="true"` : le contenu réel est le titre sous la fenêtre.

Les trois couvertures et `ic('check')` sont réutilisés ; **aucune image n'a été générée** pour ce tour.

**Contrôles** : 3 pages × 2 largeurs → zéro débordement, zéro erreur JS, scènes vivantes (`is-live` posé), captures à 1,2 s / 4 s / 6,2 s / 8,2 s / 9 s ; `verify.sh` → Livrable OK ; 11 autonomes reconstruits. Version `?v=79`.

## v80 — l'en-tête passe **au-dessus** de la fenêtre, et la scène remplit la fenêtre

La v79 avait deux défauts, tous deux corrigés ici : le titre passait **sous** la fenêtre, et la scène flottait **au milieu** d'une fenêtre trop large — « ce n'est pas plein écran, c'est juste le milieu ».

### 1. Le même en-tête que Contact et La communauté

Les trois pages reprennent exactement la présentation des deux pages de référence, dans cet ordre :

1. **la fenêtre** n'est plus en haut : c'est le bloc de texte qui ouvre la page,
2. **le titre** — le même `h1` que sur contact, `clamp(38px,5.6vw,72px)`, deux lignes, centré,
3. **le sous-titre**,
4. puis la **fenêtre du navigateur**, comme sur contact : `kheopsset.com/livres`, `/comment-acheter`, `/notre-histoire`.

`secHero()` ne rend plus qu'un bloc `.s2-in` (accroche + titre + chapô) suivi de `.s2-stage`. Les anciens repères chiffrés (`.s2-meta`) ont disparu : contact et communauté n'en ont pas. Le fond est le même dégradé crème que `.ct-hero`, et la fenêtre est posée sur du blanc.

### 2. La scène occupe toute la fenêtre

C'était le vrai reproche. La fenêtre garde son ratio 1120/560, mais **la page intérieure est maintenant une vraie page, bord à bord** : plus de contenu centré dans un cadre vide.

| Page | La page dans la fenêtre | Durée |
|---|---|---|
| Les livres | Une barre de titre (« Les trois guides · 79 pages · PDF »), puis **trois colonnes** de couvertures pleine hauteur ; le curseur glisse, la carte se soulève, puis la **fiche produit prend toute la fenêtre** — couverture sur une moitié, titre, page, prix et bouton or sur l'autre. | 9 s |
| Comment acheter | Un **guichet à deux volets** sur toute la hauteur : à gauche la couverture, à droite le récapitulatif. ① récapitulatif + total + « Payer maintenant » → ② moyens de paiement + spinner → ③ « Paiement confirmé » + notification → ④ le PDF et sa barre. | 11 s |
| Notre histoire | Deux volets : **le texte** (À propos, « Une silhouette, pas un visage. », une phrase, les trois chiffres) et **le dessin** sur fond crème. La pierre se trace, se remplit, les yeux s'ouvrent et clignent, puis le texte et les chiffres se posent. | 10 s |

### 3. Ce qui a été appris en chemin (à ne pas refaire)

- **`text-align:center` de l'en-tête se transmettait aux scènes** : le contenu des pages intérieures se retrouvait centré, décalé de 250 px. `.s2-app` force `text-align:left`.
- **Une image `height:100%` dans une grille ne se contient pas** : `object-fit:contain` ne s'applique pas, la couverture débordait de la fenêtre. Les couvertures sont maintenant en `position:absolute` + `inset` dans un cadre `position:relative` — la seule formulation qui ne déborde jamais.
- **Les rangées de grille doivent être explicites** : `grid-template-rows:minmax(0,1fr)` sur `.s1-prod`, `.s2-step`, `.s3`, sinon la rangée prend la hauteur du contenu et dépasse la fenêtre.
- **Un délai d'animation sur une piste infinie désynchronise** : les traits intérieurs de la pyramide partaient en biais. Ils ont leur propre `@keyframes` (`s3-draw-in`), pas un `animation-delay`.
- **Le texte de « Notre histoire » apparaissait à 50 %** de la boucle : la fenêtre semblait vide les deux premières secondes. Il se pose maintenant à 12 %.

### 4. Téléphone

À moins de 560 px, la scène garde sa page mais passe en **une colonne** avec des tailles en pixels : les trois guides s'empilent en lignes (couverture 56 × 76, titre 13,5 px), le guichet met la couverture au-dessus du récapitulatif, l'histoire met le dessin sous le texte. Le ratio de la fenêtre s'allonge par scène (`data-s2`), pour que rien ne soit coupé : `1120/1420` pour les livres, `1120/1660` pour l'achat, `1120/1430` pour l'histoire.

### 5. Correction — la fenêtre a **exactement** les dimensions de Contact

Premier jet : `.ct-paper` gardait son `padding:18px` et sa texture, et `.s2-stage` avait un `max-width` — la fenêtre apparaissait donc **plus petite que celle de Contact**, posée dans un cadre blanc visible sur le crème. C'est corrigé en copiant les mesures de la page contact, au pixel :

| | Contact | Nos trois pages |
|---|---|---|
| `.ct-device` (la fenêtre) | 1080 × 484, à `x = 180` | **1080 × 484, à `x = 180`** |
| `.ct-app` (la page dedans) | 1080 × 448 | **1080 × 448** |
| barre à pastilles | 36 px | 36 px |
| le papier autour | `padding:0`, fond transparent | `padding:0`, fond transparent |

- `.s2-stage` passe en pleine largeur (`max-width:none`, `background:#fff`, `padding: 120px 5% 96px`) : la bande blanche couvre toute la page, donc **il n'y a plus de cadre autour de la fenêtre** — c'est la page Safari qui occupe tout l'espace.
- `.s2-stage .ct-paper` perd son `padding`, sa texture et son ombre : seul `.ct-device` reste visible, avec son liseré et son ombre portée.
- `.s2-app` prend `aspect-ratio:1120/465` pour tomber sur 448 px de haut à 1080 de large.
- Le titre passe au gabarit exact de Contact (`clamp(46px,6vw,82px)`, `margin:20px 0`), le dégradé crème se termine en blanc **avant** la fenêtre (`linear-gradient(... 460px)`), et l'écart titre → fenêtre est le même 120 px.

**Contrôles** : 3 pages × 2 largeurs (1440, 390) → zéro débordement horizontal, zéro erreur JS ; captures de chaque scène à six instants de sa boucle (les animations sont mises en pause par l'API Web Animations pour photographier un instant précis) ; `verify.sh` → Livrable OK ; 11 autonomes reconstruits. Version `?v=81`.

## v82 — ANNULÉE — les trois scènes devenaient des dessins

> **Annulée en v83, à la demande du client.** Les lignes qui suivent sont gardées pour mémoire ; le code correspondant a été retiré.

Décision du client : « les animations qui tournent en boucle dans les pages Safari, plutôt sous forme de dessin » — même boucle, mais **un trait dessiné au lieu d'une fausse interface** : plus de curseur, plus de bouton, plus de champ, plus de fenêtre dans la fenêtre. Un dessin par page, sur le papier crème, qui se trace à l'arrivée, se pose, puis repart.

Le cadre ne bouge pas : c'est toujours la fenêtre de Contact, 1080 × 484 à `x = 180`, sans papier autour (v81).

### Les trois dessins

| Page | Le dessin | Ce qui se trace |
|---|---|---|
| Les livres | **Trois livres sur une étagère** — un droit avec sa gravure carrée, un plus haut avec son signet or, un troisième **penché** contre le second et sa pastille or. | l'étagère → les livres un par un → les plats, le signet et le motif → trois étoiles d'or qui scintillent. |
| Comment acheter | **La pièce, le reçu, le cachet** — une pile de pièces vues de côté, un reçu corné à trois lignes, un cachet rond avec sa coche et son éclat. | le reçu → le pli et la première ligne → les pièces, le cachet et sa coche → l'éclat du cachet et les deux dernières lignes. |
| Notre histoire | **La silhouette de pierre** — la pyramide à degrés, deux yeux, le sol. | le sol → le contour → les deux assises internes → le bloc se remplit de pierre → les yeux s'ouvrent, clignent, et les trois étoiles s'allument. |

Le vocabulaire est commun aux trois pages : encre `#171817`, or `#c69a4a`, papier `#fbf7ec`, étoile d'or pour « l'idée ». Aucun texte, aucune image bitmap : tout est en `<svg>`.

### La mécanique du trait

- **`pathLength="100"`** sur chaque chemin : `stroke-dasharray:100` et `stroke-dashoffset:100→0` tracent le chemin quelle que soit sa longueur réelle — un seul jeu de keyframes pour tous les traits.
- **Cinq paliers** `t1 → t5` (0-16 %, 10-26 %, 22-40 %, 36-54 %, 50-68 %) : les éléments arrivent dans l'ordre du dessin, avec un léger recouvrement pour que le trait ne s'arrête jamais.
- **Une seule durée, 11 s**, pour tout : le dessin, les remplissages, les yeux et la boucle. Le raccord est géré par un fondu (`dwLoop`) : 12 % d'opacité à 0 %, plein de 6 % à 93 %, retour à 12 % à 100 %. Aucune coupure visible au redémarrage.
- Les remplissages (la pierre, le cachet) et les yeux sont des `<path>` avec leurs propres fenêtres ; les étoiles sont des marques pleines qui apparaissent en `scale`.
- Toujours : démarrage à l'écran (`IntersectionObserver` → `.is-live`), pause au survol, et `prefers-reduced-motion` qui fige **le dessin complet** (traits tracés, remplissages et étoiles visibles), sans boucle.

### Téléphone

Le dessin est un SVG en `viewBox="0 0 1080 448"` : il se réduit tout seul, sans une seule règle de mise en page. Sous 560 px la fenêtre est un peu plus haute (`1080/640`) et le dessin est agrandi de 24 % pour ne pas nager dans le crème.

**Contrôles** : 3 pages × 2 largeurs (1440, 390) → zéro débordement, zéro erreur JS ; captures de chaque dessin à 3 s, 8 s, 9 s et sur le raccord de boucle (10,3 s / 10,8 s / 11,3 s) ; `verify.sh` → Livrable OK ; 11 autonomes reconstruits. Version `?v=82`.

## v83 — retour à la v81 : les scènes redeviennent des pages

Le client a annulé les dessins de la v82. Le code est revenu **à l'état exact de la v81** :

- les trois scènes sont de nouveau **des pages dans la fenêtre** — la boutique et la fiche produit pour *Les livres*, le guichet en quatre temps pour *Comment acheter*, la silhouette et ses trois chiffres pour *Notre histoire* ;
- le cadre ne bouge pas : fenêtre **1080 × 484 à `x = 180`**, page intérieure 1080 × 448, `.ct-paper` neutre, aucun cadre blanc — c'est la correction de la v81, elle est conservée ;
- tout le bloc `.drw` (SVG au trait, `pathLength`, paliers `t1`→`t5`, boucle en fondu) a été **supprimé** de `style.css`, et `s2Scene()` est revenue aux trois scènes de la v80/v81.

Ce qui a été retiré du code, pour ne pas le confondre avec un reste à faire : `.drw`, `.ln`, `.is-gold`, `.dash`, `.fl`, `.eye`, `.pop`, les keyframes `dw*`, et les surcharges mobiles du dessin (`transform:scale(1.24)`).

**Contrôles** : 3 pages × 2 largeurs → zéro débordement, zéro erreur JS ; fenêtre mesurée à 1080 × 484 sur les trois pages ; `verify.sh` → Livrable OK ; 11 autonomes reconstruits. Version `?v=83`.

## v84 — une page s'ouvre toujours en haut

Le client : « il y a des pages, quand on les ouvre, elles ne s'ouvrent pas tout en haut, elles s'ouvrent en plein milieu ». Deux causes, toutes deux corrigées dans `app.js`, juste après le rendu de la page.

### 1. Le navigateur restaurait la position tout seul

Chrome, Safari et Firefox **remettent la page à l'endroit où on l'avait laissée** au rechargement et au retour arrière — c'est le comportement par défaut (`history.scrollRestoration = 'auto'`). Sur un site de vente, c'est déroutant : on recharge « Les livres » et on tombe au milieu du paragraphe.

```js
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
```

Et on force explicitement le haut du document au chargement, dans une `requestAnimationFrame`, sur `load`, et sur `pageshow` quand la page revient du cache (`e.persisted`) — sinon le retour arrière sort du cache avec l'ancienne position.

**Une seule exception** : une ancre explicite. `?page=aide#acheter` ouvre toujours *la section demandée*, pas le haut (le `scroll-margin-top:104px` de la feuille de style gère le décalage du bandeau fixe). Si l'ancre n'existe pas, on retombe en haut.

### 2. Cliquer sur le lien de la page où l'on est ne faisait rien

Sur « Les livres », défilé jusqu'à la FAQ, un clic sur « Les livres » dans la navigation ne recharge rien — le navigateur voit la même URL. La page semblait donc « ne pas s'ouvrir ». Un écouteur de clic intercepte maintenant ce cas précis (même chemin, même `?page=`, pas d'ancre) : il ferme le menu mobile s'il est ouvert et ramène en haut en douceur. Tout le reste passe par le navigateur comme avant — y compris les ancres internes (`#faq`, `#vente`), qui ne sont pas touchées.

### 3. La porte de vérification

`check-top.js` (nouvelle étape 5 de `verify.sh`, les autonomes passent en 6) rejoue les trois cas sur 9 routes :

- rechargement depuis le bas de chaque page → `scrollY` doit valoir 0 ;
- retour arrière vers une page qu'on avait défilée → 0 ;
- clic sur le lien de la page courante depuis le milieu → 0.

15 contrôles. C'est cette porte qui empêchera le problème de revenir.

**Contrôles** : `verify.sh` → Livrable OK, **check-top.js : 15 contrôles ok**, check.js 27 lignes, 11 autonomes reconstruits. Ancres internes revérifiées à la main (`#vente` sur les mentions légales, `#faq` sur l'accueil) : elles défilent toujours à la bonne section. Version `?v=84`.

## v85 — même en-tête, même fenêtre que La communauté, à toutes les largeurs

Le client, captures en main : « le dégradé n'est pas identique » et « la taille de la fenêtre Safari n'est pas identique sur toutes les pages — la référence, c'est la communauté et contact ». Il avait raison sur les deux, et le défaut était le même dans les deux cas : j'avais **recopié** le décor de Contact au lieu de le **réutiliser**.

### La cause

- Le dégradé : `.s2-hero` avait son propre `linear-gradient` avec des arrêts **en pixels** (`#fdfaf4 400px, #fff 460px`). Sur ordinateur, le texte fait 545 px, donc la fin du dégradé tombait juste avant la fenêtre ; sur téléphone le texte est plus haut et plus court, et le crème s'arrêtait *trop tard* — d'où le fond qui ne ressemble pas à celui de La communauté.
- La fenêtre : `.s2-stage .ct-device{height:auto}` **annulait** la hauteur de Contact (484 px, puis 320 px sous 760 px) et la remplaçait par un `aspect-ratio` propre à chaque page (1120/1420, 1120/1660, 1120/1430…). D'où des fenêtres de 448 à 747 px de haut selon la page et la largeur.

### La correction

`secHero()` ne rend plus une copie du décor : il rend **exactement le balisage de Contact**.

```html
<section class="ct-hero">
  <span class="ct-kicker"><i></i>…</span>
  <h1>…</h1><p>…</p>
</section>
<section class="ct-stage s2-stage">
  <div class="ct-paper"><div class="ct-device ct-browser">
    <div class="ct-chrome">…</div>
    <div class="s2-app">…</div>
  </div></div>
</section>
```

Plus aucune règle `.s2-hero`, `.s2-in`, `.s2-kick`, `.s2-lead`, `.s2-stage` : le dégradé, les marges, le papier et la hauteur de la fenêtre sont ceux de `.ct-hero` / `.ct-stage` / `.ct-paper` / `.ct-device`. `.s2-app` prend la place restante comme `.ct-app` (`flex:1;min-height:0`). Résultat mesuré, identique à Contact **au pixel** :

| Largeur | Hauteur du hero | Fenêtre | Corps |
|---|---|---|---|
| 1440 | 545 | 1080 × 484 | 448 |
| 1024 | 503 | 922 × 484 | 448 |
| 768 | 432 | 691 × 484 | 448 |
| 560 | 415 | 504 × 320 | 290 |
| 390 | 422 | 351 × 320 | 290 |

### Le corps de 290 px

Sous 760 px la fenêtre ne fait plus que 290 px de haut (barre 30 comprise). Les scènes passent donc en **version compacte en pixels**, calées sur cette hauteur : les trois guides deviennent trois lignes avec vignette (comme la liste de La communauté), le guichet garde une bande d'illustration de 52 px au-dessus du texte, l'histoire garde le texte et un bandeau de 78 px avec la pierre. Plus de fenêtre plus longue d'une page à l'autre — et plus rien de coupé.

Au passage, le volet du bon de commande débordait de 27 px à 1080 de large (la note du bas était rognée) : les interlignes des lignes de récapitulatif ont été resserrés, `scrollHeight - clientHeight` vaut 0.

### La porte de vérification

`check-frame.js` (étape 6) compare, à **cinq largeurs**, la hauteur du hero, la position, la largeur, la hauteur de la fenêtre et la hauteur du corps de *chaque page à scène* à celles de **Contact**. 15 contrôles. Si une page dérive de 1 px, la livraison est refusée.

**Contrôles** : `verify.sh` → Livrable OK — check.js 27 lignes, check-top 15 contrôles, **check-frame 15 contrôles**, 11 autonomes reconstruits. Version `?v=85`.

## v86 — chaque bouton d'achat ouvre la passerelle Chariow

Demande : « je veux qu'on configure chaque bouton d'achat. L'achat se fera via l'API de paiement Chariow. Il faudra aussi le webhook. J'aimerais que, lorsqu'on clique sur "acheter le livre", la page qui s'ouvre soit cette passerelle de paiement Chariow. »

Les quatre boutons du site (héros de la boutique, « Commander directement » de la liste, fiche produit, guichet de « Comment acheter ») pointent désormais tous vers le même point d'entrée : **`/api/pay?p=<guide>`**. Ce n'est plus une page du site, c'est une redirection serveur vers Chariow.

### 1. Les trois routes

| Route | Rôle |
|---|---|
| `GET /api/pay?p=capital\|code\|protocole` | le bouton d'achat → `302` vers la passerelle Chariow |
| `POST /api/checkout` | le formulaire de la page Commande → crée la session → `{step, checkout_url}` |
| `POST /api/webhook/chariow` | le Pulse de Chariow (vente réussie / panier abandonné) |

`/api/pay` décide dans cet ordre : **lien de paiement direct** s'il est configuré (un seul aller-retour, aucune clé nécessaire) ; sinon **session par l'API** si un email est disponible ; sinon la **page de commande** du site (prénom + email), dont le formulaire appelle `/api/checkout`.

### 2. Ce que le bouton fait, concrètement

```js
// app.js — les quatre boutons
const payUrl = b => location.protocol === 'file:'
  ? `${url('commande')}&id=${b.id}`   // fichier autonome ouvert en double-clic
  : `/api/pay?p=${b.id}`;             // site servi : passerelle Chariow
```

```js
// api/pay.js, en résumé
if (p.link) return redirect(res, p.link);            // 1. lien direct
// 2. session API si un email est fourni
// 3. sinon : /index.html?page=commande&id=<guide>
```

### 3. La clé ne quitte jamais le serveur

`CHARIOW_API_KEY` n'est lue que par `api/_chariow.js` et n'est envoyée qu'en en-tête `Authorization: Bearer` vers `api.chariow.com`. Aucune page, aucun `app.js`, aucun autonome ne la contient. `check-pay.js` vérifie en plus qu'elle n'apparaît pas dans les redirections.

### 4. Le Pulse, vérifié par signature

```
x-chariow-signature : sha256=<HMAC-SHA256(corps BRUT, whsec_…)>
x-pulse-event       : successful.sale | abandoned.sale
x-pulse-delivery-id : clé d'idempotence (Chariow rejoue 5 fois)
```

`api/webhook/chariow.js` lit le **corps brut** (jamais un JSON re-sérialisé, sinon la signature casse), compare avec `crypto.timingSafeEqual`, répond `401` si la signature est fausse, `200 {duplicate:true}` si le `delivery-id` a déjà été vu, et journalise une ligne par événement dans `data/ventes.jsonl` (identifiant de vente, email, montant, devise, offre, horodatage). Aucune donnée de carte n'est lue ni écrite. Sans `CHARIOW_WEBHOOK_SECRET`, la route **refuse** (`503`) plutôt que d'accepter du non signé.

Le retour du navigateur sur `redirect_url` (`?page=commande&id=…&etat=retour`) n'est qu'un message d'attente : la commande n'est réputée payée que par le Pulse (ou `GET /sales/{id}` côté serveur).

### 5. Ce qu'il reste à remplir (tableau de bord Chariow)

1. **Clés d'API** → `CHARIOW_API_KEY` (scopes `checkout.write`, `products.read`).
2. **Produits** → `CHARIOW_PRODUCT_CAPITAL`, `…_CODE`, `…_PROTOCOLE` (`prd_…` ou slug).
3. **Lien d'accès direct au paiement** de chaque produit → `CHARIOW_LINK_*` : c'est ce qui rend le clic *immédiat*.
4. **Pulses** → un Pulse « vente réussie » sur `https://<domaine>/api/webhook/chariow`, secret `whsec_…` → `CHARIOW_WEBHOOK_SECRET`.
5. `PUBLIC_BASE_URL` (retour après paiement), `CHARIOW_CURRENCY=XAF`.

Le Protocole est gratuit : Chariow ne crée pas de session pour un produit à prix libre / gratuit par l'API. Son lien direct fonctionne (`CHARIOW_LINK_PROTOCOLE`) ; sans lui, `/api/pay?p=protocole` ramène à la page de commande.

### 6. La porte de vérification

`check-pay.js` (étape 7) lance une **fausse API Chariow** en local, démarre le site branché dessus et rejoue tout : redirections des boutons, en-tête `Authorization`, devise, `custom_metadata`, `redirect_url`, refus 400/405/422, session refusée, `step: completed`, signature valide / fausse / absente / corps modifié, rejeu du même `delivery-id`, journalisation de la vente et de l'abandon, lien direct sans clé d'API. **31 contrôles**, aucune requête vers Internet.

**Contrôles** : `verify.sh` → Livrable OK — 8 portes, `check-pay.js` 31 contrôles, `?v=86`.

### 7. Où sont écrites les ventes

Une ligne JSON par événement dans `data/ventes.jsonl` (dossier ignoré par git, créé au premier événement). Si le disque est en lecture seule — c'est le cas sur Vercel — le journal tombe dans `/tmp`, donc il ne survit pas à un redéploiement : pour un historique durable, brancher le même `appendSale()` sur une base ou une feuille de calcul. Le Pulse reste la source de vérité, la donnée est rejouable.

## v87 — Google Analytics 4 sur tout le site (`G-TNY1XY2XXW`)

Demande : « installe Google Analytics sur tout le site, que ce soit fonctionnel en développement (local) et en production ». Le site est mono-page (`index.html?page=…`) mais chaque clic est un vrai chargement de document : une balise dans `<head>` suffit à couvrir **les neuf pages**, et `build.py` la recopie dans les **onze fichiers autonomes**.

### 1. La balise, et pourquoi elle est injectée par le site

```html
<script>(function(){
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  window.gtag=gtag;
  var off=/[?&]ga=0(&|$)/.test(location.search);
  try{if(localStorage.getItem('ga_off')==='1')off=true}catch(e){}
  if(off)return;                                  // ?ga=0 : rien n'est chargé
  var s=document.createElement('script');
  s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-TNY1XY2XXW';
  document.head.appendChild(s);
  gtag('js',new Date());
  gtag('config','G-TNY1XY2XXW',{send_page_view:false,allow_ad_personalization_signals:false,debug_mode:…});
})();</script>
```

Elle est **injectée** plutôt qu'écrite en `<script async src>` pour une raison précise : avec `?ga=0`, le fichier `gtag.js` n'est même pas téléchargé. Un refus de mesure qui télécharge quand même le mouchard n'en est pas un.

`send_page_view:false` : le site envoie lui-même **une seule** vue par page, avec un chemin lisible. Sans cela, les rapports GA afficheraient `/?page=livre&id=capital&v=87` — illisible, et une ligne par version de cache.

### 2. Ce que GA reçoit

| Page ouverte | `page_path` | `page_title` |
|---|---|---|
| `?page=accueil` | `/` | Accueil |
| `?page=boutique` | `/boutique` | Les livres |
| `?page=livre&id=capital` | `/livre/capital` | Fiche — Le Capital du Bâtisseur |
| `?page=aide` | `/aide` | Comment acheter |
| `?page=commande&id=code` | `/commande` | Commande — Le Code du Bâtisseur |
| `?page=communaute` · `apropos` · `contact` · `legal` | `/communaute` · `/apropos` · `/contact` · `/legal` | La communauté · Notre histoire · Contact · Informations légales |

Rien de nominatif ne part : ni prénom, ni email, ni guide commandé au-delà du titre de page. `allow_ad_personalization_signals:false` coupe la personnalisation publicitaire. La page **Informations légales** l'annonce désormais noir sur blanc, avec le moyen de refuser (`?ga=0`).

### 3. En développement, ici même

Sur `localhost`, `127.0.0.1` ou avec `?ga_debug=1`, la balise part en **mode debug** : les visites apparaissent en direct dans GA4 → **Admin → DebugView**. Vérifié pour de vrai depuis ce poste : `gtag/js` répond **200**, puis `google-analytics.com/g/collect` répond **204** avec

```
en=page_view · tid=G-TNY1XY2XXW · dp=/livre/capital · dt=Fiche — Le Capital du Bâtisseur · ep.debug_mode=true
```

GA accepte donc la mesure ; elle remonte dans le rapport « Temps réel » en quelques secondes.

### 4. En production

**L'URL du site n'est pas nécessaire pour que ça marche** : l'identifiant de mesure `G-…` suffit, GA accepte les visites de n'importe quel domaine. L'URL ne sert qu'à deux choses, plus tard : la déclarer comme « URL du flux » dans GA4 (pour les rapports par domaine et la vérification), et la mettre dans `PUBLIC_BASE_URL` pour le retour après paiement Chariow. Aucune des deux ne bloque aujourd'hui.

### 5. La porte de vérification

`check-analytics.js` (étape 8) : la balise est-elle dans `index.html` **et** dans les 11 autonomes ; le script est-il asynchrone ; une seule vue par page ; les bons chemins et titres sur cinq pages ; `?ga=0` coupe tout ; aucun email dans ce qui part ; aucune erreur JS ; la page s'affiche même quand Google est bloqué. Le contrôle tourne **hors ligne** (requêtes vers `googletagmanager` et `google-analytics` bloquées) et lit la file `dataLayer` : ce sont exactement les données qui partiraient. Les autres portes (`check.js`, `check-top.js`, `check-frame.js`) bloquent aussi GA, pour ne pas remplir les statistiques du client avec nos propres contrôles.

**Contrôles** : `verify.sh` → Livrable OK — 9 portes, `check-analytics.js` 26 contrôles, `?v=87`.

## v88 — les fichiers qui n'ont rien à faire à la racine

Le dépôt GitHub est créé (`RaceInf/kheops-set-motive`) et Vercel le construit. Le premier build a révélé un piège de la plateforme :

```
Build complete — Using app.js as the root entrypoint.
```

Vercel avait pris `app.js` — notre script **navigateur** — pour le point d'entrée d'un **serveur Node**. Tout le site serait devenu une seule fonction serverless exécutant du code écrit pour un navigateur : `location is not defined`, page blanche. La règle de détection est simple : à la racine d'un projet sans framework, `index.js`, `server.js`, `app.js`, `main.js` sont des points d'entrée serveur, jamais des fichiers statiques.

D'où le rangement, qui clarifie aussi l'arborescence :

| Avant | Après |
|---|---|
| `app.js` | `assets/js/app.js` |
| `covers.js` | `assets/js/covers.js` |
| `server.js` (serveur de développement) | `tools/server.js` |

`index.html`, `build.py`, `build-deploy.py`, `verify.sh`, `check-dist.js` et la liste blanche du serveur de développement suivent. La racine du dépôt ne contient plus que `index.html`, `style.css`, `api/`, `assets/`, la configuration et les portes de contrôle : Vercel sert bien un site statique et compile `api/` comme fonctions.

**Contrôles** : `verify.sh` → Livrable OK, `?v=88`, 10 portes.

### 8. En ligne, et ce que Vercel a appris au passage

| | |
|---|---|
| Site | https://kheops-set-raceinferieure-3364s-projects.vercel.app |
| Dépôt | https://github.com/RaceInf/kheops-set-motive (`main`) |
| Projet Vercel | `kheops-set` (`prj_ZTNIxsTP0M52m135qlE003ABfzMr`) — chaque commit sur `main` redéploie |
| Porte en ligne | `node check-live.js <url>` — 26 contrôles, dont les vrais envois à Google |

Trois pièges rencontrés en production, tous corrigés dans `vercel.json` :

1. **Le point d'entrée Node** (v88) : `app.js` à la racine faisait de tout le site une fonction serverless. D'où `assets/js/app.js`.
2. **Le mode « service »** : sans `builds` explicites, Vercel refusait de construire (`No entrypoint found`). `vercel.json` déclare donc chaque famille de fichiers : `api/**/*.js` en `@vercel/node`, `index.html`, `style.css` et `assets/**` en `@vercel/static`.
3. **Les routes des fonctions** : avec `builds`, une fonction répond à `/api/pay.js`, pas à `/api/pay`. Les trois routes sont réécrites explicitement (`routes`), puis `handle: filesystem` sert le reste.

Et un réglage de compte, pas de code : la protection de déploiement (Vercel Authentication) renvoyait tous les visiteurs — et Google — vers une page de connexion. Elle est désactivée sur ce projet ; sans cela, aucun site `*.vercel.app` de ce compte n'est public.

## v89 — « informations incomplètes » : le vrai message de Chariow

Signalement du client : formulaire rempli, bouton « Commander », réponse *informations incomplètes*. Ce texte était le nôtre : Chariow renvoyait bien une erreur précise, mais au format **Laravel** —

```json
{ "message": "The given data was invalid.",
  "errors": { "email": ["Cette adresse est déjà utilisée…"] } }
```

— et notre lecture d'erreur ne connaissait que `message` et `errors` sous forme de **liste**. Le message vivait dans `errors`, un objet indexé par champ : on ne le voyait pas, on ne relayait donc qu'un fallback.

### Ce qui change

1. `describeError()` lit les deux formes (objet par champ et liste) et renvoie **le message exact + le champ fautif**. Le message est affiché tel quel, et le curseur revient dans le champ concerné (`aria-invalid` posé au passage).
2. Le journal serveur garde une trace courte et **expurgée** (`email`, `name`, `phone`, `token`, `key` remplacés par `[masqué]`).
3. La charge utile envoyée à Chariow est **minimale** : plus de `payment_currency` implicite (une devise que le compte ne gère pas provoque précisément un 422) ; la devise n'est envoyée que si `CHARIOW_CURRENCY` est définie.
4. `CHARIOW_PULSE_SECRET` est accepté comme alias de `CHARIOW_WEBHOOK_SECRET` (c'est le nom affiché par Chariow, et c'est celui qui a été saisi).

**Contrôles** : `check-pay.js` 33 contrôles, dont « le message exact de Chariow est relayé » et « le champ fautif est identifié ». `?v=89`.

## v90 — « informations incomplètes » : la vraie cause était ailleurs

Le message de la v89 était relu, mais la production renvoyait toujours un 422. Cette fois la réponse de Chariow a été lue en clair, grâce à une route de diagnostic protégée par jeton (`/api/diag?x-diag=…`), et la cause est nette :

```json
POST /v1/checkout   (product_id + email seuls)
422 { "message": "The first name field is required. (and 4 more errors)",
      "errors": { "first_name": […] , "last_name": […],
                  "phone": […], "phone.number": […], "phone.country_code": […] } }
```

**Chariow n'ouvre pas de session avec un email seul : il exige aussi le prénom, le nom et le téléphone** (`phone: { number, country_code }`). Notre formule n'envoyait que prénom/nom/email quand ils étaient remplis, et le formulaire ne demandait **pas** de téléphone : une commande ne pouvait donc jamais aboutir.

Deuxième défaut, plus sournois : la réponse d'erreur de Chariow contient `"data": []`. Un tableau vide est *vrai* en JavaScript, donc `out.data.data || out.data` prenait le tableau vide pour l'objet de réponse et effaçait le message d'erreur — d'où un `detail` vide côté diagnostic. Le déballage ne retient plus que les objets.

### Ce qui change

1. **Le formulaire demande les quatre informations que Chariow exige** : prénom, nom, adresse email, téléphone (WhatsApp). Elles partent toutes dans la session ; `country_code` vaut `CM` par défaut.
2. **Validation en français, champ par champ**, côté navigateur *et* côté serveur, avec le même texte : « Indique ton prénom. », « Indique ton téléphone… », « Ce numéro ne semble pas complet (6 à 15 chiffres). » Le curseur revient dans le champ fautif (`aria-invalid`).
3. **Les refus de Chariow sont traduits** quand ils sont en anglais (`phone.number` → « Indique ton numéro de téléphone, en chiffres… ») et **gardés tels quels** quand Chariow explique déjà en français. Le champ Chariow (`phone.number`) est ramené au champ du formulaire (`phone`).
4. **Le prénom, le nom et l'email sont mémorisés** dans le navigateur (pas le téléphone… si : aussi), pour ne pas les retaper à la deuxième commande.
5. `/api/pay?p=…&e=…` ne tente plus l'API avec un email seul — elle ne pouvait pas réussir ; il renvoie vers la page de commande avec l'email pré-rempli.
6. **`/api/diag`** (protégée par `CHARIOW_DIAG_TOKEN` via l'en-tête `x-diag`, 404 sans jeton) montre ce que Chariow répond vraiment : boutique, produits, et trois variantes de session. Aucune clé n'y est renvoyée.

### Réponse à la question du client

Faut-il vraiment demander ces informations sur le site, puisque Chariow les demande avant l'achat ? **Oui, il le faut — mais pas tout : quatre champs suffisent, et ce sont exactement ceux que Chariow exige pour ouvrir une session.** Sans eux l'API refuse (422) ; il n'y a pas de version « email seul ». Ce qui a été retiré, c'est tout le reste : pas de mot de passe, pas d'adresse postale, pas de carte, pas de compte.

**Contrôles** : `check-pay.js` 39 contrôles, dont « téléphone transmis au format attendu », « sans téléphone : message clair et champ désigné », « refus Chariow sur phone.number : traduit et relié au champ téléphone », « le corps brut reste caché sans jeton ». `?v=90`.

### v90 en ligne (vérifié le 18 décembre 2026)

Production : `https://kheops-set-raceinferieure-3364s-projects.vercel.app`, `assets/js/app.js?v=90`.

| Contrôle réel | Résultat |
| --- | --- |
| Formulaire rempli (4 champs) → clic « Commander » | redirection vers `https://checkout.orqex.com/cs_…?country=CM&phone=…`, page Orange Money / MTN Mobile Money / Crypto, pays Cameroun |
| `POST /api/checkout` sans téléphone | 400 `{"error":"Indique ton numéro de téléphone : Chariow en a besoin pour la commande.","field":"phone"}` |
| `POST /api/checkout` sans prénom | 400 `{"error":"Indique ton prénom.","field":"first_name"}` |
| `POST /api/checkout` email invalide | 400 `{"error":"Cette adresse email n'est pas valide (exemple : nom@domaine.com).","field":"email"}` |
| Webhook non signé | 401 `signature invalide` (le secret Pulse est bien lu) |
| `/api/diag` sans jeton | 404 |
| `node check-live.js` | 26 contrôles ✓ |
| Parcours navigateur (Playwright) | 0 erreur JS, champs `first_name,last_name,email,phone`, focus remis sur le téléphone quand il manque |

Captures : `captures-v90/en-ligne-commande-1440.png`, `en-ligne-commande-390.png`, `en-ligne-passerelle-1440.png`, `commande-erreur-1440.png`.

## v91 — le formulaire vérifie le remplissage, et le dit

Demande du client : un formulaire « vraiment parfait » au niveau de la vérification et de la sécurité, qui tienne compte des **plusieurs pays** d'où viennent les acheteurs, et un message « pourquoi ces informations » qui se remarque — **sans grossir la police**.

### 1. Ce qui est vérifié, et où

Les mêmes règles existent **deux fois** : dans le navigateur (retour immédiat) et dans `api/checkout.js` (personne ne peut contourner la page en appelant la route directement). `check-form.js` vérifie que les deux listes de pays ne divergent pas.

| Champ | Ce qui est refusé | Ce que la personne lit |
| --- | --- | --- |
| Prénom / Nom | vide, 1 lettre, plus de 50, un chiffre, un symbole | « Le prénom ne contient pas de chiffres. » — tirets et apostrophes acceptés (`N’Guessan-Diallo`) |
| Email | espace, `@` manquant, deux `@`, point en trop, domaine sans point, terminaison d'une lettre, caractère interdit | le message nomme la faute exacte, pas « email invalide » |
| Email (faute de frappe) | `gmial.com`, `gmail.co`, `hotmial.com`, `yaho.com`, `outlok.com`, `icloud.con`… (29 domaines) | « Cette adresse ressemble à une faute de frappe. » + **bouton « Utiliser awa@gmail.com »** en un clic |
| Téléphone | numéro trop court/long **pour le pays choisi**, même chiffre répété, préfixe impossible | « Un numéro Cameroun compte 9 chiffres (exemple : 6 54 17 27 03). » |
| Anti-robot | champ piège invisible (`ap_hp`) rempli | « Envoi refusé. Recharge la page et réessaie. » |

**38 pays** avec indicatif et longueur attendue — le serveur **nettoie comme le formulaire** : `+237 654 17 27 03`, `0612345678` (France) ou `0700000000` (Côte d'Ivoire) sont reconnus, ramenés au numéro national, et un préfixe impossible (`123456789` au Cameroun) est refusé. Liste : Cameroun (défaut), Côte d'Ivoire, Sénégal, Mali, Burkina, Bénin, Togo, Guinée, Gabon, Congo, RD Congo, Tchad, Centrafrique, Rwanda, Nigeria, Ghana, Kenya, Maroc, Algérie, Tunisie, France, Belgique, Suisse, Luxembourg, Canada, États-Unis, Haïti, Brésil, Royaume-Uni, Allemagne, Espagne, Italie, Portugal, Pays-Bas, Chine, Inde, Émirats, Arabie saoudite. Un numéro saisi avec l'indicatif (`+237 654…`) ou avec le zéro initial (France, Côte d'Ivoire) est reconnu et nettoyé.

### 2. Comment l'erreur est signalée (les gens ne lisent pas)

Quatre niveaux, sans agressivité :

1. **Sous le champ** : fond rosé, bordure rouge, icône triangle et une phrase qui dit quoi corriger — reliée au champ par `aria-describedby`.
2. **Curseur remis** dans le premier champ fautif, avec `aria-invalid` et défilement doux jusqu'à lui.
3. **Récapitulatif en haut du formulaire** (`role="alert"`) : « Deux informations à corriger : nom, téléphone. »
4. **Marque verte** dès qu'un champ devient correct (la personne sait qu'elle avance).

Le bouton **reste actif** : un bouton grisé laisse croire que le site est cassé. Et une panne réseau affiche « Connexion interrompue : rien n'a été débité » — jamais une faute de saisie inventée.

### 3. Le message « pourquoi ces informations »

Il quitte le bas du formulaire pour passer **au-dessus des champs**, dans un encadré qui se distingue sans grossir :

- fond crème dégradé qui tranche sur le panneau, **filet vertical or de 4 px** à gauche ;
- pastille noire avec un cadenas ;
- intitulé en petites capitales espacées : **POURQUOI CES QUATRE INFORMATIONS ?** ;
- phrases clés en gras : *directement chez Chariow*, *éditer ton reçu*, *t'envoyer le PDF*, *aucune donnée de carte* ;
- et la police reste à **13 px**, plus petite que le corps de texte des champs : c'est le contraste qui attire l'œil, pas la taille.

`check-form.js` mesure tout ça : le fond diffère du panneau, le filet fait 4 px, la police ne dépasse pas 14 px, et l'encadré est bien **avant** les champs.

### Contrôles

- `check-form.js` : **40 contrôles** dans un vrai navigateur (Chromium), dont 7 emails refusés un par un, la correction en un clic, la longueur par pays, l'absence de débordement en 390 px et zéro erreur JS.
- `check-pay.js` : **51 contrôles** (pays, longueur, champ piège, chiffres dans le prénom, faute de domaine proposée par le serveur lui-même).
- `verify.sh` gagne une étape **10. Formulaire d'achat** ; la livraison reste « Livrable OK ». `?v=91`.

### v91 en ligne (vérifié le 18 décembre 2026)

Production : `assets/js/app.js?v=91`, page `/index.html?page=commande&id=capital`.

| Ce qui a été fait pour de vrai (Playwright sur la prod) | Résultat |
| --- | --- |
| Email `awa.diallo@gmial.com` (faute de frappe) | « Cette adresse ressemble à une faute de frappe. » + bouton **Utiliser awa.diallo@gmail.com** ; le clic remplace bien la valeur |
| `0700000000` avec pays Cameroun | « Un numéro Cameroun commence par 2 ou 6 (exemple : 6 54 17 27 03). » |
| Même numéro après choix « Côte d'Ivoire +225 » | erreur effacée, champ accepté |
| Prénom / nom corrects | coche verte, fond du champ rassurant |
| Formulaire complet → « Continuer vers le paiement » | ouvre `https://checkout.orqex.com/cs_…?country=CM&phone=654172703` |
| Écran 390 px, formulaire vide envoyé | quatre messages sous les champs, récapitulatif en haut, **0 px de débordement** |
| Erreurs JavaScript | 0 |
| `node check-live.js` | 26 contrôles ✓ (GA4 intact, chemins, titres) |

Captures : `captures-v91/commande-1440.png`, `commande-erreurs-1440.png`, `commande-390.png`, `commande-erreurs-390.png`, `en-ligne-commande-1440.png`, `en-ligne-erreurs-1440.png`, `en-ligne-erreurs-390.png`, `en-ligne-passerelle-1440.png`.

## v92 — le formulaire, repris sérieusement

Retour du client, deux reproches précis : **(1)** en changeant l'indicatif, l'exemple de numéro restait celui du Cameroun — et cet exemple était son propre numéro ; **(2)** des adresses mal orthographiées passaient quand même, donc à quoi bon vérifier. Il demande un rendu professionnel, un design épuré.

### 1. La vérification porte sur la FORME de l'adresse, pas sur une intuition

Deux choses différentes, désormais séparées :

| | Ce que c'est | Ce que fait le site |
| --- | --- | --- |
| **Forme invalide** | pas de `@`, deux `@`, espace, double point, domaine sans point, étiquette de domaine avec un caractère interdit, terminaison d'une lettre, partie locale > 64 ou adresse > 254 | **refus**, avec la raison exacte, sous le champ |
| **Forme valide, domaine qui surprend** | `gmial.com`, `hotmial.com`, `yahoo.con`, `gmail.co` | **accepté** ; une ligne discrète propose « Voulais-tu dire … ? » avec un bouton **Corriger** — la personne reste libre |

C'est la règle appliquée par les services sérieux : on refuse le faux, on conseille le douteux. Les règles sont écrites **deux fois**, dans `assets/js/app.js` et dans `api/checkout.js` (mêmes messages), parce que la route peut être appelée sans passer par la page.

### 2. L'exemple de numéro suit le pays — et n'appartient à personne

- Le champ affiche l'exemple du pays **choisi** (le `placeholder` est mis à jour au `change`, pas seulement l'aide) : Cameroun `6 12 34 56 78`, Côte d'Ivoire `07 12 34 56 78`, France `6 12 34 56 78`…
- Tous les exemples sont bâtis sur `12 34 56` : **aucun numéro réel**, et `check-form.js` vérifie qu'aucun exemple ne reprend le numéro du propriétaire (`654172703`).
- L'aide en dessous donne la longueur attendue et l'indicatif : « 9 chiffres, sans le +237. Exemple : 6 12 34 56 78. »

### 3. Design épuré

- **Une seule boîte par champ** : le cadre, le fond et l'anneau au focus sont portés par la boîte ; l'input n'a plus de bordure propre (fin des doubles traits).
- **Coche à droite, dans le champ** dès que la valeur est juste (plus à côté du titre).
- **Barre de progression de 3 px** en haut du formulaire : elle avance à chaque champ correct, sans réclamer quoi que ce soit.
- **Téléphone en un seul bloc** : pays à gauche, filet, numéro à droite ; sur téléphone, l'indicatif passe au-dessus.
- Étiquettes en petites capitales gris doux, messages en rouge brique, encadré « pourquoi » inchangé dans son intention mais resserré.
- Aucun mouvement gratuit : seuls le focus, la coche, la barre et le survol du bouton s'animent.

**Contrôles** : `check-form.js` **48 contrôles** (dont « changement de pays → l'exemple dans le champ change », « aucun exemple ne reprend le numéro du propriétaire », « domaine suspect : aucune erreur bloquante », « la proposition disparaît une fois corrigée ») ; `check-pay.js` **53 contrôles**. `?v=92`.

## v93 — Le tableau de bord (prix, promotions, paniers, visites)

Le site n'est plus une brochure : il enregistre ce qui s'y passe, et le propriétaire
peut changer ses prix sans toucher au code. Tout tient dans `api/*.js` (Node, sans
dépendance) et dans **une** page, `/admin`, protégée par **un mot de passe unique**.

### 1. Ce qui est enregistré, et ce qui ne l'est pas

| Moment | Ce qui part | Où |
|---|---|---|
| Une page s'affiche | la page, la provenance (`google.com`, `direct`…), l'appareil, un identifiant de session tiré au hasard | `POST /api/hit` → compteurs du jour |
| Le formulaire est validé | prénom, nom, email, téléphone, pays, guide — **les mêmes informations que Chariow demande** | `POST /api/checkout` → paniers |
| La passerelle s'ouvre | les mêmes informations + l'identifiant de paiement | `POST /api/checkout` → ventes |
| Le paiement est confirmé | la vente signée par Chariow Pulse | `POST /api/webhook/chariow` → ventes |

Aucune donnée de carte, **aucune adresse IP**, aucun cookie publicitaire : le
compteur maison est un complément à GA4, il ne le remplace pas et ne le retarde pas.

### 2. Les prix et les promotions

- `/admin` → onglet **Boutique & promotions** : pour chaque guide, le prix normal, le prix promo et une bascule.
- « Publier sur le site » écrit la configuration (`PUT /api/admin/catalogue`) ; la vitrine est servie par `/api/config.js`, chargée **avant** le site, donc les prix sont justes au premier rendu (cache 60 s, `stale-while-revalidate`).
- Une promotion valide affiche le **prix réel barré**, le prix promo et la remise en badge (`−40 %`) sur la boutique, les fiches, la page de commande et le panier.
- Une promo plus chère que le prix normal, ou égale, est **refusée** et le produit garde son prix : le site ne peut pas afficher une fausse remise.
- Si la base tombe, la vitrine retombe sur les prix livrés avec le site (`data/config.json`) : jamais de prix vide, jamais de page en erreur.

### 3. Le tableau de bord

`/admin` — cinq onglets, un seul fichier `admin.html`, aucun cadre :

- **Vue d'ensemble** : visites du jour, paniers et ventes sur 14 jours, montant encaissé, taux de conversion, histogramme des 14 jours, derniers paniers et dernières ventes.
- **Boutique & promotions** : l'édition des prix décrite ci-dessus.
- **Paniers** : chaque formulaire validé, avec prénom, nom, email, téléphone, pays et guide — de quoi rappeler poliment les personnes intéressées.
- **Ventes** : nos ventes (passerelle ouverte, payée) **et** celles de Chariow via `/v1/sales`, avec un message clair si la clé n'a pas le droit « sales ».
- **Trafic** : pages vues sur 7 / 14 / 30 / 90 jours, plus les pages, la provenance et les appareils.

### 4. La porte

- Un mot de passe, **`ADMIN_PASSWORD`**, dans les variables d'environnement Vercel. Rien d'autre à installer.
- Session signée en HMAC-SHA256 (`ADMIN_SECRET` facultatif), cookie `HttpOnly`, `SameSite=Lax`, 8 heures.
- Comparaison en temps constant, **5 essais par quart d'heure et par IP**, puis fermeture temporaire.
- Le stockage est **Redis Upstash** (intégration Vercel : `UPSTASH_REDIS_REST_URL`/`_TOKEN`, ou `KV_REST_API_*`, injectées seules). Le bandeau du tableau de bord affiche « stockage connecté » ou « stockage non branché ». Sans base, **publier un prix est refusé** (409) avec le mode d'emploi à l'écran : mieux vaut un refus clair qu'un prix qui s'évapore au redémarrage. Les prix livrés avec le site restent affichés en attendant.

**Contrôles** : `check-admin.js` **44 contrôles** (base Redis simulée, aucun octet vers Internet) — la porte (mot de passe, verrouillage, cookie), la publication d'un prix et d'une promotion, l'effet réel sur `/api/config`, le prix barré à **1440 px et 390 px**, les paniers identiques à Chariow, les visites, les ventes ; `check-dist.js` **26 contrôles** (dont « le tableau de bord est servi sur `/admin` », « les paniers sont fermés sans mot de passe »). `?v=97`.

## v94 — Le tableau de bord refait comme le démo TailAdmin (58 pages, tout fonctionnel)

Objectif : « exactement ce qu'on voit sur demo.tailadmin.com », mais **sur nos
données**, sans Tailwind, sans React, sans une seule dépendance. Le tableau de
bord est passé de 5 onglets à **58 pages rangées en 8 groupes**, avec la même
allure : cartes `rounded-2xl`, bordure fine, ombre douce, libellés en petites
capitales grises, valeurs en gras, mode sombre complet.

### 1. La source est désormais éclatée, et reconstruite

| Fichier | Rôle |
|---|---|
| `tools/admin/01-tete.html` | `<!doctype>`, la feuille de style complète, la coquille, l'ouverture de `<script>` |
| `tools/admin/03-noyau.js` | état, appels `api()`, formatage, dialogues, thème, graphiques SVG à la main |
| `tools/admin/04-vues-dash.js` | vue d'ensemble, ventes, trafic, marketing, clients |
| `tools/admin/05-vues-boutique.js` | guides, prix, commandes, transactions, factures, calendrier, tableaux |
| `tools/admin/06-vues-pages.js` | formulaires, composants, pages d'erreur, profil, intégrations… |
| `tools/admin/07-routeur.js` | le menu (6 groupes, 25 pages), la porte, les actions (`data-faire`) |
| `tools/admin/09-vues-messages.js` | la boîte de réception du formulaire de contact |
| `tools/admin/08-pied.html` | fermeture du document |

`python3 build-admin.py` recolle le tout dans **`admin.html`** (147 Ko) — l'ordre
`01, 03, 04, 05, 06, 09, 07, 08` est impératif : `01` ouvre `<script>`, les suivants
sont du JavaScript nu, `08` le ferme. `verify.sh` reconstruit et vérifie ce
fichier à chaque passage (porte 9) : un morceau oublié ne peut pas partir en
ligne.

### 2. Ce qui a été corrigé, et qui ne se voyait pas

- **Le routeur était inerte après la connexion** : `hashchange` n'était écouté
  qu'à la fin de `demarrer()`, donc après l'ouverture de la porte aucun lien du
  menu ne répondait — seul un rechargement changeait de page. Corrigé, et
  vérifié par un contrôle qui clique « Clients » puis « Prix » **sans
  rechargement**.
- **La vue Clients restait sur un écran de chargement éternel** : elle appelait
  `barreOutilsTableau()`, une fonction qui n'existe pas. Supprimé, et tout rendu
  est maintenant enveloppé dans un `try/catch` qui affiche un écran d'erreur avec
  « Réessayer » plutôt qu'un spinner sans fin.
- **« FCFA » se coupait en deux lignes** dans la métrique « Encaissé ».
- **Les dialogues ne se fermaient pas avec Échap** (facture comprise) : ajouté.
- **Le cadre noir du focus** restait dessiné autour du contenu (`.zone` porte un
  `tabindex="-1"` pour l'accessibilité) : neutralisé visuellement.
- **Calendrier** : les cases débordaient sur la légende et « 2 ventes » ne tenait
  pas dans une case.
- **Factures** : le numéro était illisible (`KS-202612-AP_002`) et la référence
  vide alors que la vente en avait une.
- **Deux rendus pouvaient se croiser** : un rendu lent (chargement des données)
  repeignait par-dessus la page qu'on venait d'ouvrir — ouvrir `#/404` juste après
  la connexion affichait la vue d'ensemble. Un compteur de rendu fait que seul le
  dernier demandé peint.

### 3. Deux corrections côté Chariow (`api/webhook/chariow.js`)

- Le **téléphone** du client (`customer.phone.number`) n'était jamais enregistré :
  il manquait sur les factures et dans la fiche client. Il est désormais lu.
- La vente était datée de l'**arrivée du webhook**, pas du paiement : une vente
  rejouée le lendemain se retrouvait au mauvais jour. Elle suit maintenant
  `paid_at` quand Chariow le fournit (une date future ou illisible est ignorée).

### 4. Contrôles

`check-dashboard.js` — **124 contrôles**, qui exercent réellement l'interface
avec un faux Redis local et une vente signée en HMAC : la porte (mot de passe
faux puis vrai), la navigation dans les 58 pages sans rechargement, la recherche
globale, le thème sombre persisté (`kh_theme`), le tri et le filtre du tableau, la
publication d'un prix (prix réel barré à 9 990), l'objectif du mois, l'export CSV
(BOM `ef bb bf` et colonnes françaises), les onglets, le dialogue, le carrousel,
les notifications, le calendrier, le menu à 390 px (hors écran → burger →
refermeture) et la déconnexion.

`captures-v94.js` — **20 captures** (`captures-v94/`) : 14 pages en 1440 px, le
mode sombre, la porte, une facture ouverte et 4 vues à 390 px. Les données de
démonstration couvrent **trente jours de visites**, **huit mois de paniers** et
cinq ventes payées, pour que les courbes, le calendrier et les totaux soient
crédibles.

`bash verify.sh` → **15 portes**, toutes vertes, **Livrable OK**.

## v95 — le formulaire de contact entre dans le tableau de bord

### 1. Ce qui n'allait pas

Le formulaire de la page Contact ouvrait la messagerie du visiteur
(`mailto:kheopset@gmail.com`). Rien n'était enregistré : un visiteur sans
logiciel de messagerie — le cas le plus fréquent sur téléphone — n'avait aucun
moyen d'écrire, et aucun message ne laissait de trace. Le tableau de bord et le
site ne se parlaient donc pas sur ce point.

### 2. Ce qui a été construit

| Morceau | Rôle |
| --- | --- |
| `api/contact.js` | `POST /api/contact` : validation (nom ≥ 2, email, message ≥ 10), champ piège contre les robots, 5 messages par heure et par IP, enregistrement **toujours**, alerte e-mail si une clé est posée |
| `api/_mail.js` | un seul fournisseur, **Resend** (`RESEND_API_KEY`, `CONTACT_EMAIL`) ; jamais d'exception : `{envoye:false, raison}` |
| `api/_store.js` | `kh:message:<id>` (une clé par message, six mois de vie) + la liste `kh:messages` des identifiants + `kh:reglages` |
| `tools/admin/09-vues-messages.js` | la boîte de réception : liste, lecture, marquage lu/non lu, réponse, suppression ; **Ajouter un contact** |
| `api/admin.js` | `GET /api/admin/messages`, `POST {action: lire|repondre|supprimer}`, `GET|POST /api/admin/reglages`, `POST /api/admin/contacts` |

Chaque message modifie **une seule clé** : marquer lu ou répondre ne réécrit
jamais la liste entière. C'est ce qui empêche un message arrivé pendant la
lecture d'un autre d'être écrasé (le bug a été trouvé par
`check-dashboard.js`, pas à l'œil).

### 3. Répondre depuis le tableau de bord, avec ou sans e-mail

- **Clé Resend posée** : la réponse part par e-mail, signée par
  `Réglages → vos réponses` (nom, adresse de réponse, signature), et l'accusé de
  réception au visiteur est facultatif.
- **Pas de clé** : la réponse est quand même enregistrée dans la conversation,
  et le bouton ouvre la messagerie du propriétaire avec le texte déjà écrit.
  Aucune réponse n'est jamais perdue, et le tableau de bord le dit franchement
  (« alerte e-mail : non branchée ») au lieu de faire semblant.

Pour brancher l'alerte : `RESEND_API_KEY` (+ `CONTACT_EMAIL`, facultative —
`kheopset@gmail.com` par défaut) dans Vercel → *Settings → Environment
Variables*, puis redéploiement. Gratuit jusqu'à 100 e-mails par jour.

### 4. Les pages qui ne servaient à rien ont été retirées

Le menu passe de **58 entrées à 25**, en **6 groupes** : Tableau de bord,
Clients, Boutique, Analyse, Tableaux, Outils. Sont partis : les démonstrations
de composants (alertes, avatars, boutons… — elles n'affichaient que des
exemples), les pages d'erreur 404/500/503, « Bientôt », « Maintenance »,
« Succès », « Vide », « États vides », les gabarits de formulaire, et les écrans
Connexion / Mot de passe / Double authentification (le tableau de bord n'a
qu'une porte, un mot de passe). Les vues correspondantes ont été **supprimées du
code**, pas seulement cachées : plus de fonction morte. `Paramètres` devient
`Réglages` et gagne les réponses types ; la page `Aide` reste, elle explique les
clés.

### 5. La chaîne e-mail, de bout en bout

Une fois `RESEND_API_KEY` posée, chaque message déclenche **une alerte qui
contient tout** : nom, adresse, sujet, date, texte entier, l'adresse du tableau
de bord, et surtout un en-tête `Reply-To` sur **l'adresse du visiteur** — dans
Gmail, un clic sur « Répondre » écrit donc directement à la personne, sans rien
copier. Deux chemins de réponse, donc : sa boîte mail (rapide) ou le tableau de
bord (la conversation reste notée).

Resend sans domaine vérifié n'accepte d'écrire qu'à l'adresse du compte : les
alertes vers soi fonctionnent tout de suite, mais **écrire aux visiteurs**
(réponse directe ou accusé de réception) demande un domaine vérifié et un
`MAIL_FROM` sur ce domaine. Jusque-là, le bouton prépare le message dans la
messagerie du propriétaire — rien ne se perd, et le tableau de bord le dit au
lieu de laisser croire que c'est parti. Un refus de Resend est traduit en
français (clé refusée, adresse de test seulement, domaine non vérifié, débit),
et le message reste dans la boîte.

Constaté en production : le compte Resend est `raceinferieure@gmail.com`, et
sans domaine vérifié Resend n'écrit qu'à cette adresse. `CONTACT_EMAIL` est donc
réglée sur celle-ci ; `CONTACT_EMAIL` accepte plusieurs adresses séparées par une
virgule, pour plus tard.

`Réglages → Envoyer un e-mail de test` fait le tour de la chaîne en un clic :
il envoie un vrai e-mail et affiche le résultat exact, ou la raison du refus et
ce qu'il faut corriger.

### 6. Contrôles

`check-mail.js` — **47 contrôles** avec une fausse API Resend et une fausse API
Brevo (aucun e-mail ne sort) : l'alerte part au bon destinataire avec `Reply-To` sur le visiteur et le
texte complet, la réponse du tableau de bord part au visiteur avec `Re : …` et
passe le message à « répondu », l'accusé n'est envoyé que s'il est activé, un
refus de Resend laisse le message en boîte avec une explication en français et
la réponse en « à envoyer », une clé refusée renvoie vers `RESEND_API_KEY`.

`check-dashboard.js` — **149 contrôles**, dont le parcours complet du message :
le vrai formulaire du site est rempli dans un navigateur, le visiteur voit
« Message reçu », le message apparaît **non lu** dans la boîte et dans le
compteur du menu, l'ouvrir le marque lu (vérifié côté serveur), une réponse vide
est refusée avec un message clair, une réponse pleine est conservée, marquer
non lu / lu fonctionne, la suppression demande confirmation et efface la clé,
les réglages enregistrés laissent une trace dans le journal, un contact ajouté à
la main rejoint `Clients` et l'export CSV, et une adresse inconnue affiche
« Page introuvable » au lieu d'une page blanche.

`bash verify.sh` → **Livrable OK**, `?v=97`.

## v96 — la réponse atteint le visiteur, les animations, et les trois écrans

### 1. Le bug : « non envoyé (copié dans votre messagerie) »

Le tableau de bord répondait bien, mais le visiteur ne recevait rien. La cause
n'était pas dans le bouton : **Resend, sans domaine vérifié, n'écrit qu'à
l'adresse du compte Resend** — le refus est un `403` que le code prenait pour
une clé invalide. Trois changements :

1. `api/_mail.js` accepte **deux fournisseurs** : Brevo dès que `BREVO_API_KEY`
   est posée (`POST /v3/smtp/email`, en-tête `api-key`), sinon Resend
   (`MAIL_PROVIDER` force l'un ou l'autre, `BREVO_API_URL` / `MAIL_API_URL`
   restent surchargeables pour les tests).
2. `peutEcrireAuxVisiteurs()` dit la vérité au tableau de bord : avec Brevo et
   une adresse d'expéditeur validée, **oui** ; avec Resend seul, **non**. Le
   bandeau des Réglages et la page Messages expliquent alors quoi faire, en
   français, avec le chemin exact (Brevo → *Senders & Domains* → clé API →
   `BREVO_API_KEY` → redéploiement).
3. `explique()` traduit chaque refus dans l'ordre où il doit l'être — « testing
   emails » avant le code HTTP, puisque Resend répond `403` dans les deux cas.

`tools/fake-brevo.js` rejoue l'API Brevo hors ligne : `check-mail.js` vérifie que
**le visiteur reçoit la réponse** — `to` = son adresse, objet `Re : …`, texte
transmis, statut `répondu`, accusé de réception, refus « Sender not valid »
traduit, et repli `mailto:` quand rien n'est branché (**47 contrôles**).

### 2. Les animations du démo TailAdmin

Tout est en CSS, rien n'est chargé de l'extérieur, et chaque rendu les rejoue :

- les cartes et les chiffres **entrent en fondu montant**, décalées de 50 ms ;
- les grands chiffres **se comptent** de 0 à leur valeur (520 ms, JS) ;
- les courbes **se tracent** du premier au dernier point (`getTotalLength()` →
  `stroke-dashoffset`), l'aire apparaît ensuite, les points « pocent » ;
- les barres **poussent du sol**, l'une après l'autre (40 ms d'écart) ;
- les jauges **se remplissent**, les anneaux apparaissent en zoom ;
- les lignes de tableau **arrivent en cascade**, le survol les éclaire ;
- le menu latéral glisse sous le doigt, les boutons s'enfoncent au clic, les
  tiroirs, fenêtres et notifications ont leur entrée ;
- un réglage **« Animations »** dans *Réglages → Apparence* les coupe pour de
  bon (mémorisé, `data-anim="non"`), et `prefers-reduced-motion` est respecté.

### 3. Le responsive, sur les trois écrans

| Largeur | Ce qui change |
|---|---|
| ≥ 1281 px | barre latérale 248 px, quatre cartes par ligne |
| 1025–1280 px | barre latérale 218 px |
| 641–1024 px | deux cartes par ligne, tableaux **denses** (les six colonnes tiennent), en-têtes repliés |
| ≤ 760 px | marges resserrées, boutons pleine largeur, recherche et menus adaptés |
| ≤ 640 px | **chaque ligne de tableau devient une fiche étiquetée** (`data-col`), listes lisibles au pouce |
| ≤ 420 px | titres et chiffres réduits, actions empilées |

Corrigé au passage : cartes de graphique qui s'étiraient à la hauteur de leur
voisine, grands chiffres qui ne s'alignaient plus d'une carte à l'autre, badge
de tendance qui passait à la ligne, étiquettes d'axe qui débordaient.

### 4. Contrôles

| Porte | Résultat |
|---|---|
| `check-mail.js` | **47** ✓ (dont « LE VISITEUR REÇOIT LA RÉPONSE ») |
| `check-dashboard.js` | **142** ✓ (animations, bascule, tablette 834 px, fiches à 390 px) |
| `audit-resp.js` | 6 largeurs × 10 pages : **aucun débordement** |
| `bash verify.sh` | **Livrable OK** — quinze portes |
| `captures-v96.js` | 22 images : 1440 px, 834 px, 390 px |

## v97 — la refonte visuelle, et les valeurs qui débordaient

Vous avez photographié une fiche de la page Ventes : les montants sortaient du
cadre, les téléphones touchaient le bord, et le statut s'affichait
`abandoned` en vert. Trois causes, trois corrections.

### 1. Ce qui débordait, et pourquoi

| Ce qu'on voyait | La cause | La correction |
|---|---|---|
| `237654172703` collé au bord, coupé | la valeur et son étiquette se partageaient une ligne, sans `min-width:0` : le texte ne pouvait pas se replier | chaque champ est une **étiquette au-dessus de sa valeur** ; plus rien ne peut sortir du cadre (`overflow-wrap:anywhere`) |
| `abandoned`, `paid` en vert | la colonne affichait le statut brut de la boutique, avec la couleur « succès » | `etatDeVente()` traduit : **Abandonnée** (orange), **En attente**, **Payée** (vert), **Remboursée** (bleu), **Échouée** (rouge) |
| `0 XAF` | un panier abandonné n'a pas de montant | « **panier vide** », ou « **gratuit** » s'il est payé — jamais un faux zéro |
| `237654172703` d'un seul tenant | le téléphone brut de Chariow | `telephoneDit()` : **+237 654 17 27 03**, **07 12 34 56 78**, **77 123 45 67** |
| trois fois la même ligne | trois tentatives du même visiteur | `regroupeVentes()` : une ligne, la dernière date, et « **· 3 fois** » |
| les textes touchaient les bords | la carte du tableau n'avait aucun rembourrage en mode fiche | rembourrage de 16 px, cartes de 14 px de rayon, 12 px entre les lignes |

### 2. La refonte visuelle

Une couche à part (`tools/admin/01b-refonte.css`), qui ne renomme aucune classe
du noyau : elle redessine.

- **Réglages** : échelle d'espacement, rayons (18/12/10), ombres douces en deux
  niveaux, gris neutres, anneau de focus doré, chiffres en `tabular-nums`.
- **Coquille** : menu 268 px, lien actif avec barre dorée et fond ambré,
  en-tête opaque de 68 px, recherche qui respire (icône, raccourci `/`).
- **Briques** : cartes 22 px de rembourrage, titres 15,5 px, grands chiffres
  29 px, boutons 40 px, badges 8 px de rayon.
- **Tableaux** : en-têtes transparents en petites capitales grises, lignes de
  54 px, survol ambré, montants insécables, titres longs coupés proprement
  avec le texte complet au survol.
- **Graphiques** : courbe **lissée** (Bézier, bornée au cadre pour ne plus
  plonger sous zéro), aire en dégradé, grille pointillée, barres arrondies et
  dégradées, jauges animées.
- **Téléphone et petite tablette (≤ 800 px)** : chaque ligne de tableau devient
  une **fiche** à deux colonnes de champs courts ; les textes longs prennent
  toute la largeur. Les graphiques à douze mois gardent leurs étiquettes une
  ligne sur deux, alignées sous leur barre.

### 3. Contrôles

`check-dashboard.js` passe de 142 à **149 contrôles**. Les sept nouveaux
verrouillent exactement la capture que vous avez envoyée, avec une **fausse
boutique Chariow** (`tools/fake-chariow.js`) qui renvoie les données les plus
ingrates : titres de 80 caractères, téléphones non formatés, statuts anglais,
montants à zéro, trois fois la même tentative.

| Contrôle | Résultat |
|---|---|
| le tableau Chariow est là | ✓ |
| **aucune valeur ne sort de son cadre**, même avec un titre très long | ✓ |
| les statuts sont dits en français | ✓ |
| les téléphones sont lisibles | ✓ |
| un montant à zéro est expliqué, jamais « 0 XAF » | ✓ |
| trois tentatives du même visiteur sont regroupées | ✓ |
| aucune erreur JavaScript sur la page Ventes | ✓ |

`audit-resp.js` repasse 6 largeurs × 10 pages : **aucun débordement**.
`bash verify.sh` → **Livrable OK**, quinze portes, `?v=97`.

## v97.1 — la passe de lisibilité (skills `dashboard-design` et `frontend-design`)

Sept skills ont été installés (voir `SKILLS.md`). Quatre visent React/Tailwind et
ne s'appliquent pas ici ; deux sont directement utiles et leurs règles
mesurables sont maintenant tenues.

| Ce qui a changé | Avant | Après |
|---|---|---|
| contraste des textes secondaires, thème clair | **2,58:1** (sous le seuil) | **4,97:1** |
| contraste, thème sombre | 3,82:1 | **5,03:1** |
| un grand montant sur une carte | `1 234 567 FCFA` | **1,2 M FCFA**, valeur exacte au survol, jamais arrondie au-dessus |
| une série de visites toute à zéro | une courbe plate, fausse | **rien** : il n'y a rien à dire |
| l'objectif à 0 % | un point au sommet de l'anneau | **un anneau vide** |
| l'attente d'une page | une roue seule | **trois cartes et un grand cadre**, à la forme de ce qui arrive |
| la tuile « Encaissé » | la valeur poussait la mini-courbe hors de la carte | la valeur et la courbe **se partagent la largeur** |

`check-dashboard.js` passe de 149 à **156 contrôles** : montant compact + valeur
exacte, petit montant exact, contraste ≥ 4,5:1 dans les deux thèmes, attente en
forme de page, montants alignés à droite, chiffres à chasse fixe, pas de fausse
courbe plate. `bash verify.sh` → **Livrable OK**.

## v98 — la refonte générale, sur le modèle TailAdmin (`?v=98`)

La vue d'ensemble n'est plus un habillage : elle reprend l'esprit du démo
TailAdmin — animations d'entrée, courbes en aire, jauge demi-anneau, carte du
monde, table des commandes en fiches sur téléphone — avec **les données réelles
de la boutique**, pas des chiffres de vitrine.

| Ce qui apparaît | D'où vient le chiffre |
|---|---|
| deux tuiles (Clients, Commandes) | clients uniques du carnet, ventes Chariow et paniers |
| les deux variations en pilule | comparaison avec la semaine précédente |
| « Ventes sur 12 mois », barres pilule | paniers et ventes, mois par mois |
| « Objectif du mois », demi-anneau | `ETAT.config.objectif`, encaissé, aujourd'hui |
| « Statistiques », aire double Visites / Paniers | compteur maison, 7 / 14 / 30 jours, infobulle au survol |
| « Clients par pays », carte du monde | `pays` du formulaire et `pays` des visites (`x-vercel-ip-country`) |
| « Commandes récentes » | les cinq dernières ventes, vignette du guide comprise |

Ajouts techniques : `api/hit.js` lit le pays de la requête (en-tête Vercel ou
Cloudflare, validé `^[A-Z]{2}$`), `api/_store.js` l'incrémente dans
`kh:pays:<jour>` et `lireStats` agrège `stats.pays`.

Sur téléphone (390 px), l'en-tête d'une carte passe le titre en pleine largeur
et les outils dessous, et le tableau des commandes se replie en fiches
(vignette + guide, puis date et montant) : plus rien ne sort du cadre.

`check-dashboard.js` passe à **163 contrôles** · `audit-resp.js` **86 captures,
aucun débordement** · `bash verify.sh` → **Livrable OK**, `?v=98`.

## v99 — le socle 2026 : référencement, sécurité, polices servies par le site

`AUDIT-2026.md` dit tout en détail. Résumé des faits :

| Ce qui manquait | Ce qui est en place maintenant |
|---|---|
| aucun `robots.txt`, aucun `sitemap.xml` | les deux, servis ; dix adresses absolues, datées |
| aucun `canonical`, `og:image` relative | adresse canonique **par page**, aperçu social **1200 × 630 en adresse absolue** |
| une seule description pour neuf pages | **neuf titres et neuf descriptions distincts**, données structurées par page (`Product`, `FAQPage`, `BreadcrumbList`) |
| aucun en-tête de sécurité | CSP stricte (**aucun script en ligne**, `script-src 'self'`), HSTS deux ans, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP |
| deux appels à Google Fonts bloquants | **polices servies par le site** (`assets/web/fonts`, `woff2`, `swap`, préchargées) |
| GA4 sans cadre publicitaire | **Consent Mode v2** : signaux publicitaires refusés par défaut, mesure d'audience inchangée |
| aucune vérification de tout ça | `check-seo.js` **129 contrôles**, `check-secu.js` **60 contrôles**, ajoutés comme portes 16 et 17 de `verify.sh` |

`bash verify.sh` → **Livrable OK**, dix-sept portes. `?v=98` (les fichiers
`app.js`, `ga.js`, `covers.js` portent la même version).

## v100 — les pages pré-rendues, les adresses propres, la santé du service

Le contenu du site était fabriqué par JavaScript : Googlebot sait l'exécuter,
les robots des modèles de langage (GPTBot, ClaudeBot, PerplexityBot…) **non**.
Ils recevaient une page presque vide. C'est corrigé.

| Ce qui change | Détail |
|---|---|
| **Pré-rendu** | `build-prerendu.js` écrit le HTML complet des dix pages dans `prerendu/` (accueil, boutique, trois fiches, aide, communauté, à propos, contact, légal). Sans JavaScript, l'accueil affiche **17 000 signes** de texte au lieu de zéro |
| **Adresses propres** | `/boutique`, `/livre/capital`, `/aide`… remplacent `?page=…` ; les anciennes adresses **continuent de fonctionner** et pointent vers la nouvelle canonique |
| **`llms.txt`** | la carte du site pour les agents : guides, prix, contact, pages |
| **Bandeau de mesure** | consentement mémorisé ; un refus supprime **toute** requête vers Google (vérifié), un accord réactive la mesure |
| **état du service** | le champ `etat` de `/api/config` dit base, Chariow, e-mail, webhook — sans aucun secret : une sonde d’uptime peut l’appeler toutes les 5 minutes |
| **Sauvegarde** | `GET /api/admin/export?type=sauvegarde` : tout Redis dans un JSON daté |
| **Frein anti-spam** | au-delà de 80 visites par session et par heure, le compteur s'arrête |

Portes de contrôle : **16** pré-rendu, **17** référencement (**184 contrôles**),
**18** sécurité (**72 contrôles**). `bash verify.sh` → **Livrable OK**.

## v101 — la copie, première étape : l'accueil

Le texte partait dans tous les sens : sept promesses différentes sur la même
page, le mot « Bâtisseur » répété deux cents fois sans être défini, et un
vocabulaire d'état-major (« tranchage », « arsenal ») devant un visiteur qui
n'a jamais ouvert un manuel de stratégie.

L'accueil raconte maintenant **une seule histoire** : *ce n'est pas ta
motivation qui manque, c'est ta méthode.* Sept sections, dans l'ordre : la
promesse, la scène (le salaire du 24, l'appel du 25), le retournement et la
définition du Bâtisseur, les neuf règles, la méthode en trois temps
(**Voir. Choisir. Poser.**), les trois guides, le premier pas.

| Mesure | Avant | Après |
|---|---|---|
| Mots par phrase (moyenne) | 17,1 | **9,1** |
| Phrase la plus longue | 42 mots | **22** |
| Lisibilité Kandel–Moles | 79 | **90** |
| Mots de doctrine interdits | 2 | **0** |
| « Bâtisseur » défini | non | **oui, dès la deuxième section** |

Nouveau : `voix-kheops.md` (la charte) et `check-copie.js`, le contrôle qui
mesure ces règles sur le texte réellement servi. Les neuf démonstrations
d'écran de l'accueil sont restées telles quelles, comme demandé.
