# La voix Kheops Set

*Document de travail. Il fait autorité sur les textes du site : en cas de doute,
c'est lui qu'on relit, pas le blueprint — le blueprint donne le fond, ce document
donne les mots.*

---

## 1. À qui on parle

**Samuel, 31 ans, Douala.** Il travaille, il essaie, il n'avance pas assez vite.
Son salaire tombe le 24 et part le 26. Sa famille appelle, il ne sait pas dire
non. Il voit des gens de son quartier réussir par des chemins qu'il refuse, et
il commence à douter d'avoir raison. On le trouve « devenu arrogant » depuis
qu'il pose des limites.

Il n'a pas besoin qu'on l'aime. Il a besoin qu'on lui parle **vrai**, court, et
qu'on lui donne une chose à faire **ce soir**.

Ce que Samuel déteste et qui le fait partir : le discours de motivation, les
promesses de richesse, les mots qu'il doit chercher dans un dictionnaire, et
qu'on le prenne pour un enfant.

## 2. Ce qu'on vend

Pas un PDF. **Le premier chantier d'une vie construite.**

La transformation, en une phrase :
> « Tu passes de celui qui promet à celui qui pose une brique par jour. »

## 3. Les cinq règles d'écriture

1. **Une idée par phrase.** Moyenne ≤ 14 mots. Jamais plus de 22.
2. **Un mot compliqué = un mot de trop.** Si un mot a plus de quatre syllabes,
   on le remplace ou on l'explique à sa première apparition.
3. **Du concret avant l'abstrait.** Pas « sois discipliné » : « pose le téléphone
   à 22 h ». Pas « gère ton argent » : « 5 000 FCFA partent avant le 25 ».
4. **Franc, jamais humiliant.** On nomme le fait. On ne se moque pas. On ne
   console pas non plus : consoler, c'est valider l'excuse.
5. **Le Bâtisseur s'explique une fois, en clair** :
   « Le Bâtisseur ne jure pas qu'il va changer. Il pose une brique aujourd'hui,
   et il la compte. »

## 4. Le lexique

### On dit
brique · fondation · chantier · règle · preuve · date · décision · compteur ·
ciseau · marteau · mesure · salaire · dette · famille · limites · heure ·
carnet · série · trois · ce soir

### On ne dit jamais
| Interdit | Pourquoi | À la place |
|---|---|---|
| motivation, motivant, « tu peux le faire » | le blueprint les tient pour une escroquerie | méthode, décision, règle |
| haters | mot d'adolescent | ceux qui n'ont rien construit |
| vibes, énergies, univers, « loi de l'attraction » | flou poétique | heures, chiffres, faits |
| mindset, hustle, grind, growth, scalable | jargon d'importation | façon de penser, travail, croissance |
| tranchage, arsenal, dissonance, ostracisation, ingénierie, paradigme, synergie | langage d'état-major | mots de tous les jours |
| brutal, radical, tribunal, couperet, autopsie | la dureté devient une pose | franc, net, clair |
| « développez votre potentiel », « révélez-vous » | discours de compte Instagram | ce que tu fais, ce que tu obtiens |

### Les trois mots-signatures (à utiliser, mais pas à chaque phrase)
**brique** · **ce soir** · **le compte** (ce qui se mesure)

## 5. Les tournures qui marchent

- **Le constat, puis le retournement** : « Tu n'as pas un problème de courage.
  Tu as un problème de méthode. »
- **Le chiffre concret** : « Deux heures par jour, c'est 730 heures par an. »
- **La scène** : « Le 25, le téléphone sonne, et la même voix demande la même
  chose. »
- **L'injonction courte** : « Écris l'heure. Fais-le ce soir. »
- **Le refus de l'excuse, sans mépris** : « Ce n'est pas faux. Ce n'est pas un
  fait non plus. »

## 6. Les tournures à bannir

- La question rhétorique en série (« Et si je te disais que… ? »).
- L'énumération à trois adjectifs (« simple, clair, puissant »).
- Le futur prometteur (« dans 30 jours tu seras… ») : on promet une **règle**,
  pas un résultat daté qu'on ne peut pas tenir.
- Le « nous » d'entreprise (« notre équipe », « nos experts ») : il n'y a pas
  d'équipe visible, il y a une voix.

## 7. Le contrôle

`node check-copie.js` mesure ces règles sur le texte réellement servi :

| Contrôle | Seuil |
|---|---|
| Mots interdits | 0 |
| Phrase la plus longue | ≤ 22 mots |
| Moyenne | ≤ 14 mots par phrase |
| Lisibilité Kandel–Moles | ≥ 60 |
| Titre principal par page | exactement 1 |
| « Bâtisseur » défini | avant sa première répétition, sur l'accueil |

**Étalon du 18/12, avant réécriture** : 15,1 mots par phrase · phrase la plus
longue 183 mots · 5 mots interdits présents (`motivation`, `tranchage`,
`arsenal`, `radicale`, `levier`) · 29 échecs sur 25 contrôles.

Objectif après réécriture : **0 échec**.
