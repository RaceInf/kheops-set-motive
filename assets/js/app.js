const priceRows={capital:['49 pages, format PDF','Paiement unique, sans abonnement'],code:['Sept principes, format PDF','Paiement unique, sans abonnement'],protocole:['Format PDF, à lire sur téléphone','Aucune carte demandée']};
const faq=[
{q:'À qui s’adressent ces guides ?',a:'À ceux qui bossent et qui, le 25 du mois, se demandent déjà où est passé l’argent. À ceux qui envoient chez eux chaque mois et qui n’ont jamais osé dire non. À ceux qui ont des idées et qui les regardent passer. Que tu sois à Douala, Abidjan, Dakar, Kinshasa ou derrière un écran en Europe, tu reconnaîtras les scènes.'},
{q:'Et si je gagne à peine de quoi vivre ?',a:'C’est justement là que tout commence. Le chapitre 5 du Capital du Bâtisseur s’appelle Le mythe du petit salaire, et il dit une chose simple : tant que tu attends d’avoir « assez », tu attendras toute ta vie. Le premier geste ne coûte pas un million, il coûte 5 % de ce que tu gagnes. Cinq mille francs sur cent mille, prélevés le jour où l’argent tombe, avant tout le reste.',cta:'capital'},
{q:'Je suis une femme, ça me parle aussi ?',a:'Oui. Les histoires racontées sont celles d’hommes, parce que c’était le public du départ. Mais la tante qui appelle le cinq du mois, le cousin qui te vide, le salaire qui n’arrive jamais à la fin — ça ne choisit pas ton sexe. Prends la mécanique, laisse le décor.'},
{q:'Par lequel je commence ?',a:'Si tu es épuisé et que ton téléphone te mange, prends Le Protocole d’Isolation : six pages, gratuit, tu peux commencer ce soir. Si tu sais ce que tu dois faire mais que tu ne le fais pas, prends Le Code du Bâtisseur. Si le problème, c’est l’argent et ceux qui te le réclament, prends Le Capital du Bâtisseur.'},
{q:'C’est de la théorie ou il y a des exercices ?',a:'Chaque chapitre finit par une tâche, jamais par un résumé. Dans Le Capital du Bâtisseur, ça va de la règle des 72 heures avant un achat qui sert à être vu, à la boule de neige pour les dettes. Dans Le Code du Bâtisseur, chaque principe se termine par son application. Si tu refermes le livre sans avoir rien fait, ce n’est pas le livre qui a échoué.'},
{q:'En combien de temps je vois quelque chose ?',a:'Trente jours suffisent pour voir le premier changement : une dette qui commence à baisser, un compte qui ne se vide plus le 28. Le reste demande des mois, pas des semaines. Personne ici ne te donnera de date. Ceux qui en donnent te vendent du rêve, pas une méthode.'},
{q:'Comment refuser de l’argent à ma famille sans la perdre ?',a:'Tu ne refuses pas l’amour, tu refuses le robinet ouvert. Le chapitre 2 du Capital du Bâtisseur propose de fixer un budget mensuel pour l’aide, 5 % de tes revenus par exemple, et de ne plus en sortir. Quand le budget est à zéro, la phrase est toujours la même : « Mon budget d’aide est fini pour ce mois. » Sans explication. Parce que justifier, c’est déjà négocier. Ceux qui t’aiment comprennent. Les autres comptaient sur ton compte, pas sur toi.',cta:'capital'},
{q:'Comment savoir si c’est une urgence ou une habitude ?',a:'Un accident, une maladie, un toit qui menace de tomber : urgence. Un frère sans travail depuis deux ans, un oncle qui n’a pas payé son loyer : habitude. Le chapitre 2 du Capital du Bâtisseur met les deux dans la même balance et te demande de choisir une fois pour toutes. Si tu finances encore l’incompétence des autres, tu la financeras toute ta vie.',cta:'capital'},
{q:'Ma famille dit que j’ai changé, que je suis égoïste.',a:'Tu as changé, oui : tu as arrêté d’être un distributeur. Attends-toi à deux ou trois mois difficiles, avec les appels, les reproches, et l’histoire de l’oncle qu’on raconte dans ton dos. Ça ne se règle pas avec un discours, ça se règle avec une structure qui ne bouge plus. Et un jour, plus personne ne te demande.'},
{q:'Comment sortir de la dette avec ce que je gagne ?',a:'D’abord tu arrêtes de creuser : plus un franc de crédit pour acheter quelque chose qui se consomme. Ensuite, une seule dette à la fois, la plus petite, pour gagner vite une victoire qui te remet debout. Le chapitre 3 du Capital du Bâtisseur appelle ça la boule de neige, et ajoute la partie que personne n’aime entendre : parfois il faut revendre ce qui t’étouffe, même à perte.',cta:'capital'},
{q:'Est-ce que je dois vendre ma voiture ?',a:'Pose une seule question, celle du chapitre 4 du Capital du Bâtisseur : est-ce qu’elle te fait gagner de l’argent, ou est-ce qu’elle en sort ? Si c’est la deuxième, tu ne possèdes pas une voiture, c’est elle qui te possède. Et si tu hésites encore, la règle des 72 heures du chapitre 1 du même livre est faite pour ça : trois jours d’attente avant tout achat qui sert à être vu.'},
{q:'Je gagne mieux qu’avant et je n’ai toujours rien.',a:'C’est la loi de Parkinson, et le chapitre 5 du Capital du Bâtisseur la décrit sans ménagement : dès que ton salaire monte, ton train de vie monte avec lui, et tu te retrouves au même point, un cran plus haut. Ce ne sont pas les grosses dépenses qui tuent, ce sont les petites qui reviennent tous les jours. Fais le compte sur un an, tu vas avoir mal.',cta:'capital'},
{q:'Comment mettre de côté s’il ne reste jamais rien ?',a:'Tu ne mets pas de côté ce qui reste, tu mets de côté d’abord. Le chapitre 5 du Capital du Bâtisseur insiste sur un détail que tout le monde rate : la date. Le virement part le jour où l’argent tombe, pas le lendemain, pas le 15. Et l’argent va sur un compte sans carte, un compte qu’on ne peut pas vider un soir de faiblesse. C’est celui-là qui grandit.'},
{q:'Comment trouver une idée pour gagner plus ?',a:'Arrête de chercher l’idée. Regarde ce que les gens autour de toi détestent faire et paieraient pour ne plus le faire. Le chapitre 6 du Capital du Bâtisseur montre aussi comment additionner deux compétences banales pour devenir quelqu’un qu’on ne remplace pas : un graphiste moyen, il y en a un million ; un graphiste qui sait vendre, il y en a dix.',cta:'capital'},
{q:'Combien d’heures il faut, quand je travaille déjà toute la journée ?',a:'Deux heures. Le chapitre 6 du Capital du Bâtisseur part d’un calcul simple : entre le sommeil, le travail et les transports, il te reste souvent vingt à quarante heures par semaine. Le problème n’est pas d’en trouver d’autres, c’est de savoir où sont passées celles-là. Deux heures le soir, téléphone en mode avion, porte fermée.'},
{q:'Mon diplôme ne me donne pas de travail.',a:'Le chapitre 7 du Capital du Bâtisseur est écrit pour ce moment-là. Il pose une question qui fait mal : combien de temps faudrait-il à ton patron pour apprendre ton travail à quelqu’un trouvé dans la rue ? Si la réponse est trois mois, tu n’es pas payé pour ta valeur, tu es payé pour ta disponibilité. Ce n’est pas une condamnation, c’est une information, et elle se travaille.',cta:'capital'},
{q:'Mes amis se moquent quand je parle de mes projets.',a:'Alors ils n’en sauront plus rien. Le chapitre 8 du Capital du Bâtisseur range les gens en trois catégories : ceux qui te poussent, ceux qui ne changent rien, et ceux qui te tirent en arrière en souriant. Aux derniers, on n’explique pas, on s’éloigne doucement. Le livre appelle ça la démission silencieuse : tu doubles le temps de réponse, et tu ne racontes plus rien.',cta:'capital'},
{q:'Pourquoi il faudrait cacher ce que je construis ?',a:'Parce que le dire te soulage avant de le faire. Ton cerveau encaisse la récompense, et le travail devient moins urgent. Et parce que chaque personne au courant peut te décourager pendant que tu es encore fragile. Travaille dans le noir, laisse les résultats allumer la lumière.'},
{q:'Comment arrêter de scroller ?',a:'En traitant ton attention comme de l’argent. Le Protocole d’Isolation consacre une étape entière au téléphone : les notifications, les applications qui volent les heures, tout ce qui entre sans que tu l’aies choisi. Ce n’est pas une question de volonté, c’est une question de portes fermées.',cta:'protocole'},
{q:'Je suis épuisé, je n’ai envie de rien. Lequel je prends ?',a:'Le Protocole d’Isolation. Il est gratuit, et il commence par la scène que tu vis : tu rentres, tu t’assois, tu ouvres ton téléphone, et la soirée a disparu. Avant de parler d’argent ou de discipline, il parle des gens et des écrans qui vident. Souvent, l’épuisement n’est pas un manque de sommeil : c’est le prix de ce qu’on laisse entrer.',cta:'protocole'},
{q:'J’ai déjà essayé plusieurs fois et j’ai abandonné.',a:'Alors prends Le Code du Bâtisseur. Son premier principe s’appelle la responsabilité radicale : personne ne viendra te sauver, et c’est une bonne nouvelle, parce que ça veut dire que tu arrêtes d’attendre. Le deuxième est encore plus utile quand on a échoué : l’action imparfaite. Fait mal, fait petit, mais fait ce soir.',cta:'code'},
{q:'Quel format, quelle langue, combien de pages ?',a:'Des PDF en français, écrits court. Le Capital du Bâtisseur : 49 pages, une heure et demie de lecture. Le Code du Bâtisseur : 24 pages. Le Protocole d’Isolation : 6 pages. Tu les ouvres sur ton téléphone, dans un taxi, sans rien installer.'},
{q:'Le Protocole est vraiment gratuit ?',a:'Oui. Pas de carte, pas d’inscription, pas de piège. Six pages, trois étapes, et si ça te sert, tu sauras où trouver le reste. C’est le seul endroit du site où tu n’as rien à sortir.',cta:'protocole'},
{q:'Comment j’achète, et comment je reçois ?',a:'Tu choisis le guide, tu paies dans ta devise, et le PDF tombe dans ta boîte mail quelques minutes plus tard. Pas de compte à créer, pas de mot de passe à retenir. Les paiements s’ouvrent bientôt, et la date passe d’abord sur le canal WhatsApp.'},
{q:'Il y a quoi sur le canal WhatsApp ?',a:'Le QG. Des notes vocales, des réflexions brutes, des choses que je n’écris pas sur Facebook. Un texte court, une action, à heure fixe. C’est gratuit et tu pars quand tu veux.'},
{q:'C’est un conseil financier ? Vous remplacez un psy ?',a:'Non, et les livres le disent dès les premières pages. Rien ici ne promet de revenus, rien ne remplace un professionnel. Si tes dettes sont juridiques, si tu ne dors plus, si tu es en danger, va voir quelqu’un dont c’est le métier. Un guide te donne une méthode, pas un diagnostic.'}
];
const HI_COVER={capital:'./assets/web/capital-hi.webp',code:'./assets/web/code-hi.webp',protocole:'./assets/web/protocole-hi.webp'};
const fmtPrice=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const books=[{id:'capital',title:'Le Capital du Bâtisseur',price:7990,image:COVERS.capital,theme:'Finances & entourage',promise:'Reprends le contrôle de ton argent et de ton avenir.',benefits:['Comprends où part ton argent.','Pose des limites avec ton entourage.','Construis des bases financières solides.'],problem:'Tu travailles, mais ton argent disparaît vite ? Les dépenses et les attentes des autres te freinent ?',result:'Fais le point sur tes dépenses. Protège tes ressources. Commence à bâtir un plan adapté à ta vie.',note:'Ce guide est éducatif. Il ne promet pas de revenus et ne remplace pas un conseil financier personnalisé.'},{id:'code',title:'Le Code du Bâtisseur',price:3995,image:COVERS.code,theme:'Discipline & mentalité',promise:'Pense et agis en leader, pas en suiveur.',benefits:['Renforce ta discipline chaque jour.','Agis au lieu de toujours attendre.','Développe ta propre façon de penser.'],problem:'Tu as des projets, mais tu as du mal à rester constant ? Tu suis parfois les autres au lieu de choisir ta voie ?',result:'Découvre sept principes pour mieux penser, prendre tes décisions et avancer avec discipline.',note:'Des idées à lire à ton rythme. Garde celles qui correspondent à ta situation.'},{id:'protocole',title:'Le Protocole d’Isolation',price:0,image:COVERS.protocole,theme:'Focus & énergie',promise:'Éloigne les distractions et retrouve ton énergie.',benefits:['Repère ce qui te vide.','Pose des limites claires.','Garde du temps pour tes projets.'],problem:'Tu te sens épuisé ? Certaines distractions ou relations prennent toute ton énergie ?',result:'Fais le point sur ton entourage. Pose des limites saines. Réserve de la place à ce qui compte.',note:'Un outil de réflexion à adapter à ta vie. Cherche du soutien si une situation te met en danger.'}];
/* ---- v93 · prix et promotions publiés depuis le tableau de bord ----------
   /api/config.js est chargé AVANT ce fichier : les prix sont donc déjà bons
   au premier rendu, sans clignotement. Si la requête a échoué, les prix
   livrés avec le site restent en place. */
const KH=(typeof window!=='undefined'&&window.__KH_CONFIG)||null;
if(KH&&KH.produits){books.forEach(b=>{const p=KH.produits[b.id];if(!p)return;const prix=Number(p.prix);b.priceNormal=Number(p.prixNormal)||Number(b.price)||0;b.promo=!!p.promo&&b.priceNormal>prix;b.remise=Number(p.remise)||0;if(Number.isFinite(prix)&&prix>=0)b.price=prix;});}

/* les promotions restent visibles partout, y compris dans les blocs écrits
   avant cette version : on les décore après coup plutôt que de réécrire
   chaque gabarit. */
function appliquerPromos(){
  const map=new Map();
  books.forEach(b=>{if(b.promo&&b.priceNormal>b.price)map.set(String(b.price),b);});
  if(!map.size)return;
  document.querySelectorAll('.price-num[data-xaf],.price[data-xaf]').forEach(el=>{
    const b=map.get(String(el.dataset.xaf));
    if(!b)return;
    const hote=el.parentElement;
    if(!hote||hote.querySelector('.price-strike'))return;
    const barre=document.createElement('s');
    barre.className='price-strike';
    barre.textContent=new Intl.NumberFormat('fr-FR').format(b.priceNormal).replace(/[\u202f\u00a0]/g,' ');
    hote.insertBefore(barre,el);
    if(!hote.querySelector('.promo-badge')){
      const badge=document.createElement('span');
      badge.className='promo-badge';
      badge.textContent='−'+b.remise+' %';
      badge.title='Promotion en cours';
      hote.appendChild(badge);
    }
  });
}


// Jeu d'icônes SVG : aucun emoji, tout hérite de la couleur du texte.
const ICONS={
 spark:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.2 6.4 6.5 2.1-6.5 2.1L12 19.4l-2.2-6.4L3.3 10.9l6.5-2.1z" fill="currentColor"/></svg>',
 check:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.4 4.4L19 7" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 arrowUR:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8.4 7H17v8.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 arrowR:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 arrowL:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 arrowD:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 heart:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2S4.4 15.6 4.4 10.4A4.2 4.2 0 0 1 12 8.1a4.2 4.2 0 0 1 7.6 2.3c0 5.2-7.6 9.8-7.6 9.8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
 book:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.6A2.6 2.6 0 0 1 6.6 3H19v18H6.6A2.6 2.6 0 0 0 4 18.4zM4 18.4A2.6 2.6 0 0 1 6.6 16H19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 sparkles:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3l1.6 4.4L15 9l-4.4 1.6L9 15l-1.6-4.4L3 9l4.4-1.6z" fill="currentColor"/><path d="M17 13l.9 2.4 2.5.9-2.5.9-.9 2.4-.9-2.4-2.5-.9 2.5-.9z" fill="currentColor" opacity=".6"/></svg>',
 cloud:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.4 18.5a4.2 4.2 0 0 1-.3-8.4 5.2 5.2 0 0 1 9.9-1.1 3.6 3.6 0 0 1 .6 7.1" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
 phone:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 3.2h3l1.6 4-2 1.5a12.4 12.4 0 0 0 6.3 6.3l1.5-2 4 1.6v3a2.6 2.6 0 0 1-2.8 2.6C10 19.6 4.4 14 3.8 6A2.6 2.6 0 0 1 6.4 3.2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 mail:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.8 7.2L12 13l8.2-5.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
 menu:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
 play:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2l11 6.8-11 6.8z" fill="currentColor"/></svg>',
 instagram:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="7" r="1.2" fill="currentColor"/></svg>',
 facebook:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 21v-7.4h2.6l.5-3h-3.1V8.7c0-.9.3-1.5 1.6-1.5h1.6V4.5c-.6-.1-1.6-.2-2.6-.2-2.6 0-4.3 1.5-4.3 4.3v2h-2.6v3h2.6V21z" fill="currentColor"/></svg>',
 youtube:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.4 9.2l5 2.8-5 2.8z" fill="currentColor"/></svg>',
 whatsapp:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.8 8.8 0 0 0-7.5 13.4L3.2 21l4.5-1.2A8.8 8.8 0 1 0 12 3.2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.2 8.1h1.4l.8 2-1 .7a6 6 0 0 0 3 3l.7-1 2 .8v1.4a1.4 1.4 0 0 1-1.5 1.4c-3.9-.5-6.7-3.3-7.2-7.2A1.4 1.4 0 0 1 9.2 8.1z" fill="currentColor"/></svg>',
 lock:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.6" y="10.4" width="14.8" height="10" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
 minus:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 plus:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 infinity:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 12a3.1 3.1 0 0 1 3.1-3.1c2.6 0 3.6 6.2 6.2 6.2a3.1 3.1 0 0 0 0-6.2c-2.6 0-3.6 6.2-6.2 6.2A3.1 3.1 0 0 1 6.6 12z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
 cursor:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.4l12.4 7.4-5.6 1.4-2.6 5.3z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
 pyramid:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l8.4 15.2H3.6z" fill="currentColor" opacity=".16"/><path d="M12 3.6l8.4 15.2H3.6zM12 3.6v15.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>'
};
const ic=(name,cls='')=>ICONS[name].replace('class="ic"',cls?'class="ic '+cls+'"':'class="ic"');

const social=[{name:'Facebook',url:'https://www.facebook.com/kheops.set',caption:'Des idées pour avancer chaque jour.',icon:ic('facebook'),color:'facebook'},{name:'Instagram',url:'https://www.instagram.com/kheopset.motivation/',caption:'Une dose de motivation dans ton fil.',icon:ic('instagram'),color:'instagram'},{name:'YouTube',url:'https://www.youtube.com/@kheopset.motivation',caption:'Des vidéos pour voir plus loin.',icon:ic('youtube'),color:'youtube'},{name:'Groupe WhatsApp',url:'https://wa.me/237654172703?text=Bonjour%20Kheops%20Set%2C%20je%20souhaite%20rejoindre%20votre%20groupe%20WhatsApp.%20Pouvez-vous%20m%E2%80%99indiquer%20comment%20faire%20%3F',caption:'Demande à rejoindre le groupe.',icon:ic('whatsapp'),color:'whatsapp'}];
/* ---- v100 · adresses propres : /boutique, /livre/capital, /aide, /contact…
   Les anciennes adresses ?page=… continuent de fonctionner : un lien partagé
   il y a six mois ne doit jamais casser. */
const CHEMINS={accueil:'/',boutique:'/boutique',livre:'/livre',communaute:'/communaute',apropos:'/apropos',contact:'/contact',aide:'/aide',legal:'/legal',commande:'/commande'};
const PAGES_PAR_CHEMIN={'/':'accueil','/boutique':'boutique','/communaute':'communaute','/apropos':'apropos','/contact':'contact','/aide':'aide','/legal':'legal','/commande':'commande','/livre':'livre'};
const routes=new URLSearchParams(location.search);
const cheminBrut=(location.pathname||'/').replace(/\/+$/,'')||'/';
const morceaux=cheminBrut.split('/').filter(Boolean);
const livreDansLeChemin=(morceaux[0]==='livre'&&morceaux[1])?'livre':null;
let route=routes.get('page')||PAGES_PAR_CHEMIN[cheminBrut]||livreDansLeChemin||(morceaux.length?'introuvable':'accueil');
let id=routes.get('id')||(morceaux[0]==='livre'?morceaux[1]:null);
if(route==='livre'&&!id)route='boutique';
const url=(p)=>CHEMINS[p]||('/'+p);
const bookUrl=b=>'/livre/'+b.id;/* Les boutons d'achat ouvrent la passerelle Chariow via /api/pay (clé côté serveur).
   Ouvert en file:// (fichier autonome), on retombe sur la page de commande du site. */
const payUrl=b=>location.protocol==='file:'?`${url('commande')}&id=${b.id}`:`/api/pay?p=${b.id}`;const price=b=>`${b.promo&&b.priceNormal>b.price?`<s class="price-strike">${new Intl.NumberFormat('fr-FR').format(b.priceNormal)} FCFA</s> `:''}<span class="price" data-xaf="${b.price}">${b.price===0?'Gratuit':new Intl.NumberFormat('fr-FR').format(b.price)+' FCFA'}</span>${b.promo&&b.remise?` <span class="promo-badge">−${b.remise} %</span>`:''}`;

const header=`<header class="site-head"><div class="sh-veil" data-close></div><div class="nav-pill"><a href="${url('accueil')}" class="brand sh-brand" aria-label="Kheops Set, accueil"><span class="brand-swap"><img class="brandmark bm-noir" src="./assets/web/logo-mark-noir.webp" alt="Kheops Set" width="34" height="30"><img class="brandmark bm-blanc" src="./assets/web/logo-mark-blanc.webp" alt="" width="34" height="30"></span></a><nav class="sh-nav" aria-label="Navigation principale"><a href="${url('boutique')}">Les livres</a><a href="${url('aide')}#acheter">Comment acheter</a><a href="${url('communaute')}">La communauté</a><a href="${url('apropos')}">Notre histoire</a><a href="${url('contact')}">Contact</a></nav><div class="sh-right"><div class="sh-cur"><button class="sh-cur-btn" type="button" data-cur-btn aria-expanded="false" aria-haspopup="listbox" aria-controls="cur-menu" aria-label="Devise des prix : XAF"><b data-cur-code>XAF</b><i class="sh-cur-chev" aria-hidden="true"></i></button><ul class="sh-cur-menu" id="cur-menu" role="listbox" aria-label="Choisir la devise" data-cur-menu hidden><li role="option" tabindex="-1" data-cur-opt="XAF" aria-selected="true"><b>XAF</b><span>Franc CFA</span><em aria-hidden="true">${ic("check")}</em></li><li role="option" tabindex="-1" data-cur-opt="EUR" aria-selected="false"><b>EUR</b><span>Euro</span><em aria-hidden="true">${ic("check")}</em></li><li role="option" tabindex="-1" data-cur-opt="USD" aria-selected="false"><b>USD</b><span>Dollar</span><em aria-hidden="true">${ic("check")}</em></li></ul><select id="currency" hidden aria-hidden="true" tabindex="-1"><option>XAF</option><option>EUR</option><option>USD</option></select></div><a class="sh-cta" href="${url('boutique')}"><span class="sh-cta-long">Découvrir les livres</span><span class="sh-cta-short">La boutique</span>${ic('arrowUR')}</a><button class="sh-menu" aria-expanded="false" aria-controls="sh-panel" aria-label="Ouvrir le menu"><span class="sh-burger" aria-hidden="true"><i></i><i></i></span></button></div></div><div class="sh-panel" id="sh-panel"><nav aria-label="Menu"><a href="${url('boutique')}">Les livres</a><a href="${url('aide')}#acheter">Comment acheter</a><a href="${url('communaute')}">La communauté</a><a href="${url('apropos')}">Notre histoire</a><a href="${url('contact')}">Contact</a></nav><div class="sh-panel-foot"><a href="https://whatsapp.com/channel/0029Vb74oCJ8kyyJA7NS151K" target="_blank" rel="noopener">Le canal WhatsApp ${ic('arrowUR')}</a><a href="${url('aide')}">Comment acheter ${ic('arrowUR')}</a></div></div></header>`;
const footer=`<footer class="site-footer"><div class="foot-panel"><div class="foot-glow" aria-hidden="true"></div><div class="foot-inner">
<div class="foot-top"><div class="foot-brand"><a href="${url('accueil')}" class="foot-lockup" aria-label="Kheops Set Motivation, accueil"><img src="./assets/web/logo-mark-noir.webp" alt="Kheops Set Motivation" width="73" height="64"></a></div>
<div class="foot-social"><span class="foot-social-label">Suis-nous</span><ul>${social.map(s=>`<li><a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}">${s.icon}</a></li>`).join('')}</ul></div></div>
<div class="foot-cols">
<div><p>Les guides</p><ul>${books.map(b=>`<li><a href="${bookUrl(b)}">${b.title}</a></li>`).join('')}<li><a href="${url('boutique')}">Tous les guides</a></li></ul></div>
<div><p>Le mouvement</p><ul><li><a href="${url('accueil')}">Accueil</a></li><li><a href="${url('communaute')}">La communauté</a></li><li><a href="${url('apropos')}">Notre histoire</a></li><li><a href="https://whatsapp.com/channel/0029Vb74oCJ8kyyJA7NS151K" target="_blank" rel="noopener">Le canal WhatsApp</a></li></ul></div>
<div><p>L’aide</p><ul><li><a href="${url('contact')}">Nous écrire</a></li><li><a href="${url('aide')}#acheter">Comment acheter</a></li><li><a href="${url('aide')}#recevoir">Recevoir mon guide</a></li><li><a href="${url('accueil')}#faq">Les questions fréquentes</a></li></ul></div>
<div><p>Nous joindre</p><ul><li><a href="https://wa.me/237654172703" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="mailto:kheopset@gmail.com">kheopset@gmail.com</a></li></ul></div>
<div><p>Légal</p><ul><li><a href="${url('legal')}#mentions">Mentions légales</a></li><li><a href="${url('legal')}#vente">Conditions de vente</a></li><li><a href="${url('legal')}#confidentialite">Confidentialité</a></li></ul></div>
</div>
<div class="foot-mark" role="img" aria-label="Kheops Set" tabindex="0"><span>Kheops Set</span><div class="foot-mascot" aria-hidden="true"><img src="./assets/web/mascot-hi.webp" alt="" loading="lazy" width="520" height="520"></div></div>
</div><p class="foot-line">© 2026 Kheops Set. Écrit pour ceux qui construisent. <span>Prix affichés en FCFA, débités dans ta devise au paiement.</span></p></div></footer>`;
function bookCard(b,i){return `<article class="book-card"><a href="${bookUrl(b)}" class="book-card-image"><img src="${b.image}" alt="Couverture de ${b.title}" loading="lazy"></a><div class="book-text"><div class="book-meta">0${i+1} <span>${b.theme}</span></div><h3>${b.title}</h3><p>${b.promise}</p><ul>${b.benefits.map(x=>`<li>${x}</li>`).join('')}</ul><div class="book-bottom"><strong>${price(b)}</strong><a href="${bookUrl(b)}">Découvrir <span>${ic('arrowUR')}</span></a></div></div></article>`}
const features=[
 {n:'01',title:'Ce soir, tu commences.',desc:'Une heure, une action. Pas demain.',art:'reminder'},
 {n:'02',title:'Tu retrouves tes décisions.',desc:'Une phrase suffit pour reprendre le fil.',art:'ideas'},
 {n:'03',title:'Chaque page finit par un acte.',desc:'Pas de théorie sans un pas, aujourd’hui.',art:'page'},
 {n:'04',title:'Deux actions, pas dix.',desc:'Tu sors avec deux choses vérifiables.',art:'actions'},
 {n:'05',title:'Sans visage. Une voix.',desc:'Kheops Set n’a pas de visage. Le code, si.',art:'private'}
];
const featureArt={
 reminder:`<div class="fb-notch"><div class="fb-notch-in"><p class="fb-kicker">RAPPEL · 20:00</p><p class="fb-notch-title">Relis une page ce soir</p></div></div><div class="fb-panel"><div class="fb-row"><span class="fb-circle is-on"></span><span class="fb-row-txt">Relis une page ce soir</span><span class="fb-row-val">20:00</span></div><div class="fb-row"><span class="fb-circle"></span><span class="fb-row-txt muted">Noter mes dépenses</span></div><div class="fb-row"><span class="fb-circle"></span><span class="fb-row-txt muted">Couper les notifications</span></div></div>`,
 ideas:`<div class="fb-panel wide"><div class="fb-row"><span class="fb-quote">« mes dépenses »</span>${ic('arrowR')}<span class="fb-row-val">Tableau du mois</span></div><div class="fb-row"><span class="fb-quote">« une page ce soir »</span>${ic('arrowR')}<span class="fb-row-val muted">10 minutes</span></div><div class="fb-row"><span class="fb-quote">« je dis non »</span>${ic('arrowR')}<span class="fb-row-val muted">Limite posée</span></div></div>`,
 page:`<svg class="fb-trace" viewBox="0 0 250 200" fill="none" aria-hidden="true"><path d="M2 198V96a18 18 0 0 1 18-18h228"/><path d="M26 198V120a18 18 0 0 1 18-18h204"/><path d="M50 198V144a18 18 0 0 1 18-18h180"/><path d="M74 198V168a18 18 0 0 1 18-18h156"/></svg><div class="fb-draft"><span class="fb-dither"></span><span class="fb-scan"></span><span class="fb-badge">PAGE NETTE</span><dl><div><dt>Idée retenue</dt><dd class="fb-fix">Commence petit</dd></div><div><dt>Exemple</dt><dd class="fb-fix">Un pas par jour</dd></div><div><dt>Action</dt><dd class="fb-fix">Dix minutes ce soir</dd></div><div><dt>Rythme</dt><dd class="fb-fix">Une page par jour</dd></div></dl><p class="fb-ready">Prêt à appliquer</p></div>`,
 actions:`<div class="fb-notch tiny"></div><div class="fb-panel actions"><p class="fb-kicker dark">À FAIRE</p><p class="fb-act">Ce soir : noter mes dépenses</p><p class="fb-act muted">Demain : dix minutes de lecture</p></div>`,
 private:`<div class="fb-dashed"><div><span class="fb-ico">${ic('lock')}</span><span>Auteur</span><b>Anonyme</b></div><div><span class="fb-ico">${ic('book')}</span><span>Tes lectures</span><b>À toi</b></div><div><span class="fb-ico">${ic('mail')}</span><span>Tes données</span><b>Jamais revendues</b></div></div>`
};
const howTabs=[
 {id:'constat',name:'Constat',desc:'Tu regardes le fait. Pas le ressenti.',icons:['minus','spark'],steps:[
  {n:'01',title:'Le fait, pas le ressenti',desc:'« Je suis fatigué » n’est pas un fait. « Je me couche à 1 h » en est un.',label:'CE QUE TU DIS',rows:['Je suis fatigué','Je n’ai pas le temps','Je n’ai pas de chance'],callout:'Trois ressentis. Zéro fait.'},
  {n:'02',title:'L’excuse porte un nom',desc:'Derrière chaque excuse, une personne ou une heure. Trouve-la et note-la.',label:'DERRIÈRE',rows:['Mon patron','Ma famille','Le réseau qui saute'],callout:'Personne ne paie ta facture.'},
  {n:'03',title:'Le prix, en heures',desc:'Deux heures par jour, c’est 730 heures par an. Un métier s’apprend dans ce temps-là.',label:'LE CALCUL',rows:['2 h par jour','60 h par mois','730 h par an'],selected:2,callout:'730 heures. Par an.'}
 ]},
 {id:'tranchage',name:'Tranchage',desc:'Tu coupes. Une phrase, une date.',icons:['check','arrowR'],steps:[
  {n:'01',title:'Une phrase, pas un débat',desc:'Si ta phrase a besoin d’être expliquée, elle n’est pas encore tranchée.',label:'TA PHRASE',rows:['Je ne suis pas fatigué','Je suis mal organisé','Je choisis mal mes heures'],callout:'Une phrase. Elle tient debout.'},
  {n:'02',title:'Le prix que tu refuses',desc:'Tu veux le résultat sans le prix. C’est là que tout se joue, pas ailleurs.',label:'LE PRIX',rows:['Dormir moins','Sortir moins','Parler moins'],callout:'Le prix est connu. Paie-le.'},
  {n:'03',title:'Une date, sinon rien',desc:'Une décision sans date reste un souhait. Écris l’heure à côté de la phrase.',label:'LA DATE',rows:['Ce soir, 22 h','Demain, 6 h','Lundi, 7 h'],selected:0,callout:'Ce soir. 22 h.'}
 ]},
 {id:'execution',name:'Exécution',desc:'Tu fais. Une action, une preuve.',icons:['arrowUR','lock'],steps:[
  {n:'01',title:'Une action, pas un plan',desc:'Un plan de six mois ne se vérifie pas. Une action de ce soir, oui.',label:'CE SOIR',rows:['Noter mes dépenses','Poser le téléphone','Écrire trois lignes'],callout:'Une seule. Vérifiable.'},
  {n:'02',title:'Une preuve, pas une intention',desc:'Un chiffre, une heure, une trace écrite. Sans preuve, tu n’as rien fait.',label:'LA PREUVE',rows:['Un chiffre','Une heure','Une trace écrite'],callout:'Montre-la. À toi d’abord.'},
  {n:'03',title:'Demain, la même heure',desc:'Cent jours identiques bâtissent une vie. Un seul jour ne bâtit rien.',label:'LA SUITE',rows:['Demain, 22 h','La même action','Le même silence'],selected:1,callout:'Cent jours. Puis cent autres.'}
 ]}
];



const communityShots={facebook:'./assets/web/facebook.webp',instagram:'./assets/web/instagram.webp',youtube:'./assets/web/youtube.webp',whatsapp:''};
const communityTabs=[
 {id:'facebook',name:'Facebook',url:social[0].url,caption:'Des idées pour avancer chaque jour. Réagis et partage ce qui te parle.'},
 {id:'instagram',name:'Instagram',url:social[1].url,caption:'Une dose de motivation dans ton fil, avec nos plus belles pages.'},
 {id:'youtube',name:'YouTube',url:social[2].url,caption:'Des vidéos courtes pour voir plus loin, puis passer à l’action.'},
 {id:'whatsapp',name:'WhatsApp',url:social[3].url,caption:'Demande à rejoindre le groupe. Un message de demande est déjà prêt pour toi.'}
];
// Captures réelles des pages (laisser vide pour garder les écrans simulés).
// Exemple : facebook:'assets/web/facebook.webp'
const communityScreens={
 facebook:`<div class="ct-fb"><div class="ct-fb-cover"><span class="ct-fb-label">${ic('spark')} Page · Motivation</span></div><div class="ct-fb-id"><span class="ct-avatar">K.</span><div><strong>Kheops Set Motivation</strong><small>150 K abonnés · Page · Motivation</small></div><span class="ct-fb-btns"><b>Suivre</b><i>Message</i></span></div><div class="ct-fb-body"><article class="ct-post"><div class="ct-post-head"><span class="ct-avatar sm">K.</span><div><strong>Kheops Set Motivation</strong><small>Il y a 2 h · ${ic('arrowUR')}</small></div></div><p>« Ne compare pas ton début au milieu de quelqu’un d’autre. Avance à ton rythme. »</p><div class="ct-post-bar"><span class="ct-react">${ic('heart')} 1,2 K</span><span>312 réactions · 28 commentaires</span></div><div class="ct-post-comments"><div><span class="ct-avatar sm">A.</span><p><b>Amina</b> Merci, j’en avais besoin aujourd’hui.</p></div><div><span class="ct-avatar sm">J.</span><p><b>Josué</b> Je commence par une seule action.</p></div></div></article><div class="ct-fb-col"><article class="ct-post small"><div class="ct-post-head"><span class="ct-avatar sm">K.</span><div><strong>Kheops Set Motivation</strong><small>Hier · ${ic('arrowUR')}</small></div></div><p>Trois livres. Une seule idée : passer à l’action.</p></article><article class="ct-post small"><div class="ct-post-head"><span class="ct-avatar sm">K.</span><div><strong>Kheops Set Motivation</strong><small>Cette semaine · ${ic('arrowUR')}</small></div></div><p>« Protège ton attention. Elle vaut plus que ton temps. »</p></article></div></div><div class="ct-fb-foot"><span>${ic('book')} 3 guides</span><span>${ic('heart')} 150 K abonnés</span><span>${ic('spark')} Nouveautés chaque semaine</span></div></div>`,
 instagram:`<div class="ct-ig"><div class="ct-ig-head"><span class="ct-avatar lg">K.</span><div class="ct-ig-stats"><div><b>312</b><small>publications</small></div><div><b>87 K</b><small>abonnés</small></div><div><b>12</b><small>abonnements</small></div></div></div><div class="ct-ig-bio"><strong>Kheops Set Motivation</strong><p>Des idées simples pour bâtir ta vie.<br>Nouveaux livres en ligne ${ic('arrowUR')}</p></div><div class="ct-ig-grid">${['Une page à la fois.','Bâtis ton esprit.','Pose tes limites.','Commence petit.','Reste constant.','Choisis ton cercle.'].map((q,i)=>`<span class="tile t${i%3}"><i>${ic(i%3===1?'pyramid':'spark')}</i>${q}</span>`).join('')}</div><div class="ct-ig-foot"><span>${ic('book')} Nouveaux livres</span><span>${ic('heart')} Merci pour vos messages</span></div></div>`,
 youtube:`<div class="ct-yt"><div class="ct-yt-main"><div class="ct-player"><div class="ct-thumb"><span class="ct-badge-yt">${ic('play')}</span><p>Commence là où tu es.</p><small>Kheops Set Motivation · 08:42</small></div></div><div class="ct-yt-meta"><span class="ct-avatar sm">K.</span><div><strong>Commence là où tu es.</strong><small>Kheops Set Motivation · 24 K vues · il y a 3 jours</small></div><span class="ct-yt-cta">S’abonner</span></div></div><div class="ct-yt-list">${[['Pourquoi ton argent disparaît','12:05'],['La discipline bat la motivation','09:18'],['Dire non sans culpabiliser','07:51']].map(([t,d])=>`<div class="ct-yt-item"><span class="ct-yt-thumb">${ic('play')}</span><div><strong>${t}</strong><small>Kheops Set · ${d}</small></div></div>`).join('')}</div></div>` ,
 whatsapp:`<div class="ct-wa"><div class="ct-wa-head"><span class="ct-avatar sm">K.</span><div><strong>Kheops Set — Le groupe</strong><small>Groupe · 4 120 membres</small></div><span>${ic('menu')}</span></div><div class="ct-wa-body"><div class="bubble in">Bienvenue. Ici, on avance ensemble, un pas après l’autre.<small>09:12</small></div><div class="bubble in">Quel est ton premier pas aujourd’hui ?<small>09:13</small></div><div class="bubble out">Bonjour Kheops Set, je souhaite rejoindre votre groupe WhatsApp. Pouvez-vous m’indiquer comment faire ?<small>09:14 ${ic('check')}${ic('check')}</small></div><div class="bubble in typing"><i></i><i></i><i></i></div></div><div class="ct-wa-input"><span>Écrire un message</span><b>${ic('arrowR')}</b></div></div>`
};

const builderPrinciples=[
 {title:'Tu commences petit, ou tu ne commences pas.',desc:'Cinq minutes ce soir. Pas un plan de six mois.',anim:'voice',ui:`<div class="t-soft"><p class="t-label">Tu as dit</p><span class="t-strike">un jour</span> quand j’aurai le temps <span class="t-strike">peut-être</span> je commence ce soir cinq minutes</div><div class="t-barwrap"><span class="t-bar"><span class="t-x">${ic('plus')}</span><img src="${COVERS.mascot}" alt=""><span class="t-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="t-check">${ic('check')}</span></span></div><div class="t-card t-typed"><p class="t-label t-mute">Kheops a retenu</p>Ce soir, cinq minutes. C’est tout.</div>`},
 {title:'Ce que tu promets, tu le tiens.',desc:'Une phrase, une heure. Le reste est du bruit.',anim:'notch',ui:`<div class="t-soft"><p class="t-label">Tu as dit</p>« rappelle-moi de relire une page à 20 h »</div><div class="t-card"><div class="t-row"><span class="t-dot"></span>Relire une page<span class="t-val">20:00</span></div><div class="t-row"><span class="t-dot"></span>Noter mes dépenses<span class="t-val">21:00</span></div><div class="t-bar-lines"><i></i><i></i></div></div>`,notch:`<p class="t-notch-kicker">Rappel · 20:00</p><p class="t-notch-title">Relis une page ce soir</p>`},
 {title:'Ton attention se paie.',desc:'Chaque minute volée se reprend plus tard, plus cher.',anim:'notch',ui:`<div class="t-card"><div class="t-cardhead"><span>Téléphone · semaine</span><span>2 h 40</span></div><div class="t-tiles"><span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.1" cy="6.9" r="1.05" fill="currentColor" stroke="none"/></svg></span><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 3.4v10.9a3.6 3.6 0 1 1-2.9-3.5"/><path d="M14.2 3.4c.3 2.4 1.8 3.9 4.2 4.1"/></svg></span><span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4"/><path d="M10.4 9.4l5 2.6-5 2.6z" fill="currentColor" stroke="none"/></svg></span></div><p class="t-sm t-mute" style="margin:10px 0 0">3 applis qui te volent du temps</p></div><div class="t-soft"><p class="t-label">Après le mode focus</p><p class="t-sm">Deux heures rendues à ta lecture.</p></div>`,notch:`<p class="t-notch-title">Prendre le temps de couper ?</p><div class="t-notch-btns"><span>Oui</span><span>Non</span></div>`},
 {title:'Le compte ne ment pas.',desc:'Regarde ce que tu dépenses. Tu verras ce que tu es.',anim:'rows',new:true,ui:`<div class="t-soft"><p class="t-label">Tu as dit</p>« je note mes dépenses vendredi »</div><div class="t-card"><div class="t-row t-head"><strong>Argent</strong><span class="t-val">Cette semaine</span></div><div class="t-row"><span class="t-dot"></span>Transport<span class="t-val">1 500</span></div><div class="t-row"><span class="t-dot"></span>Crédit téléphone<span class="t-val">1 000</span></div><div class="t-row"><span class="t-dot"></span>Épargne du mois<span class="t-val">5 000</span></div></div>`},
 {title:'Le cercle trie, ou il coule.',desc:'Garde ceux qui poussent. Coupe les autres. Sans débat.',anim:'rows',ui:`<div class="t-card"><p class="t-label">Demande à Kheops</p><p style="margin:0 0 14px">« Qui me tire vers le haut ? »</p><div class="t-row"><span class="t-ok">${ic('check')}</span>Ceux qui écoutent vraiment</div><div class="t-row"><span class="t-ok">${ic('check')}</span>Ceux qui respectent ton temps</div><div class="t-row"><span class="t-ok">${ic('check')}</span>Ceux que tu choisis</div><div class="t-reply">Ta réponse ici…</div></div>`},
 {title:'Se forger, pas se distraire.',desc:'Une page par jour. Cent jours. Tu ne seras plus le même.',anim:'voice',new:true,ui:`<div class="t-soft"><p class="t-label">Tu as dit</p>« lis-moi une page avant de dormir »</div><div class="t-barwrap"><span class="t-bar"><span class="t-x">${ic('plus')}</span><img src="${COVERS.mascot}" alt=""><span class="t-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="t-check">${ic('check')}</span></span></div><div class="t-card t-typed"><p class="t-label t-mute">Kheops a retenu</p>Une page par jour. Trois minutes.</div>`},
 {title:'Ton chemin ne se compare pas.',desc:'Il se vérifie. Un chiffre, une heure, une trace.',anim:'rows',ui:`<div class="t-card"><p class="t-label">Kheops a trouvé</p><div class="t-row"><span class="t-tile">${ic('book')}</span><span><strong>Ta première page</strong><br><span class="t-mute t-sm">lundi</span></span></div><div class="t-row"><span class="t-tile">${ic('check')}</span><span><strong>Cinq minutes tenues</strong><br><span class="t-mute t-sm">hier</span></span></div><div class="t-row"><span class="t-tile">${ic('spark')}</span><span><strong>Douze jours de suite</strong><br><span class="t-mute t-sm">aujourd’hui</span></span></div></div>`},
 {title:'Non est une phrase complète.',desc:'Dire non protège ce que tu construis.',anim:'notch',ui:`<div class="t-soft"><p class="t-label">Tu as dit</p>« je ne peux pas cette semaine »</div><div class="t-dash"><p class="t-label">Réponses prêtes</p><div class="t-row"><span class="t-dot">${ic('check')}</span>Je te réponds demain.</div><div class="t-row"><span class="t-dot">${ic('check')}</span>Pas cette semaine, merci.</div><div class="t-row"><span class="t-dot">${ic('check')}</span>Je propose la semaine prochaine.</div></div>`,notch:`<p class="t-notch-kicker">Énergie</p><p class="t-notch-title">Ton temps est protégé</p>`},
 {title:'La durée décide.',desc:'Un jour ne bâtit rien. Cent jours identiques bâtissent une vie.',anim:'voice',ui:`<div class="t-card"><div class="t-row t-head"><strong>Ta série</strong><span class="t-val">12 jours</span></div><div class="t-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="t-barwrap"><span class="t-bar"><span class="t-x">${ic('plus')}</span><img src="${COVERS.mascot}" alt=""><span class="t-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="t-check">${ic('check')}</span></span></div><div class="t-soft t-typed"><p class="t-label">Demain</p>Encore une page. Rien de plus.</div>`}
];

function builderCards(){return builderPrinciples.map((c,i)=>`<article class="tour-card" data-anim="${c.anim}" aria-roledescription="slide" aria-label="${i+1} sur ${builderPrinciples.length} : ${c.title}"><div class="tour-stage"><div class="tour-glow" data-depth="0.14" aria-hidden="true"><span></span><span></span><span></span></div><div class="tour-mockwrap" data-depth="0.04"><div class="tour-mock">${c.ui}</div></div>${c.notch?`<div class="t-notch"><div class="t-notch-in">${c.notch}</div></div>`:''}${c.new?'<span class="tour-new">Nouveau</span>':''}</div><div class="tour-cap"><span>${String(i+1).padStart(2,'0')}</span><div><h3>${c.title}</h3><p>${c.desc}</p></div></div></article>`).join('')}
function home(){return `<section class="hero"><div class="cloud cloud-one">${ic('cloud')}</div><div class="cloud cloud-two">${ic('cloud')}</div><div class="spark spark-one">${ic('spark')}</div><div class="hero-copy"><span class="badge"><span>${ic('spark')}</span> Une communauté de plus de 150 000 abonnés</span><h1>Bâtis la vie<br>que tu veux.</h1><p>Personne ne viendra te sauver. C’est la meilleure nouvelle de ta journée.</p><div class="hero-buttons"><a class="pill gold" href="${url('boutique')}">Découvrir les livres ${ic('arrowUR')}</a><a class="pill light" href="${url('communaute')}">Rejoindre la communauté <span>${ic('arrowUR')}</span></a></div><small>Le code du bâtisseur. Rien d’autre.</small></div><div class="hero-demo"><span class="mascot-waves" aria-hidden="true"><i></i><i></i><i></i></span><div class="mascot-wrap"><span>Salut !</span><img src="./assets/web/mascot-hi.webp" alt="Mascotte Kheops Set" width="520" height="520" /></div><div class="demo-browser"><div class="browser-bar"><span class="browser-dot"></span><span>Ta prochaine étape</span><span>${ic('spark')} &nbsp; Kheops Set</span><span>${ic('plus')}</span></div><div class="demo-address">${ic('spark')} &nbsp; kheopsset / bibliothèque</div><div class="demo-content"><div class="demo-title"><div><span class="eyebrow">L’arsenal</span><h2>Trois outils. Pas trois rêves.</h2><p>Prends celui qui règle ton problème d’aujourd’hui.</p></div><span class="demo-flower">${ic('sparkles')}</span></div><div class="demo-books">${books.map((b,i)=>`<a href="${bookUrl(b)}"><img src="${b.image}" alt=""><div><strong>${b.title}</strong><small>${b.theme}</small></div><b>${price(b)}</b><span>${ic('arrowUR')}</span></a>`).join('')}</div></div></div><div class="demo-dock"><span>${ic('spark')}</span><span>${ic('book')}</span><span>${ic('arrowUR')}</span><span>${ic('heart')}</span></div></div></section><div class="social-marquee"><p class="marquee-label">Rejoins le chantier. Ce que tu bâtis ce soir compte plus que ce que tu promets demain.</p><div class="marquee-window"><div class="marquee-track">${[0,1].map(copy=>`<div class="marquee-set"${copy?' aria-hidden="true"':''}>${[...social,...social,...social].map(s=>`<a href="${s.url}" target="_blank" rel="noopener">${s.icon}<span>${s.name}</span></a>`).join('')}</div>`).join('')}</div></div></div><section class="shift reveal"><span>Le déclic</span><p>Tu n’as pas un problème de volonté. Tu as un problème de méthode. Personne ne viendra te sauver et ce n’est pas une mauvaise nouvelle.</p><div class="shift-stats"><div><b>150K<span>+</span></b><small>personnes suivent<br>le mouvement</small></div><div><b>3</b><small>guides pour<br>passer à l’action</small></div><div><b>1</b><small>premier pas<br>à faire aujourd’hui</small></div><div><b>${ic('infinity')}</b><small>possibilités<br>à construire</small></div></div></section><section class="builder-tour" id="philosophie"><div class="tour-head"><div><span>Dans l’esprit du bâtisseur</span><h2><em>Penser. Choisir. Agir.</em> Une vie se construit chaque jour.</h2></div><p>Neuf règles. Aucune excuse.</p></div><div class="tour-runway" id="tour-runway"><div class="tour-sticky"><div class="tour-viewport" role="group" aria-roledescription="carrousel" aria-label="Les principes du bâtisseur"><div class="tour-track" id="tour-track">${builderCards()}</div></div><div class="tour-footer"><a class="pill dark" href="${url('apropos')}">Découvrir notre philosophie ${ic('arrowUR')}</a><div class="tour-progress" aria-hidden="true"><span id="tour-progress-fill"></span></div></div></div></div></section><section class="community-tabs section reveal" id="la-communaute"><div class="ct-head"><span class="ct-eyebrow">La communauté</span><h2>Bien plus que des livres.</h2><p>Des idées chaque jour sur tes réseaux. Choisis ton rendez-vous.</p></div><div class="ct-body"><div class="ct-tabrow"><div class="ct-tabs" role="tablist" aria-label="Nos réseaux">${communityTabs.map((t,i)=>`<button type="button" role="tab" id="ct-tab-${t.id}" aria-controls="ct-panel-${t.id}" aria-selected="${i===0?'true':'false'}" tabindex="${i===0?'0':'-1'}" data-tab="${t.id}">${t.name}</button>`).join('')}</div></div><div class="ct-device-wrap"><div class="ct-device"><div class="ct-chrome" aria-hidden="true"><span></span><span></span><span></span></div><div class="ct-screens">${communityTabs.map((t,i)=>`<div class="ct-screen${i===0?' is-active':''}${communityShots[t.id]?' has-shot':''}" id="ct-panel-${t.id}" role="tabpanel" aria-labelledby="ct-tab-${t.id}" data-screen="${t.id}">${communityShots[t.id]?`<img class="ct-shot" src="${communityShots[t.id]}" alt="Page ${t.name} de Kheops Set Motivation"><span class="ct-shot-fade" aria-hidden="true"></span>`:communityScreens[t.id]}</div>`).join('')}</div></div><button class="ct-zoom-btn" type="button" aria-label="Agrandir la fenêtre"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H5.6A1.6 1.6 0 0 0 4 5.6V9"/><path d="M15 4h3.4A1.6 1.6 0 0 1 20 5.6V9"/><path d="M9 20H5.6A1.6 1.6 0 0 1 4 18.4V15"/><path d="M15 20h3.4a1.6 1.6 0 0 0 1.6-1.6V15"/></svg><span>Agrandir</span></button></div><p class="ct-caption" id="ct-caption">${communityTabs[0].caption}</p><div class="ct-linkrow"><a class="pill light ct-link" id="ct-link" href="${communityTabs[0].url}" target="_blank" rel="noopener">Ouvrir ${communityTabs[0].name} ${ic('arrowUR')}</a><a class="ct-link-text" href="${url('communaute')}">Voir tous nos réseaux ${ic('arrowUR')}</a></div></div></section><section class="how-flow section reveal" id="comment-commencer"><div class="hf-head"><span class="ct-eyebrow">La méthode</span><h2>Constat. Tranchage.<br>Exécution.</h2><p>Trois temps. Dans cet ordre. Si tu sautes le deuxième, le troisième ne tient pas.</p></div><div class="hf-grid"><div class="hf-tabs" role="tablist" aria-label="Les étapes pour commencer">${howTabs.map((t,i)=>`<button type="button" role="tab" class="hf-tab${i===0?' is-active':''}" id="hf-tab-${t.id}" aria-controls="hf-panel-${t.id}" aria-selected="${i===0?'true':'false'}" data-tab="${i}"><span class="hf-icons">${t.icons.map(n=>`<span>${ic(n)}</span>`).join('')}</span><span class="hf-tab-text"><strong>${t.name}</strong><small>${t.desc}</small></span><span class="hf-progress" aria-hidden="true"><span style="width:${i===0?'33.33':'0'}%"></span></span></button>`).join('')}<a class="pill dark hf-cta" href="${url('boutique')}">Voir les guides ${ic('arrowUR')}</a></div><div class="hf-panels">${howTabs.map((t,i)=>`<div class="hf-panel${i===0?' is-open':''}" id="hf-panel-${t.id}" role="tabpanel" aria-labelledby="hf-tab-${t.id}" data-panel="${i}">${t.steps.map((step,j)=>`<article class="hf-card${j===0?' is-current':''}" data-step="${j}"><div class="hf-art"><div class="hf-mock"><div class="hf-mock-head"><small>${step.label}</small><span>${ic('spark')}</span></div><div class="hf-rows">${step.rows.map((r,k)=>`<div class="hf-row${step.selected===k?' is-pick':''}"><span class="hf-dot">${step.selected===k?ic('check'):''}</span><span>${r}</span></div>`).join('')}</div><div class="hf-callout">${ic('arrowUR')} <span class="hf-typed" data-text="${step.callout}"></span><i class="type-caret" aria-hidden="true"></i></div></div><span class="hf-chip">${step.n}</span><span class="sim-cursor how-cursor" aria-hidden="true">${ic('cursor')}<i class="sim-ripple"></i></span></div><p class="hf-cap"><span>${step.n}</span>${step.title}</p><p class="hf-desc">${step.desc}</p></article>`).join('')}</div>`).join('')}</div></div></section><section class="fb-sec section reveal" id="ce-qui-change"><div class="fb-sky" aria-hidden="true"></div><div class="fb-wrap"><div class="fb-head"><span class="fb-eyebrow">Ce qui change</span><h2><em>Ce qui change.</em> À partir de ce soir.</h2></div><div class="fb-grid">${features.map((f,i)=>`<div class="fb-cell" style="--i:${i}"><article class="fb-card"><div class="fb-visual" aria-hidden="true">${featureArt[f.art]}</div><span class="fb-no">${f.n}</span><div class="fb-copy"><h3>${f.title}</h3><p>${f.desc}</p></div></article></div>`).join('')}</div></div></section><section class="pricing section reveal" id="nos-guides"><div class="price-sky" aria-hidden="true"><div class="price-cloud pc1"><svg viewBox="-10 -10 220 100" fill="none" aria-hidden="true"><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" stroke="#fff" stroke-opacity=".85" stroke-width="1.25" stroke-linejoin="round"/><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" transform="translate(15 11) scale(.85)" stroke="#fff" stroke-opacity=".5" stroke-width="1.45" stroke-linejoin="round"/></svg></div><div class="price-cloud pc2"><svg viewBox="-10 -10 220 100" fill="none" aria-hidden="true"><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" stroke="#fff" stroke-opacity=".85" stroke-width="1.25" stroke-linejoin="round"/><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" transform="translate(15 11) scale(.85)" stroke="#fff" stroke-opacity=".5" stroke-width="1.45" stroke-linejoin="round"/></svg></div><div class="price-cloud pc3"><svg viewBox="-10 -10 220 100" fill="none" aria-hidden="true"><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" stroke="#fff" stroke-opacity=".85" stroke-width="1.25" stroke-linejoin="round"/><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" transform="translate(15 11) scale(.85)" stroke="#fff" stroke-opacity=".5" stroke-width="1.45" stroke-linejoin="round"/></svg></div></div><div class="center-heading"><span class="eyebrow">Nos guides</span><h2>Un livre pour<br>chaque étape.</h2><p>Choisis le guide qui règle ton problème d’aujourd’hui. Un prix, une fois.</p></div><div class="price-table">${books.map((b,i)=>`<article class="price-col${i===1?' is-featured':''}"><div class="price-head"><span class="price-theme">${b.theme}</span><h3>${b.title}</h3><p class="price-promise">${b.promise}</p><div class="price-amount">${b.price?`<b class="price-num" data-xaf="${b.price}">${fmtPrice(b.price)}</b><span class="price-cur">FCFA</span>`:`<b>Gratuit</b>`}</div></div><div class="book-stage"><div class="book3d"><div class="book3d-in"><span class="book3d-pages" aria-hidden="true"></span><div class="book3d-front"><img src="${HI_COVER[b.id]}" alt="Couverture — ${b.title}" loading="lazy"></div></div><span class="book3d-shadow" aria-hidden="true"></span></div></div><div class="price-foot-row">${i===1?'<span class="price-badge">RECOMMANDÉ</span>':''}<a class="pill ${i===1?'dark':'light'} price-cta" href="${bookUrl(b)}">${b.price?'Découvrir le guide':'Télécharger gratuitement'} ${ic('arrowUR')}</a></div></article>`).join('')}</div><p class="price-help">Une question avant de choisir ? <a href="${url('contact')}">Écris-nous.</a></p><p class="price-fine">Les prix s’affichent en FCFA, se convertissent dans ta devise et se paient une seule fois. Chaque guide se lit seul. <a href="#faq">Des questions ?</a></p></section><section class="faq section reveal" id="faq"><div class="faq-head"><span class="eyebrow">FAQ</span><h2>Des questions ?<br>On te répond.</h2><p>Une question qui n’est pas là ? <a href="${url('contact')}">Écris-nous.</a> On répond vite.</p></div><div class="faq-list">${faq.map((f,i)=>`<div class="faq-item${i===0?' is-open':''}"><button class="faq-q" type="button" aria-expanded="${i===0?'true':'false'}" aria-controls="faq-a-${i}" id="faq-q-${i}"><span>${f.q.replace(/ ([?!:;])/g,'&nbsp;$1')}</span><span class="faq-plus" aria-hidden="true">${ic('plus')}</span></button><div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"><div class="faq-a-inner"><div class="faq-a-pad"><p>${f.a.replace(/ ([?!:;])/g,'&nbsp;$1')}</p>${f.cta?`<a class="faq-cta" href="${bookUrl(books.find(b=>b.id===f.cta))}">Lire ${books.find(b=>b.id===f.cta).title} ${ic('arrowUR')}</a>`:''}</div></div></div></div>`).join('')}</div></section><section class="final-section"><div class="final-sky" aria-hidden="true"><div class="price-cloud fc1"><svg viewBox="-10 -10 220 100" fill="none" aria-hidden="true"><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" stroke="#fff" stroke-opacity=".85" stroke-width="1.25" stroke-linejoin="round"/><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" transform="translate(15 11) scale(.85)" stroke="#fff" stroke-opacity=".45" stroke-width="1.45" stroke-linejoin="round"/></svg></div><div class="price-cloud fc2"><svg viewBox="-10 -10 220 100" fill="none" aria-hidden="true"><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" stroke="#fff" stroke-opacity=".85" stroke-width="1.25" stroke-linejoin="round"/><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" transform="translate(15 11) scale(.85)" stroke="#fff" stroke-opacity=".45" stroke-width="1.45" stroke-linejoin="round"/></svg></div><div class="price-cloud fc3"><svg viewBox="-10 -10 220 100" fill="none" aria-hidden="true"><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" stroke="#fff" stroke-opacity=".85" stroke-width="1.25" stroke-linejoin="round"/><path d="M28 76 H172 A22 22 0 0 0 178 34 A30 30 0 0 0 128 14 A38 38 0 0 0 62 18 A26 26 0 0 0 30 40 A18 18 0 0 0 28 76 Z" transform="translate(15 11) scale(.85)" stroke="#fff" stroke-opacity=".45" stroke-width="1.45" stroke-linejoin="round"/></svg></div></div><div class="final-inner"><div class="final-copy"><span class="eyebrow">À toi de jouer</span><h2>Personne ne viendra.<br>C’est déjà bon signe.</h2><p>Tu es arrivé au bout de la page, alors tu sais ce qu’il te reste à faire. Il te manque une heure et un premier geste. Commence par le Protocole : il est gratuit, et il ne demande ni compte ni carte.</p><ul class="final-checks"><li><span class="final-check">${ic('check')}</span>Six pages, une soirée, trois étapes.</li><li><span class="final-check">${ic('check')}</span>Gratuit, sans compte et sans carte.</li><li><span class="final-check">${ic('check')}</span>Prix affichés en FCFA, débités dans ta devise, une seule fois.</li></ul></div><div class="final-side"><div class="final-card"><div class="final-plan"><span class="final-tag">OFFERT</span><p class="final-plan-title">Le Protocole d’Isolation</p><p class="final-plan-desc">De quoi tenir ta première semaine, même si tu rentres épuisé.</p></div><div class="final-actions"><a class="pill dark" href="${bookUrl(books.find(b=>b.id==='protocole'))}">Télécharger le Protocole ${ic('arrowUR')}</a><a class="pill light" href="${url('boutique')}">Voir les trois guides ${ic('arrowUR')}</a></div></div><p class="final-foot">PDF · téléphone, tablette, ordinateur</p></div></div></section>`}
function intro(tag,title,desc){return `<section class="page-intro"><span class="badge">${ic('spark')} &nbsp; ${tag}</span><h1>${title}</h1><p>${desc}</p></section>`}
function notfound(){
  document.title='Page introuvable — Kheops Set';
  const links=[
    {t:'Les trois guides',d:'Ce qu’on vend, et rien d’autre',href:url('boutique'),icon:'book'},
    {t:'Comment acheter',d:'Trois étapes, deux minutes',href:url('aide')+'#acheter',icon:'spark'},
    {t:'La communauté',d:'Les quatre rendez-vous',href:url('communaute'),icon:'heart'},
    {t:'Nous écrire',d:'Une réponse sous 24 h',href:url('contact'),icon:'mail'}
  ];
  return `<section class="nf-hero">
    <span class="nf-kicker"><i aria-hidden="true"></i>Erreur 404</span>
    <h1>Cette page<br>n’existe pas.</h1>
    <p>Le lien est peut-être ancien, ou la page n’a jamais existé. Rien n’est cassé : c’est juste le mauvais chemin.</p>
    <div class="nf-actions">
      <a class="pill dark" href="${url('accueil')}">Revenir à l’accueil ${ic('arrowUR')}</a>
      <a class="pill light" href="${url('boutique')}">Voir les livres ${ic('arrowUR')}</a>
    </div>
    <div class="nf-mascot" aria-hidden="true"><img src="./assets/web/mascot-hi.webp" alt="" width="520" height="520" loading="lazy"></div>
  </section>

  <section class="nf-links">
    <p>Ou reprendre par ici</p>
    <div class="nf-grid">
      ${links.map(l=>`<a class="nf-card" href="${l.href}"><span class="nf-ico">${ic(l.icon)}</span><span class="nf-txt"><strong>${l.t}</strong><small>${l.d}</small></span><span class="nf-arrow">${ic('arrowUR')}</span></a>`).join('')}
    </div>
  </section>`;
}

/* ---- v71 : HeroParallax (portage du composant Aceternity) -------------
   Trois rangées de cartes glissent en sens inverse, sur un plan incliné
   (rotateX 15→0, rotateZ 20→0, translateY −700→500, opacity .2→1 sur les
   premiers 20 % du défilement), chaque valeur passée dans un ressort
   (stiffness 300, damping 30). Le conteneur fait 300vh et se fixe à l'écran. */


/* ---- v80 : l'en-tête des pages secondaires -----------------------------
   Même présentation que « Contact » et « La communauté » : l'accroche, le
   titre, le chapô, puis la fenêtre du navigateur — et la scène occupe
   toute la fenêtre, bord à bord. Aucun bouton dans cet en-tête. */

const arrowUR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function s2Scene(kind){
  const scenes={

    /* 1. Les livres : la boutique, puis la fiche — plein cadre ------------- */
    livres:`<div class="s1">
      <div class="s1-shop">
        <div class="s1-head">
          <div><b>Les trois guides</b><i>79 pages en tout · PDF · paiement unique</i></div>
          <span class="s1-tab">Tous les guides</span>
        </div>
        <div class="s1-grid">
          ${books.map((b,i)=>`<article class="s1-card${i===0?' is-target':''}">
            <span class="s1-shot"><img src="${HI_COVER[b.id]}" alt=""></span>
            <span class="s1-meta"><b>${b.title}</b><i>${b.price?fmtPrice(b.price)+' FCFA':'Gratuit'} · ${PAGES[b.id]} pages</i></span>
          </article>`).join('')}
        </div>
      </div>
      <div class="s1-prod">
        <div class="s1-prod-shot"><img src="${HI_COVER.capital}" alt=""></div>
        <div class="s1-prod-info">
          <span class="s1-k">Finances &amp; entourage</span>
          <b>Le Capital du Bâtisseur</b>
          <p>Reprends le contrôle de ton argent et de ton avenir.</p>
          <span class="s1-facts"><i>49 pages</i><i>PDF</i><i>7 990 FCFA</i></span>
          <span class="s1-buy">Commander le livre ${arrowUR}</span>
        </div>
      </div>
      <span class="s1-cursor" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 2.6l16.2 6.6-7.1 1.9-2 7.1L3 2.6Z" fill="#171817" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg></span>
      <span class="s1-ripple" aria-hidden="true"></span>
    </div>`,

    /* 2. Comment acheter : les quatre temps du guichet, plein cadre -------- */
    acheter:`<div class="s2">
      <div class="s2-head"><b>Bon de commande</b><i>Chariow · paiement sécurisé</i></div>
      <div class="s2-step s2-b1">
        <div class="s2-pane s2-pane--art"><span class="s2-shotw"><img src="${HI_COVER.capital}" alt=""></span><span class="s2-cap">Le Capital du Bâtisseur</span></div>
        <div class="s2-pane">
          <span class="s2-k">Récapitulatif</span>
          <b class="s2-title">Un guide, un paiement.</b>
          <span class="s2-rows">
            <span class="s2-row">Le Capital du Bâtisseur <b>7 990 FCFA</b></span>
            <span class="s2-row">Format <b>PDF</b></span>
            <span class="s2-row">Accès au fichier <b>Immédiat</b></span>
            <span class="s2-row is-total">Total à régler <b>7 990 <s>FCFA</s></b></span>
          </span>
          <span class="s2-btn">Payer maintenant ${arrowUR}</span>
          <i class="s2-note">Un seul prélèvement, aucune reconduction.</i>
        </div>
      </div>
      <div class="s2-step s2-b2">
        <div class="s2-pane s2-pane--art"><span class="s2-shotw"><img src="${HI_COVER.capital}" alt=""></span><span class="s2-cap">Paiement en cours…</span></div>
        <div class="s2-pane">
          <span class="s2-k">Moyen de paiement</span>
          <div class="s2-pays">
            <span class="is-on"><i class="s2-dot"></i>Mobile money<i class="s2-ok">${ic('check')}</i></span>
            <span><i class="s2-dot"></i>Carte bancaire</span>
          </div>
          <span class="s2-rows"><span class="s2-row is-total">Total <b>7 990 <s>FCFA</s></b></span></span>
          <span class="s2-loading"><i class="s2-spin"></i>Traitement du paiement…</span>
        </div>
      </div>
      <div class="s2-step s2-b3">
        <div class="s2-pane s2-pane--art"><span class="s2-check">${ic('check')}</span></div>
        <div class="s2-pane">
          <span class="s2-k">Étape 3 sur 4</span>
          <b class="s2-big">Paiement confirmé.</b>
          <span class="s2-cap2">Le lien de téléchargement part à l’adresse que tu as indiquée. Rien d’autre à faire.</span>
          <span class="s2-rows"><span class="s2-row">Le guide <b>49 pages · PDF</b></span><span class="s2-row">Montant réglé <b>7 990 FCFA</b></span></span>
        </div>
      </div>
      <div class="s2-step s2-b4">
        <div class="s2-pane s2-pane--art"><span class="s2-pdf">PDF</span></div>
        <div class="s2-pane">
          <span class="s2-k">Étape 4 sur 4</span>
          <b class="s2-big">Ton guide est prêt.</b>
          <span class="s2-cap2">Le fichier t’appartient : à lire, annoter, imprimer.</span>
          <span class="s2-dl"><i class="s2-bar"><s></s></i><b>Télécharger · 24 Mo</b></span>
        </div>
      </div>
      <div class="s2-toast"><span class="s2-toast-i">✉</span><span><b>Nouvel email</b><i>Ton guide — Kheops Set</i></span></div>
    </div>`,

    /* 3. Notre histoire : la silhouette, plein cadre ----------------------- */
    histoire:`<div class="s3">
      <div class="s3-copy">
        <span class="s3-k">À propos</span>
        <b class="s3-t">Une silhouette,<br>pas un visage.</b>
        <p class="s3-p">Pas de nom, pas de photo. Une pierre taillée, deux yeux, et des idées qui avancent.</p>
        <ul class="s3-stats">
          <li><b>0</b><span>visage</span></li>
          <li><b>1</b><span>idée par jour</span></li>
          <li><b>4</b><span>réseaux</span></li>
        </ul>
      </div>
      <div class="s3-art">
        <svg class="s3-stone" viewBox="0 0 200 150" aria-hidden="true">
          <path class="s3-fill" d="M100 22 136 38 136 58 150 58 150 90 166 90 166 124 34 124 34 90 50 90 50 58 64 58 64 38Z"/>
          <path class="s3-line" d="M100 22 136 38 136 58 150 58 150 90 166 90 166 124 34 124 34 90 50 90 50 58 64 58 64 38Z"/>
          <path class="s3-line s3-line-in" d="M34 90 166 90"/>
          <path class="s3-line s3-line-in" d="M50 58 150 58"/>
          <ellipse class="s3-eye" cx="84" cy="76" rx="7" ry="8"/>
          <ellipse class="s3-eye" cx="116" cy="76" rx="7" ry="8"/>
        </svg>
        <span class="s3-sign">— Kheops Set, depuis le premier soir.</span>
      </div>
      <span class="s3-cursor" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 2.6l16.2 6.6-7.1 1.9-2 7.1L3 2.6Z" fill="#171817" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg></span>
    </div>`
  };
  return scenes[kind]||'';
}

function secHero(o={}){
  const url=(o.url||'kheopsset.com').replace(/^([^/]+)/,'<b>$1</b>');
  return `<section class="ct-hero">
    ${o.kick?`<span class="ct-kicker"><i aria-hidden="true"></i>${o.kick}</span>`:''}
    <h1>${o.title||''}</h1>
    ${o.lead?`<p>${o.lead}</p>`:''}
  </section>

  <section class="ct-stage s2-stage" data-s2="${o.scene||''}">
    <div class="ct-paper"><div class="ct-device ct-browser" aria-hidden="true">
      <div class="ct-chrome"><span></span><span></span><span></span><i class="s2-url">${url}</i></div>
      <div class="s2-app">${o.scene?s2Scene(o.scene):''}</div>
    </div></div>
  </section>`;
}

function shop(){
  const fr=[
    {q:'Dans quel format je reçois le guide ?',a:'Un fichier PDF, lisible sur téléphone, tablette et ordinateur. Tu le gardes, tu peux l’imprimer, il n’expire pas.'},
    {q:'Je peux payer dans ma devise ?',a:'Oui. Les prix s’affichent en francs CFA et se convertissent en euros ou en dollars avec le sélecteur en haut de page. Le débit se fait dans la devise proposée par Chariow au moment du paiement.'},
    {q:'Et si je ne sais pas quel guide choisir ?',a:'Choisis celui qui correspond à ce qui te bloque aujourd’hui. Si l’hésitation reste, écris-nous : on répond nous-mêmes, sans script.'},
    {q:'Le Protocole est vraiment gratuit ?',a:'Oui, sans carte bancaire. Pas une version d’essai : le fichier complet, tout de suite. Il sert à vérifier une chose : que tu ouvres le premier.'}
  ];
  const checks={
    capital:['Tu vois où part ton argent','Tu poses des limites autour de toi','Tu montes un premier plan sur trois mois'],
    code:['Sept principes, un par jour','Tu tiens quand la lassitude arrive','Tu décides sans attendre d’être prêt'],
    protocole:['Tu coupes le téléphone une heure','Tu retrouves un temps à toi','Tu démarres ce soir, pas lundi']
  };
  const featured='code';
  return secHero({
    kick:'La bibliothèque',
    title:'Un livre pour<br>chaque étape.',
    lead:'Des guides courts, écrits pour être lus en une soirée. Tu paies une fois, tu lis à ton rythme, tu gardes le fichier.',
    scene:'livres',
    url:'kheopsset.com/livres'
  })+`

  <section class="lb-plans" id="les-guides">
    <div class="lb-head">
      <span class="eyebrow">Les guides</span>
      <h2>Chacun règle un problème.</h2>
      <p>Prends celui qui correspond à ce qui te bloque aujourd’hui. Aucun ne remplace les autres.</p>
    </div>
    <div class="lb-panel">
      ${books.map((b,i)=>`<article class="lb-col${b.id===featured?' is-featured':''} reveal" style="--d:${i*90}ms">
        <div class="lb-thumb"><div class="book3d lb-3d-sm"><div class="book3d-in"><span class="book3d-pages"></span><div class="book3d-front"><img src="${HI_COVER[b.id]}" alt="" loading="lazy"></div></div><span class="book3d-shadow"></span></div></div>
        <span class="lb-theme">${b.theme}</span>
        <h3>${b.title}</h3>
        <p class="lb-promise">${b.promise}</p>
        <ul class="lb-checks">${checks[b.id].map(t=>`<li>${ic('check')} ${t}</li>`).join('')}</ul>
        <div class="lb-foot">
          <div class="lb-price">${b.price?`<b class="price-num" data-xaf="${b.price}">${fmtPrice(b.price)}</b><span class="price-cur">FCFA</span>`:`<b>Gratuit</b><span>sans carte</span>`}</div>
          <a class="pill ${b.price?'gold':'light'} lb-buy" href="${bookUrl(b)}">Voir la fiche ${ic('arrowUR')}</a>
        </div>
        <a class="lb-direct" href="${payUrl(b)}">${b.price?'Commander directement':'Télécharger directement'}</a>
        ${b.id===featured?'<span class="lb-badge">Le plus choisi</span>':''}
      </article>`).join('')}
    </div>
    <div class="lb-more">
      <p>Un quatrième guide est en écriture.</p>
      <a href="https://whatsapp.com/channel/0029Vb74oCJ8kyyJA7NS151K" target="_blank" rel="noopener">Le canal WhatsApp le reçoit en premier ${ic('arrowUR')}</a>
    </div>
  </section>

  <section class="lb-faq">
    <div class="faq">
      <div class="faq-head">
        <span class="eyebrow">Avant d’acheter</span>
        <h2>Des questions ?<br>On te répond.</h2>
        <p>Une question qui n’est pas là ? <a href="${url('aide')}">La page d’aide</a> détaille chaque étape.</p>
      </div>
      <div class="faq-list">
        ${fr.map((f,i)=>`<div class="faq-item${i===0?' is-open':''}"><button class="faq-q" type="button" aria-expanded="${i===0?'true':'false'}" aria-controls="lfaq-a-${i}" id="lfaq-q-${i}"><span>${f.q.replace(/ ([?!:;])/g,'&nbsp;$1')}</span><span class="faq-plus" aria-hidden="true">${ic('plus')}</span></button><div class="faq-a" id="lfaq-a-${i}" role="region" aria-labelledby="lfaq-q-${i}"><div class="faq-a-inner"><div class="faq-a-pad"><p>${f.a}</p></div></div></div></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="lb-cta">
    <div class="lb-cta-card">
      <div class="lb-rings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <img class="lb-cta-mascot" src="./assets/web/mascot-hi.webp" alt="" width="96" height="96" loading="lazy">
      <h2>Commence par le gratuit.</h2>
      <p>Six pages, une soirée, trois étapes. Si tu n’ouvres pas celui-là, les deux autres ne serviront à rien.</p>
      <div class="lb-actions"><a class="pill dark" href="${bookUrl(books.find(b=>b.price===0))}">Télécharger le Protocole ${ic('arrowUR')}</a><a class="pill light" href="${url('aide')}#acheter">Comment acheter</a></div>
    </div>
  </section>`;
}

/* ---- v62 : la fiche livre, refaite en page de livre ----
   Tous les textes viennent des fichiers PDF fournis : sommaire, pages,
   citations et extraits sont recopiés tels quels. Aucune phrase inventée. */
const LEAF={
 capital:{
  sub:'S’affranchir du paraître, de la dette familiale et de l’illusion du salaire.',
  unit:'chapitres',
  meta:[{n:'3',l:'parties'},{n:'8',l:'chapitres'},{n:'49',l:'pages'}],
  epi:{t:'Si tu dois t’endetter pour impressionner des gens qui ne t’aiment pas, tu n’es pas riche. Tu es le clown du village.',p:'Chapitre 1, page 5'},
  leaves:[
   {tab:'Chapitre 1 · page 5',run:'Le Capital du Bâtisseur — Chapitre 1',no:'Chapitre 1',title:'Le suicide du paraître',pgl:'5',pgr:'6',
    L:['La société moderne a parfaitement orchestré notre asservissement. Elle a créé un théâtre géant, ouvert vingt-quatre heures sur vingt-quatre, sept jours sur sept, où le seul ticket d’entrée est l’apparence de la réussite.',
       'Dès notre plus jeune âge, nous sommes conditionnés à confondre deux concepts fondamentalement opposés : « avoir de l’argent » et « avoir l’air d’avoir de l’argent ».'],
    Q:{t:'Impressionner des gens que vous n’aimez pas vous coûte exactement la somme d’argent dont vous avez besoin pour acheter votre propre liberté.',p:'page 6'},
    R:['Le Bâtisseur a regardé ce théâtre pathétique et a pris une décision radicale : il a quitté la scène pour s’installer dans les fondations, dans l’ombre et le silence.',
       'Le vrai riche, lui, sait que sa valeur réside dans ce qu’il a dans la tête et dans les systèmes qu’il a mis en place. S’il perd tout demain, il sait comment tout reconstruire en cinq ans.']},
   {tab:'Chapitre 2 · page 9',run:'Le Capital du Bâtisseur — Chapitre 2',no:'Chapitre 2',title:'La taxe du sang',pgl:'9',pgr:'10',
    L:['Il existe un impôt invisible, non écrit dans les textes de loi, mais prélevé à la source avec une brutalité absolue sur le continent africain. C’est la « Black Tax » — la Taxe du Sang.',
       'On vous répète que si vous ne partagez pas immédiatement le fruit de votre travail avec ceux qui n’ont rien fait pour l’obtenir, vous êtes « égoïste », « mauvais », ou pire, vous « oubliez d’où vous venez ».'],
    Q:{t:'Aimer sa famille, ce n’est pas financer leur inaction.',p:'page 10'},
    R:['Il comprend la différence vitale entre l’amour et la soumission financière. Aimer sa famille, c’est devenir tellement solide que l’on pourra, à terme, créer des systèmes — des entreprises, des emplois, des investissements immobiliers — qui les mettront définitivement à l’abri du besoin.',
       'Il applique la règle du masque à oxygène : « mettez votre propre masque avant d’aider les autres, même vos propres enfants ».']},
   {tab:'Conclusion · page 39',run:'Le Capital du Bâtisseur — Conclusion',no:'Conclusion',title:'Le premier jour de l’empire',pgl:'39',pgr:'40',
    L:['Ce document n’a pas été écrit pour vous divertir. Il n’a pas été conçu pour vous donner de l’espoir ou vous faire passer le temps dans les embouteillages. Il a été forgé pour être un électrochoc.',
       'Plus vous attendez pour passer à l’action après avoir pris une décision, plus la probabilité que vous agissiez un jour s’effondre vers zéro.'],
    Q:{t:'Lire cent pages sur la construction ne posera jamais une seule brique. L’encre est sèche. C’est à toi de faire couler le ciment.',p:'page 39'},
    R:['Demain matin, rendez-vous sur votre application financière. Programmez un virement automatique de dix pour cent de vos revenus vers un compte auquel vous n’avez pas accès facilement avec une carte bancaire.',
       'L’objectif n’est pas le montant, c’est de graver au fer rouge la discipline du Paiement à Soi-Même en Premier.']}],
  toc:[
   {n:'I',t:'La Défense',s:'Boucher les trous du seau. Il est inutile d’augmenter la pression de l’eau si le réservoir fuit de toutes parts.',ch:[
     {n:'1',t:'Le suicide du paraître',d:'L’obsession du statut social, l’illusion de la richesse visible.',p:'5'},
     {n:'2',t:'La taxe du sang',d:'L’art de sauver sa famille en lui disant non. Aimer sans financer la paresse.',p:'9'},
     {n:'3',t:'La dette et l’esclavage volontaire',d:'Pourquoi le crédit à la consommation est la prison dorée du siècle.',p:'13'}]},
   {n:'II',t:'L’Offensive',s:'La mécanique de l’argent. Une forteresse étanche ne sert à rien si elle reste vide.',ch:[
     {n:'4',t:'L’actif et le passif',d:'La distinction vitale qui sépare les rois des esclaves.',p:'18'},
     {n:'5',t:'Le mythe du petit salaire',d:'La loi de Parkinson et le seau percé. Épargner dix pour cent, même au minimum.',p:'22'},
     {n:'6',t:'Décorréler le temps et l’argent',d:'L’évasion du salariat par l’effet de levier.',p:'26'}]},
   {n:'III',t:'L’Armure',s:'Protéger son édifice et assumer sa valeur.',ch:[
     {n:'7',t:'La brutalité du marché',d:'Pourquoi l’eau est gratuite et le diamant hors de prix.',p:'31'},
     {n:'8',t:'L’isolement stratégique',d:'Survivre au panier de crabes. S’élever implique souvent de changer d’entourage.',p:'35'}]}],
  end:{t:'Conclusion — Le premier jour de l’empire',p:'39',d:'Le plan d’action pour les 48 prochaines heures : le garrot, la fondation, la première brique.'},
  is:['Un livre d’éducation financière qui part de ton mois réel : ce qui rentre, ce qui sort, ce qu’il faut protéger.',
      'Quatorze cas réels, de Douala à Kinshasa : le cadre qui s’endette pour paraître, la sœur qui paie la taxe du sang, le rentier parti d’un seul actif.',
      'Un ordre de mission daté pour les 48 heures qui suivent la dernière page.'],
  isnt:['Pas un conseil en investissement personnalisé : l’avertissement figure en tête du livre, et il est tenu jusqu’au bout.',
        'Pas une promesse de revenus. Aucun chiffre de gain n’est annoncé, nulle part.',
        'Pas une méthode qui marche sans toi : le livre donne l’ordre, le ciment reste à couler.']},
 code:{
  sub:'Sept principes pour penser et agir en leader, pas en suiveur.',
  unit:'principes',
  meta:[{n:'7',l:'principes'},{n:'24',l:'pages'},{n:'2025',l:'édition'}],
  epi:{t:'Ce livre n’aurait jamais dû exister.',p:'Avant-propos, page 4'},
  leaves:[
   {tab:'Principe 1 · page 8',run:'Le Code du Bâtisseur — Principe 1',no:'Principe 1',title:'La responsabilité radicale',pgl:'8',pgr:'9',
    L:['La plupart des gens passent leur vie à regarder le ciel, maudissant la pluie. Ils accusent le mauvais temps pour justifier leur immobilité. « Il pleut, donc je ne peux pas sortir. » « La route est boueuse, donc je ne peux pas avancer. »',
       'Ils attendent que le soleil de la « chance » ou du « bon moment » veuille bien se lever pour eux. En attendant, ils subissent.'],
    Q:{t:'Tu ne peux pas contrôler la pluie, mais tu peux toujours choisir de prendre un parapluie.',p:'page 8'},
    R:['C’est l’état d’esprit de la victime. La victime donne le contrôle de sa vie à des forces extérieures.',
       'Chaque fois que tu te surprends à blâmer une force extérieure, pose-toi la seule question qui compte : « Et moi, qu’est-ce que je peux faire ? »']},
   {tab:'Principe 3 · page 12',run:'Le Code du Bâtisseur — Principe 3',no:'Principe 3',title:'La discipline comme système',pgl:'12',pgr:'13',
    L:['Le premier pas est un acte de courage. Le millième pas est un acte de discipline.',
       'La motivation, comme nous l’avons souvent répété, est une émotion. C’est un visiteur passager, beau mais peu fiable.'],
    Q:{t:'La motivation, c’est pour les beaux jours. La discipline, c’est pour tous les jours.',p:'page 12'},
    R:['Ne vous demandez plus : « Quelle est l’action qui me fera atteindre mon but ? » Demandez-vous : « Quelle est l’action qui va prouver, aujourd’hui, que je suis le type de personne que je veux devenir ? »',
       'Aller à la salle de sport, c’est voter pour l’identité de « quelqu’un de discipliné ». Lire dix pages, c’est voter pour l’identité de « quelqu’un qui apprend constamment ».']},
   {tab:'Conclusion · page 22',run:'Le Code du Bâtisseur — Conclusion',no:'Conclusion',title:'Le chantier ne finit jamais',pgl:'22',pgr:'23',
    L:['Vous voici arrivé à la fin de ce petit livre, mais, et c’est là le secret, au véritable commencement de votre travail.',
       'Car le Code du Bâtisseur n’est pas un ensemble de vérités à mémoriser, mais une philosophie à incarner. C’est une pratique quotidienne.'],
    Q:{t:'Si vous le refermez en pensant « je sais », alors ce livre aura été un échec. Si vous le refermez en pensant « je fais », alors sa mission est accomplie.',p:'page 22'},
    R:['Posez une brique. Puis une autre. Échouez. Relevez-vous. Continuez.',
       'Ne construisez pas pour l’approbation, pas pour la richesse, pas pour la sécurité. Construisez parce que c’est pour cela que vous êtes fait.']}],
  toc:[
   {n:'I',t:'Avant le code',s:'L’avant-propos et l’introduction : pourquoi ce livre, et comment devenir architecte de sa propre vie.',ch:[
     {n:'·',t:'Avant-propos — Pourquoi ce Code ?',d:'« Ce livre n’aurait jamais dû exister. »',p:'4'},
     {n:'·',t:'Introduction — Devenir un architecte',d:'Votre vie est déjà en construction. La question est : comment ?',p:'6'}]},
   {n:'II',t:'Les sept principes',s:'Sept outils, un par jour. Chacun s’ouvre sur une phrase et se referme sur une action.',ch:[
     {n:'1',t:'La responsabilité radicale',d:'Ton pouvoir commence là où tes excuses s’arrêtent.',p:'8'},
     {n:'2',t:'L’action imparfaite',d:'L’action, même désordonnée, triomphe de l’inaction parfaite.',p:'10'},
     {n:'3',t:'La discipline comme système',d:'Construire le moteur qui fonctionne quand les émotions sont à plat.',p:'12'},
     {n:'4',t:'La sagesse de l’anticonformisme',d:'Écouter sa boussole plutôt que le bruit de la foule.',p:'14'},
     {n:'5',t:'La vision à long terme',d:'Équilibrer les besoins du présent et la construction de son héritage.',p:'16'},
     {n:'6',t:'L’application comme pouvoir',d:'Transformer l’information en compétence, le savoir en sagesse.',p:'18'},
     {n:'7',t:'La mentalité d’abondance',d:'La paix intérieure comme fondation de toute réussite extérieure.',p:'20'}]}],
  end:{t:'Conclusion — Le chantier ne finit jamais',p:'22',d:'Remerciements, page 23. Puis « Au travail, Bâtisseur. »'},
  is:['Sept principes, vingt-quatre pages. Chacun tient sur une page et finit par une action.',
      'Le texte écrit pour la communauté Kheops Set Motivation, ton direct, sans jargon.',
      'Les phrases d’ouverture que tu peux relire seul, sans le reste du livre.'],
  isnt:['Pas un recueil de citations à afficher : chaque principe réclame un geste dans la journée.',
        'Pas une promesse de résultat en sept jours : le livre parle de système, pas de miracle.',
        'Pas un livre à lire une fois. « C’est un plan que l’on exécute », page 5.']},
 protocole:{
  sub:'Outil de haute qualité pour bâtisseurs épuisés.',
  unit:'étapes',
  meta:[{n:'3',l:'étapes'},{n:'6',l:'pages'},{n:'1',l:'soirée'}],
  epi:{t:'On ne guérit pas dans l’environnement qui nous a rendu malade.',p:'Page 1'},
  leaves:[
   {tab:'La réalité froide · page 1',run:'Le Protocole d’Isolation — La réalité froide',no:'Ouverture',title:'La réalité froide',pgl:'1',pgr:'1',
    L:['Vous rentrez le soir et vous êtes vide. Ce n’est pas le travail qui vous a épuisé. C’est la complaisance.',
       'Chaque « Oui » dit par politesse à une personne toxique est un coup de poignard porté à votre propre avenir.'],
    Q:{t:'Vous ne pourrez jamais construire une vie d’exception entouré de gens qui glorifient la médiocrité.',p:'page 1'},
    R:['Le temps de la diplomatie sociale est terminé. Place au nettoyage.',
       'Ceci n’est pas un exercice de réflexion. C’est une purge en 3 étapes.']},
   {tab:'Étape 2 · page 3',run:'Le Protocole d’Isolation — Étape 2',no:'Étape 2',title:'La quarantaine relationnelle',pgl:'3',pgr:'3',
    L:['Identifier le poison n’est que la moitié du travail. Cesser de le boire exige une action concrète et impitoyable.',
       'Ne tentez pas de changer ou d’éduquer les Vampires ou les Ancres identifiés. C’est l’erreur du sauveur amateur.'],
    Q:{t:'Le « Non » toxique justifie, supplie et donne des excuses. Le « Non de Bâtisseur » est sec, net, froid, et assumé sans pitié pour l’inconfort qu’il va générer.',p:'page 3'},
    R:['« Ce n’est pas possible, c’est en dehors de mon radar. »',
       'Le silence armé : un message d’angoisse n’est lu et répondu que 8 à 24 heures après. Ne cherchez pas un prétexte. Contentez-vous d’apparaître indisponible et détaché.']},
   {tab:'Le pacte · page 5',run:'Le Protocole d’Isolation — Le cercle restreint',no:'Le pacte',title:'L’affirmation d’étanchéité',pgl:'5',pgr:'5',
    L:['Imprimez-le. Lisez. Intériorisez le fait brutal : votre sang ne désire plus un terrain médiocre, une présence stérile et un divertissement abrutissant.',
       'L’isolement ne suffit pas. Le Bâtisseur isole les poisons pour construire un asile inviolable qui puisse héberger ceux dignes d’apporter la lumière.'],
    Q:{t:'Je réalise aujourd’hui tout le temps et l’énergie que j’ai gaspillés à ne rien bâtir pour moi, juste pour faire plaisir à des gens immobiles et paresseux.',p:'page 5'},
    R:['La règle des solutions : avec eux, la conversation est toujours « comment on va réussir à faire ça ? ».',
       'La preuve par les actes : ce qu’ils disent, ils le font. S’ils font une promesse, c’est comme si le mur était déjà construit.']}],
  toc:[
   {n:'I',t:'La purge en trois étapes',s:'Une soirée, un papier, un stylo. Aucune étape ne se saute.',ch:[
     {n:'1',t:'L’audit impitoyable du cercle',d:'Les dix personnes que tu vois le plus, et les trois archétypes de vampires.',p:'2'},
     {n:'2',t:'La quarantaine relationnelle',d:'L’art du non : la phrase sèche, le silence armé, l’indisponibilité.',p:'3'},
     {n:'3',t:'L’aseptisation digitale et locale',d:'Les fils d’actualité, les comptes à retirer, les nouvelles à couper.',p:'4'}]},
   {n:'II',t:'Après la purge',s:'Se vider pour mieux se remplir : le cercle restreint et le pacte signé.',ch:[
     {n:'·',t:'Le cercle restreint',d:'Trois invariants : la règle des solutions, la preuve par les actes, le choc de la vérité.',p:'5'},
     {n:'·',t:'L’affirmation d’étanchéité',d:'Le pacte à imprimer, à lire et à signer.',p:'5'}]}],
  end:{t:'Ce que le Protocole n’est pas',p:'1',d:'« Ce n’est pas un exercice de réflexion. C’est une purge en 3 étapes. »'},
  is:['Trois étapes, six pages, une soirée. Un papier et un stylo, rien d’autre.',
      'Les trois archétypes qui vident un entourage, décrits sans détour : le vampire financier, l’ancre, l’éponge à drames.',
      'Le « Non de Bâtisseur », mot pour mot, avec les réponses à recopier.'],
  isnt:['Pas un soin, ni un accompagnement psychologique. Si une situation te met en danger, parles-en à quelqu’un.',
        'Pas un guide de productivité de plus : il ne parle que d’une chose, ton énergie.',
        'Pas payant. Il est offert en entier, sans carte et sans compte.']}
};
/* ---- v69 : ce que le livre demande de faire, recopié avec sa page ---- */
const PAGES={capital:49,code:24,protocole:6};
const BIGWORD={capital:'48 heures',code:'Le chantier',protocole:'La purge'};
const ACTIONS={
 capital:[
  {t:'Le Garrot — ce soir, avant de dormir',p:'page 39',
   q:'« Ouvrez votre téléphone ou votre application bancaire. Identifiez une seule dépense de paraître ou un abonnement inutile que vous comptiez faire ou renouveler cette semaine. Annulez-le immédiatement. »'},
  {t:'La Fondation — demain matin, à la première heure',p:'page 40',
   q:'« Programmez un virement automatique de dix pour cent de vos revenus actuels vers un compte auquel vous n’avez pas accès facilement avec une carte bancaire. »'},
  {t:'La Première Brique — demain soir, de 20 h à 22 h',p:'page 40',
   q:'« Téléphone en mode avion. Porte fermée. Vous allez consacrer ces deux heures à votre Capital Immatériel. »'}],
 code:[
  {t:'La question qui reste',p:'page 8',
   q:'« Chaque fois que tu te surprends à blâmer une force extérieure, pose-toi la seule question qui compte : “Et moi, qu’est-ce que je peux faire ?” »'},
  {t:'Le vote du jour',p:'page 12',
   q:'« Aller à la salle de sport, c’est voter pour l’identité de “quelqu’un de discipliné”. Lire dix pages, c’est voter pour l’identité de “quelqu’un qui apprend constamment”. »'},
  {t:'Une brique par jour',p:'page 22',
   q:'« Posez une brique. Puis une autre. Échouez. Relevez-vous. Continuez. »'}],
 protocole:[
  {t:'Le Non de Bâtisseur',p:'page 3',
   q:'« Ce n’est pas possible, c’est en dehors de mon radar. » « Non, je consacre toute mon énergie à mon projet A et mon temps libre B. Plus d’exceptions. »'},
  {t:'Le silence armé',p:'page 3',
   q:'« Un message d’angoisse n’est lu et répondu que 8 à 24 heures après. Ne cherchez pas un prétexte. Contentez-vous d’apparaître inaccessible et dé-passionné. »'},
  {t:'Le pacte, imprimé et signé',p:'page 5',
   q:'« Imprimez-le. Lisez. Intériorisez le fait brutal : votre sang ne désire plus un terrain médiocre, une présence stérile et un divertissement abrutissant. »'}]};

function numWord(n){
  const w={1:'Un',2:'Deux',3:'Trois',4:'Quatre',5:'Cinq',6:'Six',7:'Sept',8:'Huit',9:'Neuf',10:'Dix',11:'Onze',12:'Douze'};
  const k=w[String(n)];return k?k:n;
}
function product(){
  const b=books.find(x=>x.id===id);if(!b)return notfound();
  const d=LEAF[b.id]||LEAF.capital,free=!b.price;
  const buy=payUrl(b);
  const cta=free?'Télécharger gratuitement':'Commander le livre';
  const short=free?'Télécharger':'Commander';
  const others=books.filter(x=>x.id!==b.id);
  const amount=free?`<b class="pd-free">Gratuit</b>`:`<b class="price-num" data-xaf="${b.price}">${fmtPrice(b.price)}</b><span class="price-cur">FCFA</span>`;
  const L=d.leaves,acts=ACTIONS[b.id]||ACTIONS.capital;
  const extra={capital:{n:'14',l:'cas réels'},code:{n:'1',l:'principe par jour'},protocole:{n:'3',l:'archétypes'}}[b.id]||{n:'3',l:'guides'};
  const rel=faq.filter(f=>!f.cta||f.cta===b.id).slice(0,6);
  const smCards=d.toc.flatMap(p=>p.ch.map(ch=>`<div class="sm-card"><div class="sm-card-top"><span class="sm-card-k">${ch.n==='·'?'Partie '+p.n:'Chapitre '+ch.n}</span><span class="sm-card-p">page ${ch.p}</span></div><h3>${ch.t}</h3><p class="sm-card-d">${ch.d||''}</p><span class="sm-card-part"><b>${p.n}</b> ${p.t}</span></div>`)).join('');
  document.title=b.title+' — Kheops Set';
  document.body.classList.add('pd-page');
  return `<section class="pd-hero">
    <div class="pd-sky" aria-hidden="true"><span class="pd-cloud c1">${ic('cloud')}</span><span class="pd-cloud c2">${ic('cloud')}</span></div>
    <div class="pd-hero-in">
      <a class="pd-back" href="${url('boutique')}">${ic('arrowL')} Les trois guides</a>
      <div class="pd-copy">
        <span class="pd-kick"><i aria-hidden="true"></i>${b.theme}</span>
        <h1>${b.title}</h1>
        <p class="pd-sub">${d.sub}</p>
        <div class="pd-buyrow">
          <div class="pd-amount">${amount}<small>${free?'Sans carte, sans compte':'Paiement unique'}</small></div>
          <a class="pill gold" href="${buy}">${cta} ${ic('arrowUR')}</a>
        </div>
        <p class="pd-fine">PDF · téléphone, tablette, ordinateur · lien envoyé tout de suite</p>
      </div>
      <div class="pd-art">
        <div class="pd-plate">
          <div class="book3d"><div class="book3d-in"><span class="book3d-pages" aria-hidden="true"></span><div class="book3d-front"><img src="${HI_COVER[b.id]}" alt="Couverture — ${b.title}" loading="eager"></div></div><span class="book3d-shadow" aria-hidden="true"></span></div>
          <span class="pd-stamp">${free?'Offert':'Édition 2026'}</span>
        </div>
      </div>
    </div>
  </section>

  <section class="pd-facts">
    <ul>${d.meta.map(m=>`<li><b>${m.n}</b><span>${m.l}</span></li>`).join('')}<li><b>${extra.n}</b><span>${extra.l}</span></li></ul>
  </section>

  <section class="pd-sec pd-plan">
    <div class="pd-head">
      <span class="eyebrow">Le sommaire</span>
      <h2>Ce que tu vas trouver.</h2>
      <p>Un chapitre par carte, dans l’ordre du fichier. Survole pour arrêter le défilement.</p>
    </div>
    <div class="pd-sm-band" data-band>
      <div class="pd-sm-scene" data-band-scene aria-hidden="true"></div>
      <div class="pd-sm-src" data-band-src hidden aria-hidden="true">${smCards}</div>
    </div>
    <ul class="sr-only">${d.toc.map(p=>`<li>Partie ${p.n} — ${p.t}<ul>${p.ch.map(ch=>`<li>${ch.n==='·'?'':'Chapitre '+ch.n+' — '}${ch.t}, page ${ch.p}</li>`).join('')}</ul></li>`).join('')}</ul>
  </section>

  <section class="ln-scene" data-pin="deck" aria-label="Feuilleter — trois pages du livre">
    <div class="ln-track">
      <div class="ln-stage ln-stage--deck">
        <div class="ln-wrap">
          <header class="ln-side">
            <span class="eyebrow">Feuilleter</span>
            <h2>Trois pages,<br>telles quelles.</h2>
            <ol class="ln-list">
              ${L.map((l,i)=>`<li class="ln-li${i===0?' is-on':''}" data-li="${i}"><span class="ln-li-n">0${i+1}</span><span class="ln-li-t">${l.no}</span><span class="ln-li-p">page ${l.pgl}</span></li>`).join('')}
            </ol>
            <p class="ln-side-note">Aucune phrase réécrite : le texte du fichier, remis en page.</p>
          </header>
          <div class="ln-deck">
            <span class="ln-rail" aria-hidden="true"><i></i>${b.title} · extraits</span>
            ${L.map((l,i)=>`<article class="ln-sheet" data-item>
              <div class="ln-sheet-box">
              <div class="ln-pages" aria-hidden="true"><i style="--k:1"></i><i style="--k:2"></i></div>
              <div class="ln-sheet-in">
                <div class="ln-sheet-head"><span>${b.title}</span><span>${l.no}</span></div>
                <h3>${l.title}</h3>
                <p class="pd-drop">${l.L[0]}</p>
                <p>${l.L[1]}</p>
                <blockquote><p>${l.Q.t}</p><cite>${l.Q.p}</cite></blockquote>
                <div class="ln-sheet-foot"><span>${l.run}</span><b>${l.pgl}</b></div>
              </div>
              </div>
            </article>`).join('')}
            <div class="ln-bar" aria-hidden="true"><i></i></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="ln-scene ln-scene--ink" data-pin="steps" data-nav-dark aria-label="Après la dernière page — ce qu’il reste à faire">
    <div class="ln-track">
      <div class="ln-stage ln-stage--steps">
        <span class="ln-bigword" aria-hidden="true">${BIGWORD[b.id]||BIGWORD.capital}</span>
        <header class="ln-steps-head">
          <span class="eyebrow">Après la dernière page</span>
          <h2>Ce qu’il te reste à faire.</h2>
        </header>
        <div class="ln-steps">
          ${acts.map((a,i)=>`<article class="ln-step" data-item>
            <div class="ln-step-main">
              <span class="ln-step-n" aria-hidden="true">0${i+1}</span>
              <h3>${a.t}</h3>
              <p>${a.q}</p>
              <span class="ln-step-p">${a.p}</span>
            </div>
            <b class="ln-step-folio" aria-hidden="true">${a.p.replace(/[^0-9]/g,'')}</b>
          </article>`).join('')}
        </div>
        <div class="ln-dots" aria-hidden="true">${acts.map((a,i)=>`<i class="${i===0?'is-on':''}" data-dot="${i}"></i>`).join('')}</div>
        <div class="ln-bar ln-bar--ink" aria-hidden="true"><i></i></div>
      </div>
    </div>
    <div class="ln-cta">
      <div class="ln-cta-in">
        <div class="ln-cta-txt">
          <b>${free?'Le Protocole entier, '+PAGES[b.id]+' pages.':'Le livre entier, '+PAGES[b.id]+' pages.'}</b>
          <span>${free?'Offert, sans carte et sans compte.':'Paiement unique. Lien envoyé tout de suite.'}</span>
        </div>
        <div class="ln-cta-buy"><span class="ln-cta-price">${amount}</span><a class="pill gold" href="${buy}">${cta} ${ic('arrowUR')}</a></div>
      </div>
    </div>
  </section>

  <section class="pd-sec pd-verdict">
    <div class="pd-head">
      <span class="eyebrow">Avant d’acheter</span>
      <h2>Ce que ce livre est.<br>Et ce qu’il n’est pas.</h2>
    </div>
    <div class="pd-v-panel">
      <div class="pd-v-side">
        <span class="pd-v-label"><span class="pd-v-badge" aria-hidden="true">${ic('check')}</span>Ce qu’il est</span>
        <ol>${d.is.map((t,i)=>`<li><span class="pd-v-n">0${i+1}</span><p>${t}</p></li>`).join('')}</ol>
      </div>
      <div class="pd-v-side pd-v-not">
        <span class="pd-v-label"><span class="pd-v-badge is-ring" aria-hidden="true"></span>Ce qu’il n’est pas</span>
        <ol>${d.isnt.map((t,i)=>`<li><span class="pd-v-n">0${i+1}</span><p>${t}</p></li>`).join('')}</ol>
      </div>
    </div>
  </section>

  <section class="pd-sec pd-ask">
    <div class="pd-head">
      <span class="eyebrow">Questions</span>
      <h2>Ce qu’on nous demande.</h2>
      <p>Une question qui n’est pas là ? <a href="${url('contact')}">Écris-nous.</a></p>
    </div>
    <div class="faq-list pd-faq">
      ${rel.map((f,i)=>`<div class="faq-item${i===0?' is-open':''}"><button class="faq-q" type="button" aria-expanded="${i===0?'true':'false'}" aria-controls="pdfaq-a-${i}" id="pdfaq-q-${i}"><span>${f.q.replace(/ ([?!:;])/g,'&nbsp;$1')}</span><span class="faq-plus" aria-hidden="true">${ic('plus')}</span></button><div class="faq-a" id="pdfaq-a-${i}" role="region" aria-labelledby="pdfaq-q-${i}"><div class="faq-a-inner"><div class="faq-a-pad"><p>${f.a.replace(/ ([?!:;])/g,'&nbsp;$1')}</p></div></div></div></div>`).join('')}
    </div>
  </section>

  <section class="pd-order">
    <div class="pd-coupon">
      <div class="pd-coupon-top"><span>Bon de commande</span><div class="pd-coupon-price">${amount}<small>${free?'Gratuit':'Paiement unique'}</small></div></div>
      <h2>${b.title}</h2>
      <p class="pd-coupon-sub">${d.sub}</p>
      <a class="pill gold pd-cta" href="${buy}">${cta} ${ic('arrowUR')}</a>
      <ul class="pd-conds">
        <li><b>Format</b><span>PDF — téléphone, tablette, ordinateur</span></li>
        <li><b>Paiement</b><span>Chariow — mobile money, carte bancaire</span></li>
        <li><b>Livraison</b><span>Lien de téléchargement immédiat</span></li>
        <li><b>Licence</b><span>Personnelle, à vie, sans abonnement</span></li>
      </ul>
      <p class="pd-legal">Ce guide est éducatif. Il ne promet pas de revenus et ne remplace pas un conseil financier personnalisé.</p>
    </div>
  </section>

  <section class="pd-more">
    <div class="pd-more-panel">
      <span class="pd-more-glow" aria-hidden="true"></span>
      <div class="pd-more-in">
        <span class="eyebrow">La bibliothèque</span>
        <h2>Ça pourrait t’intéresser.</h2>
        <p>Deux autres guides, chacun sur son sujet. Ils se lisent seuls, dans n’importe quel ordre.</p>
        <div class="pd-more-grid">
          ${others.map(o=>`<a class="pd-more-card" href="${bookUrl(o)}">
            <span class="pd-more-stage"><div class="book3d"><div class="book3d-in"><span class="book3d-pages" aria-hidden="true"></span><div class="book3d-front"><img src="${HI_COVER[o.id]}" alt="Couverture — ${o.title}" loading="lazy"></div></div><span class="book3d-shadow" aria-hidden="true"></span></div></span>
            <strong>${o.title}</strong>
            <span class="pd-more-price price" data-xaf="${o.price}">${o.price?fmtPrice(o.price)+' FCFA':'Gratuit'}</span>
          </a>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <div class="pd-sticky">
    <div class="pd-sticky-in">
      <div class="pd-sticky-txt"><strong>${b.title}</strong><small>${free?'Gratuit · PDF':fmtPrice(b.price)+' FCFA · PDF'}</small></div>
      <a class="pill gold" href="${buy}">${short} ${ic('arrowUR')}</a>
    </div>
  </div>`;
}

function community(){
  const wa=social[3].url;
  return `<section class="cm-hero">
    <div class="cm-hero-copy">
      <span class="cm-kicker"><i aria-hidden="true"></i>La communauté</span>
      <h1>On avance mieux<br>ensemble.</h1>
      <p>Retrouve Kheops Set là où tu passes déjà : chaque jour, une idée courte pour avancer, et les nouveaux guides en premier.</p>
    </div>
    <div class="cm-hero-art">
      <div class="cm-demo" aria-hidden="true">
        <div class="cm-demo-bar"><i></i><i></i><i></i><span><b>kheops.set</b> · communauté</span></div>
        <div class="cm-demo-list">
          ${social.map(s=>{const wa=s.name.includes('WhatsApp');return `<div class="cm-demo-row" data-done="${wa?'Rejoint : groupe WhatsApp':'Abonné : '+s.name}">
            <span class="cm-demo-ico">${s.icon}</span>
            <span class="cm-demo-name">${s.name}</span>
            <span class="cm-demo-btn"><b class="cm-demo-do">${wa?'Rejoindre':'S’abonner'}</b><b class="cm-demo-ok">${wa?'Rejoint':'Abonné'} ${ic('check')}</b></span>
          </div>`}).join('')}
        </div>
        <div class="cm-demo-foot"><i class="cm-demo-dot"></i><span class="cm-demo-log">Un clic, et c’est fait.</span></div>
        <span class="cm-cursor"><i class="cm-ripple"></i><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3 2.6l16.2 6.6-7.1 1.9-2 7.1L3 2.6Z" fill="#171817" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg></span>
      </div>
    </div>  </section>

  <section class="cm-places">
    <div class="cm-head">
      <span class="eyebrow">Les quatre rendez-vous</span>
      <h2>Choisis où tu veux nous suivre.</h2>
      <p>Le même fond, quatre formats. Tu peux tout suivre, ou juste celui qui te correspond.</p>
    </div>
    <div class="cm-grid">
      ${social.map((s,i)=>`<a class="cm-cell" href="${s.url}" target="_blank" rel="noopener">
        <span class="cm-no">0${i+1}</span>
        <span class="cm-ico ${s.color}">${s.icon}</span>
        <h3>${s.name}</h3>
        <p>${s.caption}</p>
        <span class="cm-go">${s.name.includes('WhatsApp')?'Demander à rejoindre':'Nous suivre'} ${ic('arrowUR')}</span>
      </a>`).join('')}
    </div>
  </section>`;
}
function about(){
  const stats=[
    {n:'3',t:'Guides, et pas un de plus.'},
    {n:'4',t:'Réseaux où nous suivre.'},
    {n:'1',t:'Idée par jour, sans exception.'},
    {n:'0',t:'Visage à montrer.'}
  ];
  const rows=[
    {eyebrow:'L’idée',h:'Une phrase,<br>puis un carnet.',
     p:'Tout a commencé par une phrase écrite un soir — « je veux changer de vie » — et rien pour la mettre en pratique. Alors on a écrit la méthode qu’on aurait voulu recevoir.',
     checks:['Des principes courts, applicables le jour même.','Un ton direct, sans jargon et sans promesse de revenus.','Trois guides, parce qu’au-delà on ne les lit pas.'],
     link:{t:'Voir les guides',href:url('boutique')},
     art:`<div class="ab-glass"><span class="ab-glass-tag">Le soir</span><p>« Je veux changer de vie <s>un jour</s>, <s>quand j’aurai le temps</s>. »</p></div>
       <span class="ab-chip-arrow" aria-hidden="true">${ic('arrowR')}</span>
       <div class="ab-glass is-strong"><span class="ab-glass-tag">Le lendemain</span><p>Trois guides. Une méthode. <b>Une action par jour.</b></p></div>`,
     flip:false},
    {eyebrow:'Les guides',h:'Trois portes,<br>le même chantier.',
     p:'Chaque guide prend un sujet et le traite jusqu’au bout : l’argent et l’entourage, la discipline et la décision, le silence et le travail profond.',
     checks:['Le Capital du Bâtisseur — reprendre le contrôle.','Le Code du Bâtisseur — sept principes pour décider.','Le Protocole d’Isolation — travailler sans bruit.'],
     link:{t:'Tous les guides',href:url('boutique')},
     art:books.map(b=>`<a class="ab-mini" href="${bookUrl(b)}"><img src="${b.image}" alt="" loading="lazy"><span><b>${b.title}</b><i>${b.theme}</i></span></a>`).join(''),
     flip:true},
    {eyebrow:'Le visage',h:'Une silhouette,<br>pas un visage.',
     p:'Kheops Set n’a pas de photo de profil. À la place, une mascotte : une pierre taillée, deux yeux, et rien d’autre.',
     more:'Ce n’est pas une coquetterie. Ce que tu dois retenir, c’est l’idée — pas celui qui l’a écrite. Le jour où tu n’as plus besoin des guides, la mascotte s’efface et il reste ce que tu as construit.',
     note:'Anonyme, mais pas absent : on répond à chaque message.',
     art:`<div class="ab-mascot"><img src="${COVERS.mascot}" alt="La mascotte Kheops Set : une pierre taillée avec deux yeux"></div>`,
     flip:false}
  ];
  const cards=[
    {icon:ic('spark'),t:'Une idée par jour',p:'Sur Facebook et Instagram, une phrase courte à appliquer tout de suite.'},
    {icon:ic('whatsapp'),t:'Le canal WhatsApp',p:'Les nouveaux guides en premier, et les questions posées sans détour.'},
    {icon:ic('book'),t:'La relecture',p:'Chaque guide est repris, corrigé, rallongé quand il le faut.'}
  ];
  return secHero({
    kick:'Notre histoire',
    title:'Les idées avant<br>le visage.',
    lead:'Kheops Set est un auteur anonyme. Pas de nom, pas de photo : des idées, trois guides, et un chantier qui avance.',
    scene:'histoire',
    url:'kheopsset.com/notre-histoire'
  })+`

  <section class="ab-stats-wrap">
    <div class="ab-stats">${stats.map(s=>`<div><b>${s.n}</b><span>${s.t}</span></div>`).join('')}</div>
  </section>

  ${rows.map(r=>`<section class="ab-row${r.flip?' is-flip':''}">
    <div class="ab-copy">
      <span class="eyebrow">${r.eyebrow}</span>
      <h2>${r.h}</h2>
      <p>${r.p}</p>
      ${r.more?`<p>${r.more}</p>`:''}
      ${r.checks?`<ul class="ab-checks">${r.checks.map(c=>`<li><i aria-hidden="true">${ic('check')}</i><span>${c}</span></li>`).join('')}</ul>`:''}
      ${r.note?`<small class="ab-note">${r.note}</small>`:''}
      ${r.link?`<a class="ab-link" href="${r.link.href}">${r.link.t} ${ic('arrowR')}</a>`:''}
    </div>
    <div class="ab-panel"><div class="ab-panel-in">${r.art}</div></div>
  </section>`).join('')}

  <section class="ab-grid-wrap">
    <div class="ab-grid-head">
      <span class="eyebrow">Aujourd’hui</span>
      <h2>Le chantier continue dehors.</h2>
    </div>
    <div class="ab-cards">${cards.map(c=>`<article class="ab-card"><span class="ab-card-ico">${c.icon}</span><h3>${c.t}</h3><p>${c.p}</p></article>`).join('')}</div>
  </section>

  <section class="ab-close">
    <h2>Le reste, c’est toi<br>qui l’écris.</h2>
    <p>Commence par le guide gratuit. Tu verras bien ensuite.</p>
    <div class="ab-close-links"><a class="pill dark" href="${url('boutique')}">Découvrir les guides ${ic('arrowUR')}</a><a class="pill light" href="${url('contact')}">Nous écrire</a></div>
  </section>`;
}
function contact(){
  const wa='https://wa.me/237654172703?text=Bonjour%20Kheops%20Set%2C%20j%E2%80%99ai%20une%20question.';
  const canal='https://whatsapp.com/channel/0029Vb74oCJ8kyyJA7NS151K';
  const cards=[
    {icon:ic('whatsapp'),t:'WhatsApp',d:'Le plus direct, pour une question courte.',v:'+237 654 172 703',href:wa},
    {icon:ic('mail'),t:'Email',d:'La même boîte que le formulaire, si tu préfères écrire depuis la tienne.',v:'kheopset@gmail.com',href:'mailto:kheopset@gmail.com'}
  ];
  const fields=[
    {f:'nom',label:'Ton nom',text:'Awa Diallo'},
    {f:'mail',label:'Ton email',text:'awa.diallo@mail.com'},
    {f:'sujet',label:'Le sujet',text:'Une commande'},
    {f:'msg',label:'Ton message',text:'Bonjour, je n’ai pas reçu le lien du guide après le paiement. Pouvez-vous m’aider ?',wide:true,area:true}
  ];
  return `<section class="ct-hero">
    <span class="ct-kicker"><i aria-hidden="true"></i>Contact</span>
    <h1>Une question ?<br>Parlons-en.</h1>
    <p>Un souci avec un guide, une hésitation avant d’acheter, un avis à partager : le plus simple, c’est encore de nous écrire.</p>
  </section>

  <section class="ct-stage">
    <div class="ct-paper">
      <div class="ct-device ct-browser" aria-hidden="true">
        <div class="ct-chrome"><span></span><span></span><span></span></div>
        <div class="ct-app">
          <div class="ct-app-head">
            <span class="ct-app-t">Écrire à Kheops Set</span>
            <span class="ct-app-s">Réponse sous 24 h</span>
          </div>
          <div class="ct-form">
            ${fields.map(f=>`<div class="ct-field${f.wide?' is-wide':''}" data-f="${f.f}">
              <span class="ct-label">${f.label}</span>
              <span class="ct-input${f.area?' is-area':''}"><span class="ct-typed"></span><i class="ct-caret"></i></span>
            </div>`).join('')}
            <span class="ct-send" data-send>Envoyer le message ${ic('arrowUR')}</span>
          </div>
          <div class="ct-sent">
            <span class="ct-sent-ico">${ic('check')}</span>
            <b>Message envoyé.</b>
            <span>On te répond sous 24 h.</span>
          </div>
        </div>
        <span class="cm-cursor ct-cursor"><i class="cm-ripple"></i><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3 2.6l16.2 6.6-7.1 1.9-2 7.1L3 2.6Z" fill="#171817" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg></span>
      </div>
    </div>
  </section>

  <section class="ct-main">
    <div class="ct-form-card">
      <span class="eyebrow">Le formulaire</span>
      <h2>Écris-nous.</h2>
      <form class="ct-f" novalidate>
        <div class="ct-f-row">
          <label>Ton nom<input type="text" name="nom" autocomplete="name" placeholder="Comment tu t’appelles ?"></label>
          <label>Ton email<input type="email" name="mail" autocomplete="email" placeholder="pour la réponse"></label>
        </div>
        <label>Le sujet
          <select name="sujet">
            <option>Une commande</option>
            <option>Avant d’acheter</option>
            <option>Un avis sur un guide</option>
            <option>Autre chose</option>
          </select>
        </label>
        <label>Ton message<textarea name="msg" rows="5" placeholder="Dis-nous ce qui se passe."></textarea></label>
        <div class="ct-f-piege" aria-hidden="true"><label>Ne pas remplir<input type="text" name="site" tabindex="-1" autocomplete="off"></label></div>
        <button class="pill dark" type="submit">Envoyer le message</button>
        <p class="ct-f-note">Le message arrive directement dans la boîte du tableau de bord. Réponse sous 24 h — et rien n’est publié.</p>
        <p class="ct-f-ok" hidden role="status">Message reçu. On te répond sous 24 h.</p><p class="ct-f-ko" hidden role="alert"></p>
      </form>
    </div>

    <div class="ct-cards">
      ${cards.map(c=>`<div class="ct-card">
        <span class="ct-card-ico">${c.icon}</span>
        <b>${c.t}</b>
        <i>${c.d}</i>
        <a class="ct-card-v" href="${c.href}"${c.href.startsWith('http')?' target="_blank" rel="noopener"':''}>${c.v} ${ic('arrowUR')}</a>
      </div>`).join('')}
    </div>
  </section>
`;
}
function checkout(){
  const b=books.find(x=>x.id===id);
  if(!b)return intro('Oups','Livre introuvable.','Retourne à la boutique pour choisir ton guide.');
  const etat=routes.get('etat');
  const note=etat==='retour'?`<p class="checkout-note" role="status"><b>Paiement transmis à Chariow.</b> La confirmation arrive par email dans les secondes qui suivent ; le PDF part à la même adresse. Rien reçu d'ici une heure ? Écris-nous.</p>`
    :etat==='recu'?`<p class="checkout-note" role="status"><b>Commande confirmée.</b> Le guide est déjà parti sur ton adresse email.</p>`
    :etat==='deja'?`<p class="checkout-note" role="status"><b>Tu possèdes déjà ce guide.</b> Retrouve-le dans ton espace client Chariow, ou écris-nous et on te le renvoie.</p>`:'';
  return `<section class="section checkout"><div><span class="eyebrow">Ta commande</span><h1>Encore un pas<br>et tu y es.</h1><p>Remplis tes informations. Le paiement, si nécessaire, sera traité sur la page sécurisée de Chariow.</p><a href="${bookUrl(b)}">${ic('arrowL')} Retour au guide</a></div><div class="checkout-panel">${note}<div class="checkout-product"><img src="${b.image}" alt=""><div><small>TON GUIDE</small><h3>${b.title}</h3><strong>${price(b)}</strong></div></div><form id="checkout-form" class="co-form" novalidate>
<div class="co-progress" aria-hidden="true"><span id="co-progress-fill"></span></div>
<p class="co-why" id="checkout-why"><span class="co-why-i" aria-hidden="true">${ic('lock')}</span><span><b>Pourquoi ces quatre informations ?</b>Prénom, nom, email et téléphone partent <strong>directement chez Chariow</strong>, notre encaisseur : ils servent à <strong>éditer ton reçu</strong> et à <strong>t'envoyer le PDF</strong>. Rien d'autre n'est demandé, et <strong>aucune donnée de carte</strong> ne passe par ce site.</span></p>
<p class="co-alert" id="checkout-alert" role="alert" hidden></p>
<div class="co-field" data-field="first_name">
<label for="co-first_name">Prénom</label>
<div class="co-in"><input id="co-first_name" name="first_name" autocomplete="given-name" enterkeyhint="next" spellcheck="false" required maxlength="50" aria-describedby="co-first_name-err"><span class="co-mark" aria-hidden="true">${tick()}</span></div>
<p class="co-err" id="co-first_name-err" hidden></p>
</div>
<div class="co-field" data-field="last_name">
<label for="co-last_name">Nom</label>
<div class="co-in"><input id="co-last_name" name="last_name" autocomplete="family-name" enterkeyhint="next" spellcheck="false" required maxlength="50" aria-describedby="co-last_name-err"><span class="co-mark" aria-hidden="true">${tick()}</span></div>
<p class="co-err" id="co-last_name-err" hidden></p>
</div>
<div class="co-field" data-field="email">
<label for="co-email">Adresse email</label>
<div class="co-in"><input id="co-email" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" enterkeyhint="next" required maxlength="254" placeholder="prenom.nom@exemple.com" aria-describedby="co-email-err co-email-suggest"><span class="co-mark" aria-hidden="true">${tick()}</span></div>
<p class="co-err" id="co-email-err" hidden></p>
<p class="co-suggest" id="co-email-suggest" hidden></p>
</div>
<div class="co-field" data-field="phone">
<label for="co-phone">Téléphone (WhatsApp)</label>
<div class="co-in co-in-phone"><select id="co-country" name="country_code" aria-label="Indicatif du pays">${countryOptions()}</select><input id="co-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" enterkeyhint="done" required maxlength="20" placeholder="6 12 34 56 78" aria-describedby="co-phone-err co-phone-hint"><span class="co-mark" aria-hidden="true">${tick()}</span></div>
<p class="co-hint" id="co-phone-hint">${phoneHint('CM')}</p>
<p class="co-err" id="co-phone-err" hidden></p>
</div>
<div class="co-trap" aria-hidden="true"><label for="co-ap_hp">Ne pas remplir<input id="co-ap_hp" name="ap_hp" tabindex="-1" autocomplete="off"></label></div>
<button class="pill gold co-submit" type="submit">${b.price?'Continuer vers le paiement':'Obtenir le guide'}</button>
<p class="co-fine">Le prix final et la devise de débit sont fixés par Chariow au moment du paiement. Les conversions affichées ici sont indicatives.</p>
<p role="status" id="checkout-status" aria-live="polite"></p>
</form></div></section>`;
}
function aide(){
  const wa='https://wa.me/237654172703?text='+encodeURIComponent('Bonjour Kheops Set, j’ai une question sur une commande.');
  const pay=[
    {i:'lock',k:'Le paiement',t:'Chariow',p:'Notre prestataire encaisse la commande sur sa propre page, sécurisée. Aucune donnée de carte ne passe par ce site.'},
    {i:'infinity',k:'La devise',t:'La tienne',p:'Le montant est proposé dans ta devise au moment de payer : francs CFA, euros ou dollars.'},
    {i:'mail',k:'La livraison',t:'Par email',p:'Le PDF part à l’adresse indiquée dès que le paiement est confirmé. Pas de compte, pas de mot de passe.'}
  ];
  const tick=[];
  return secHero({
    kick:'Acheter',
    title:'Deux minutes.<br>Un PDF.',
    lead:'Tu choisis le guide, tu laisses quatre informations, tu paies chez notre prestataire. Le fichier arrive par email — et il reste à toi.',
    scene:'acheter',
    url:'kheopsset.com/comment-acheter'
  })+`

  <section class="tk-sec" id="acheter">
    <div class="tk-head">
      <span class="eyebrow">Le guichet</span>
      <h2>Choisis. Le reste suit.</h2>
      <p>Trois guides, un prix affiché, un bouton. Aucun compte à créer ici, aucune carte enregistrée.</p>
    </div>
    <div class="tk-wrap">
      <div class="tk-switch" role="tablist" aria-label="Choisir un guide">
        ${books.map((b,i)=>`<button type="button" class="tk-btn${i===0?' is-on':''}" role="tab" id="tks-${b.id}" aria-controls="tk-${b.id}" aria-selected="${i===0?'true':'false'}" tabindex="${i===0?'0':'-1'}" data-tk-btn="${i}">
          <span class="tk-btn-n">${b.title}</span>
          <span class="tk-btn-p"><b${b.price?` class="price-num" data-xaf="${b.price}"`:''}>${b.price?fmtPrice(b.price):'Gratuit'}</b>${b.price?'<span class="price-cur">FCFA</span>':''} <i>· ${PAGES[b.id]} pages</i></span>
        </button>`).join('')}
      </div>
      <div class="tk-stage" data-tilt>
        <div class="tk-deck">
          ${books.map((b,i)=>`<article class="tk${i===0?' is-on':''}" role="tabpanel" id="tk-${b.id}" aria-labelledby="tks-${b.id}" data-ticket ${i===0?'':'hidden'}>
            <div class="tk-main">
              <div class="tk-top"><span class="tk-brand">${ic('pyramid')} Kheops Set</span><span class="tk-no">Bon de commande · 0${i+1}</span></div>
              <h3 class="tk-title">${b.title}</h3>
              <p class="tk-sub">${b.theme} · PDF · ${PAGES[b.id]} pages</p>
              <ul class="tk-list">
                <li>${ic('check')}<span>Paiement unique, aucune reconduction</span></li>
                <li>${ic('check')}<span>PDF envoyé par email dès la confirmation</span></li>
                <li>${ic('check')}<span>Le fichier t’appartient : à lire, annoter, imprimer</span></li>
              </ul>
              <div class="tk-foot">
                <div class="tk-amount">${b.price?`<b class="price-num" data-xaf="${b.price}">${fmtPrice(b.price)}</b><span class="price-cur">FCFA</span>`:`<b class="tk-free">Gratuit</b>`}<small>${b.price?'Une seule fois':'Sans carte, sans compte'}</small></div>
                <a class="pill gold tk-cta" href="${payUrl(b)}">${b.price?'Commander':'Télécharger'} ${ic('arrowUR')}</a>
              </div>
            </div>
            <div class="tk-stub">
              <span class="tk-stub-txt">Kheops Set · ${b.theme}</span>
              <span class="tk-bars">${Array.from({length:18},(_,k)=>`<i class="${k%4?'':'is-tall'}"></i>`).join('')}</span>
              <span class="tk-stub-no">0${i+1}</span>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="pay-sec" data-nav-dark>
    <div class="pay-in">
      <div class="pay-head">
        <span class="eyebrow">Le paiement</span>
        <h2>Aucune carte<br>ne passe par ici.</h2>
        <p>Le site ne voit pas ton numéro, il ne le stocke pas et il ne le transmet pas. Il t’envoie sur la page du prestataire, puis il attend la confirmation.</p>
      </div>
      <div class="pay-cards">
        ${pay.map((p,i)=>`<article class="pay-card" style="--i:${i}">
          <span class="pay-ic">${ic(p.i)}</span>
          <span class="pay-k">${p.k}</span>
          <h3>${p.t}</h3>
          <p>${p.p}</p>
        </article>`).join('')}
      </div>
      <p class="pay-fine">${ic('lock')} Le montant exact, et sa devise, s’affichent sur la page de paiement avant de valider.</p>
    </div>
  </section>

  <section class="dev-sec" id="devise">
    <div class="dev-in">
      <div class="dev-copy">
        <span class="eyebrow">Le prix et la devise</span>
        <h2>Le même prix,<br>dans ta monnaie.</h2>
        <p>Les prix de référence sont en francs CFA. Le site convertit l’affichage : c’est une estimation, au taux du jour. Le débit, lui, se fait dans la devise proposée au paiement.</p>
      </div>
      <div class="dev-demo">
        <span class="dev-live"><i aria-hidden="true"></i>Exemple en direct</span>
        <span class="dev-book">Le Capital du Bâtisseur</span>
        <p class="dev-big"><b class="price-num" data-xaf="7990">7 990</b><span class="price-cur">FCFA</span></p>
        <div class="dev-legend" aria-label="Le même prix dans les trois monnaies">
          <span><i>XAF</i><b data-dev-xaf>7 990 FCFA</b></span>
          <span><i>EUR</i><b data-dev-eur>—</b></span>
          <span><i>USD</i><b data-dev-usd>—</b></span>
        </div>
        <p class="dev-note" id="rate-info">Prix en XAF. Conversions indicatives.</p>
      </div>
    </div>
  </section>

  <section class="rc-sec" id="recevoir">
    <div class="rc-in">
      <div class="rc-paper">
        <span class="rc-tag">Ce que tu reçois</span>
        <span class="rc-lines" aria-hidden="true"></span>
        <dl class="rc-list">
          <div><dt>Le guide</dt><dd>Un fichier PDF, lisible sur téléphone, tablette et ordinateur</dd></div>
          <div><dt>La livraison</dt><dd>Par email, dès que le paiement est confirmé</dd></div>
          <div><dt>Ce qu’il faut créer</dt><dd>Rien : ni compte, ni mot de passe, ni application</dd></div>
          <div><dt>Ce que tu gardes</dt><dd>Le fichier, sans limite de durée : à imprimer, annoter, relire</dd></div>
        </dl>
        <div class="rc-stamp" aria-hidden="true">KHEOPS SET</div>
      </div>
      <div class="rc-copy">
        <span class="eyebrow">Après le paiement</span>
        <h2>Le fichier arrive.<br>Rien à installer.</h2>
        <p>Une page de confirmation s’affiche, un email part avec le PDF. Tu peux fermer l’onglet : le lien reste dans ta boîte.</p>
        <ul class="rc-checks">
          <li>${ic('check')}Regarde les indésirables si tu ne vois rien.</li>
          <li>${ic('check')}Rien reçu ? Écris-nous avec le nom de la commande, on renvoie.</li>
          <li>${ic('check')}Le Protocole se télécharge sans passer par le paiement.</li>
        </ul>
        <a class="pill dark" href="${url('boutique')}">Voir les trois guides ${ic('arrowUR')}</a>
      </div>
    </div>
  </section>

  <section class="ask-sec" id="souci">
    <div class="ask-in">
      <div class="ask-head">
        <span class="eyebrow">Un souci ?</span>
        <h2>Écris-nous.<br>C’est nous qui répondons.</h2>
        <p>Une question avant d’acheter, un fichier qui ne s’ouvre pas, un nom mal orthographié sur la commande : les deux adresses ci-dessous tombent au même endroit.</p>
      </div>
      <div class="ask-cards">
        <a class="ask-card" href="${wa}" target="_blank" rel="noopener">
          <span class="ask-ic">${ic('whatsapp')}</span>
          <span class="ask-txt"><b>WhatsApp</b><small>La réponse la plus rapide, du lundi au samedi.</small></span>
          <span class="ask-go">${ic('arrowUR')}</span>
        </a>
        <a class="ask-card" href="mailto:kheopset@gmail.com">
          <span class="ask-ic">${ic('mail')}</span>
          <span class="ask-txt"><b>kheopset@gmail.com</b><small>Pour joindre le reçu ou le nom de la commande.</small></span>
          <span class="ask-go">${ic('arrowUR')}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="lb-cta">
    <div class="lb-cta-card">
      <div class="lb-rings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <img class="lb-cta-mascot" src="./assets/web/mascot-hi.webp" alt="" width="96" height="96" loading="lazy">
      <h2>Commence par le gratuit.</h2>
      <p>Six pages, une soirée, trois étapes. Le Protocole se télécharge sans carte, sans compte et sans passer par le paiement.</p>
      <div class="lb-actions"><a class="pill dark" href="${bookUrl(books.find(b=>b.price===0))}">Télécharger le Protocole ${ic('arrowUR')}</a><a class="pill light" href="${url('boutique')}">Voir les trois guides</a></div>
    </div>
  </section>`;
}

function legal(){
  const wa='https://wa.me/237654172703?text='+encodeURIComponent('Bonjour Kheops Set, j’ai une question sur les mentions légales.');
  const texts=[['mentions','Mentions légales'],['vente','Conditions de vente'],['confidentialite','Confidentialité']];
  const short=[
    'Trois guides au format PDF, et rien d’autre : aucun service, aucune formation, aucun abonnement.',
    'Un paiement unique par guide, sur la page sécurisée de Chariow. Aucune donnée de carte ne passe par ce site.',
    'Le fichier arrive par email dès la confirmation du paiement, et il reste à toi : tu le lis, tu l’annotes, tu l’imprimes.',
    'Quatre informations seulement sont demandées : prénom, nom, adresse email et numéro de téléphone. Ni revendues, ni louées, ni utilisées pour de la publicité.',
    'Une seule adresse pour tout, commandes comprises : kheopset@gmail.com.'
  ];
  return `<nav class="doc-tabs" aria-label="Les textes légaux"><div class="doc-tabs-in">
    ${texts.map(([h,l],i)=>`<a href="#${h}"${i===0?' class="is-current" aria-current="true"':''}>${l}</a>`).join('')}
    <a class="doc-tabs-link" href="${url('contact')}">Écris-nous ${ic('arrowUR')}</a>
  </div></nav>

  <section class="doc">
    <aside class="doc-side" aria-label="Sommaire du cadre légal">
      <div class="doc-group"><p>Les textes</p><nav>
        ${texts.map(([h,l],i)=>`<a href="#${h}"${i===0?' class="is-current" aria-current="true"':''}>${l}</a>`).join('')}
      </nav></div>
      <div class="doc-group"><p>À savoir</p><nav>
        <a href="${url('boutique')}">Les trois guides</a>
        <a href="${url('aide')}">Comment acheter</a>
        <a href="${url('contact')}">Nous joindre</a>
      </nav></div>
    </aside>

    <article class="doc-body">
      <span class="eyebrow">Légal</span>
      <div class="doc-head">
        <h1>Mentions légales</h1>
        <button class="doc-copy" type="button" data-copy aria-label="Copier le texte de la page">${ic('book')}<span data-copy-label>Copier</span></button>
      </div>
      <p class="doc-lead">Qui édite ce site, comment se passe une commande, ce que deviennent tes informations. Trois textes courts, écrits pour être lus — pas pour couvrir quelqu’un.</p>

      <div class="doc-meta">
        <span>${ic('spark')}<b>Mise à jour</b>18 décembre 2026</span>
        <span>${ic('book')}<b>Éditeur</b>Kheops Set</span>
      </div>

      <div class="doc-brief">
        <p>${ic('spark')}<b>La version courte</b></p>
        <ul>${short.map(t=>`<li>${t}</li>`).join('')}</ul>
      </div>

      <h2 id="mentions">Qui édite ce site</h2>
      <p>Kheops Set est une marque de contenus numériques : trois guides au format PDF, écrits et publiés sous ce nom. Le site ne vend rien d’autre — aucun service, aucune formation, aucun abonnement.</p>
      <ul class="doc-list">
        <li><strong>Éditeur.</strong> Kheops Set, marque de contenus numériques.</li>
        <li><strong>Publication.</strong> Kheops Set écrit et publie elle-même ses guides.</li>
        <li><strong>Contact.</strong> kheopset@gmail.com, ou WhatsApp au +237 654 172 703.</li>
        <li><strong>Hébergement.</strong> L’hébergeur du site sera nommé ici dès la mise en place de la boutique en ligne.</li>
        <li><strong>Paiement.</strong> Assuré par notre prestataire Chariow, qui traite la transaction de bout en bout.</li>
      </ul>

      <h2 id="vente">Comment se passe une commande</h2>
      <p>Les guides sont des fichiers numériques. Le prix affiché est le prix payé : une seule fois, sans abonnement, sans reconduction, sans frais cachés au moment du paiement.</p>
      <ul class="doc-list">
        <li><strong>Prix et devise.</strong> Les prix sont affichés en francs CFA (XAF) et se convertissent en euros ou en dollars avec le sélecteur en haut de page. Le montant réellement débité est celui que le prestataire affiche avant validation, dans la devise choisie.</li>
        <li><strong>Paiement.</strong> Il se fait sur la page sécurisée de Chariow. Aucune donnée de carte ne passe par ce site, et nous ne la voyons jamais.</li>
        <li><strong>Livraison.</strong> Le lien de téléchargement arrive par email dès la confirmation du paiement. C’est un PDF : pas de colis, pas d’attente, rien à installer.</li>
        <li><strong>Compte.</strong> Aucun compte Kheops Set n’est créé, aucun mot de passe n’est demandé.</li>
        <li><strong>Usage.</strong> Le fichier est à toi, à vie : tu peux le lire, l’annoter, l’imprimer, le relire. Tu ne peux pas le revendre ni le redistribuer.</li>
        <li><strong>Réclamation.</strong> Si le fichier n’arrive pas, ne s’ouvre pas, ou ne correspond pas à ce qui est annoncé, écris-nous avec l’adresse email utilisée pour la commande. Chaque demande est regardée une par une.</li>
      </ul>
      <div class="doc-note">${ic('lock')} <span>Un guide est livré immédiatement : une fois le lien envoyé, la commande n’est pas reprise. Un fichier qui n’arrive pas ou qui ne s’ouvre pas est toujours traité — renvoi ou remboursement.</span></div>

      <h2 id="confidentialite">Ce que deviennent tes informations</h2>
      <p>Quatre informations sont demandées au moment de la commande : prénom, nom, adresse email et numéro de téléphone. Elles servent à traiter la commande et à envoyer le guide. Rien de plus n’est collecté.</p>
      <ul class="doc-list">
        <li><strong>Conservation.</strong> Le temps nécessaire au traitement de la commande et au service après-vente.</li>
        <li><strong>Revente.</strong> Aucune. Ni vente, ni location, ni échange, ni usage publicitaire.</li>
        <li><strong>Mesure d’audience.</strong> Le site compte ses visites avec Google Analytics 4 : pages vues, type d’appareil, provenance. Aucun nom, aucune adresse email, aucun contenu de commande ne lui est transmis. Un compteur peut être refusé ou coupé avec <code>?ga=0</code> à la fin de l’adresse.</li>
        <li><strong>Paiement.</strong> Traité par Chariow, qui applique sa propre politique de confidentialité pour les données de paiement.</li>
        <li><strong>Cookies.</strong> Ce site ne dépose pas de cookie publicitaire et ne suit pas ta navigation d’un site à l’autre.</li>
        <li><strong>Formulaire de contact.</strong> Ton nom, ton adresse email et ton message sont envoyés à notre tableau de bord pour qu’on puisse te répondre ; ils y restent le temps de la réponse, puis sont effacés. Aucune autre utilisation, aucune revente.</li>
        <li><strong>Tes droits.</strong> Tu peux demander à voir, corriger ou supprimer tes informations : un message suffit, et c’est fait.</li>
      </ul>

      <div class="doc-contact">
        <a href="${wa}" target="_blank" rel="noopener">${ic('whatsapp')}<span><strong>WhatsApp</strong><small>+237 654 172 703</small></span></a>
        <a href="mailto:kheopset@gmail.com">${ic('mail')}<span><strong>Email</strong><small>kheopset@gmail.com</small></span></a>
      </div>
    </article>

    <aside class="doc-toc" aria-label="Sur cette page"><p>${ic('book')} Sur cette page</p><nav>
      ${texts.map(([h,l])=>`<a href="#${h}"${h==='mentions'?' class="is-current" aria-current="true"':''}>${l}</a>`).join('')}
    </nav></aside>
  </section>`;
}

const views={accueil:home,boutique:shop,livre:product,communaute:community,apropos:about,contact:contact,commande:checkout,legal:legal,aide:aide};

/* ==========================================================================
   v99 · la tête de page suit la page affichée.
   Un site qui change de contenu par JavaScript doit aussi changer son titre,
   sa description, son adresse canonique et son aperçu social — sinon Google
   n'indexe qu'une seule page et WhatsApp n'affiche aucun aperçu.
   ========================================================================== */
const SITE='https://kheops-set-seven.vercel.app';
const SEO_PAGES={
  accueil:{t:'Kheops Set — Bâtis la vie que tu veux | Guides et communauté',
    d:'Trois guides pour bâtir la vie que tu veux : Le Capital, Le Code et le Protocole d’Isolation, offert. PDF immédiat, prix en FCFA, une seule fois.'},
  boutique:{t:'Les trois guides — Kheops Set Motivation',
    d:'Le Capital du Bâtisseur, Le Code du Bâtisseur et Le Protocole d’Isolation : le contenu de chaque guide, à qui il s’adresse et son prix en FCFA.'},
  communaute:{t:'La communauté — Kheops Set Motivation',
    d:'Plus de 150 000 personnes suivent le mouvement sur Instagram, Facebook, YouTube et WhatsApp. Les quatre rendez-vous, chaque semaine.'},
  apropos:{t:'Notre histoire — Kheops Set Motivation',
    d:'Pourquoi Kheops Set existe : neuf principes, une méthode et des guides qui tiennent dans une soirée. L’esprit du bâtisseur, sans promesse magique.'},
  contact:{t:'Nous écrire — Kheops Set Motivation',
    d:'Une question sur un guide, un paiement ou une commande ? Écris-nous : la réponse arrive sous 24 h, par e-mail, WhatsApp ou téléphone.'},
  aide:{t:'Comment acheter et recevoir son guide — Kheops Set Motivation',
    d:'Trois étapes, deux minutes : choisir son guide, payer en FCFA ou en devise étrangère, recevoir le PDF par e-mail. Et comment le retrouver ensuite.'},
  legal:{t:'Conditions et confidentialité — Kheops Set Motivation',
    d:'Les conditions de vente, la politique de confidentialité et la mesure d’audience du site : ce qui est collecté, ce qui ne l’est pas, et comment le désactiver.'},
  commande:{t:'Finaliser ma commande — Kheops Set Motivation',
    d:'Vérifie tes informations, puis passe au paiement sécurisé. Rien n’est débité avant la confirmation sur la passerelle Chariow.'}
};
function setMeta(sel,attr,valeur){
  let el=document.head.querySelector(sel);
  if(!el){el=document.createElement(sel.indexOf('property=')===0?'meta':'meta');
    const m=sel.match(/\[(.+?)="(.+?)"\]/); el.setAttribute(m[1],m[2]); document.head.appendChild(el);}
  el.setAttribute(attr,valeur);
}
function seoPage(page){
  const canonique=SITE+(page==='accueil'?'/':(page==='livre'?('/livre/'+encodeURIComponent(id||'')):('/'+page)));
  let titre=(SEO_PAGES[page]||{}).t, description=(SEO_PAGES[page]||{}).d;
  if(page==='livre'){
    const b=books.find(x=>x.id===id);
    if(b){titre=b.title+' — '+b.theme+' | Kheops Set'; description=b.promise+'. '+b.pages+' pages, lecture en PDF. '+(b.price?b.price+' FCFA, payé une seule fois.':'Gratuit, sans compte ni carte.');}
  }
  if(page==='introuvable'){titre='Page introuvable — Kheops Set'; description='Cette adresse ne correspond à aucune page du site.';}
  titre=titre||'Kheops Set Motivation';
  description=description||'Kheops Set Motivation : des guides et une communauté pour bâtir la vie que tu veux.';
  document.title=titre;
  setMeta('meta[name="description"]','content',description);
  const ouvert=(page==='introuvable'||page==='commande');
  setMeta('meta[name="robots"]','content',ouvert?'noindex,follow':'index,follow,max-image-preview:large,max-snippet:-1');
  setMeta('link[rel="canonical"]','href',canonique);
  setMeta('meta[property="og:url"]','content',canonique);
  setMeta('meta[property="og:title"]','content',titre);
  setMeta('meta[property="og:description"]','content',description);
  setMeta('meta[name="twitter:title"]','content',titre);
  setMeta('meta[name="twitter:description"]','content',description);
  setMeta('meta[property="og:type"]','content',page==='livre'?'product':'website');
  /* les données structurées de la page : un guide, l'itinéraire, ou les questions */
  const bloc=document.createElement('script'); bloc.type='application/ld+json'; bloc.id='ld-page';
  const graphe=[];
  const fil=[{name:'Accueil',item:SITE+'/'}];
  if(page!=='accueil'&&page!=='introuvable'&&SEO_PAGES[page]){
    fil.push({name:({boutique:'Les guides',communaute:'La communauté',apropos:'Notre histoire',contact:'Contact',aide:'Aide',legal:'Conditions',livre:'Les guides'})[page]||page,item:canonique});
    graphe.push({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":fil.map((f,i)=>({"@type":"ListItem","position":i+1,"name":f.name,"item":f.item}))});
  }
  if(page==='livre'){
    const b=books.find(x=>x.id===id);
    if(b)graphe.push({"@context":"https://schema.org","@type":"Product","name":b.title,"description":b.promise,
      "image":SITE+'/'+String(b.image||'').replace(/^\.\//,''),"brand":{"@type":"Brand","name":"Kheops Set Motivation"},
      "sku":b.id,"offers":{"@type":"Offer","priceCurrency":"XAF","price":String(b.price||0),"availability":"https://schema.org/InStock",
        "url":canonique,"seller":{"@id":SITE+'/#organisation'}}});
  }
  if(page==='accueil'&&Array.isArray(faq)&&faq.length){
    graphe.push({"@context":"https://schema.org","@type":"FAQPage","mainEntity":faq.map(f=>({"@type":"Question","name":f.q,
      "acceptedAnswer":{"@type":"Answer","text":f.a}}))});
  }
  if(graphe.length){bloc.textContent=JSON.stringify(graphe.length===1?graphe[0]:{"@context":"https://schema.org","@graph":graphe});
    document.getElementById('ld-page')?.remove(); document.head.appendChild(bloc);}
}
const pageAffichee=views[route]?route:'introuvable';
document.querySelector('#app').innerHTML=header+`<main>${views[pageAffichee]?views[pageAffichee]():notfound()}</main>`+footer;
try{seoPage(pageAffichee)}catch(e){}

// — Mesure d'audience (Google Analytics 4, G-TNY1XY2XXW) ---------------------
// Une vue par page servie. Le chemin envoyé est lisible (/boutique,
// /livre/capital) et non l'URL technique ?page=…&id=…&v=NN : sinon les rapports
// GA seraient un tas de lignes identiques. Rien de nominatif n'est transmis.
// ?ga=0 dans l'URL (ou localStorage.ga_off='1') coupe la mesure.
(function(){
  let off=false;try{off=localStorage.getItem('ga_off')==='1'}catch{}
  if(off||/[?&]ga=0(&|$)/.test(location.search)||!/^https?:$/.test(location.protocol)||typeof gtag!=='function')return;
  const book=books.find(x=>x.id===id);
  const titles={accueil:'Accueil',boutique:'Les livres',livre:book?('Fiche — '+book.title):'Fiche produit',aide:'Comment acheter',communaute:'La communauté',apropos:'Notre histoire',contact:'Contact',commande:book?('Commande — '+book.title):'Commande',legal:'Informations légales'};
  const path=route==='accueil'?'/':(route==='livre'&&book?'/livre/'+book.id:'/'+route);
  try{gtag('event','page_view',{page_title:titles[route]||'Page',page_location:location.origin+path,page_path:path})}catch{}
})();

// — Compteur du tableau de bord (v93) --------------------------------------
// Même page vue que celle envoyée à GA4, mais chez nous : sans cookie, sans
// adresse IP, avec un identifiant de visite tiré au hasard pour la session.
(function(){
  if(!/^https?:$/.test(location.protocol))return;
  if(/[?&]ga=0(&|$)/.test(location.search))return;
  try{
    let sid=sessionStorage.getItem('kh_sid');
    if(!sid){sid=Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,6);sessionStorage.setItem('kh_sid',sid);}
    const ref=document.referrer||'';
    let source='direct';
    if(ref&&ref.indexOf(location.host)===-1){try{source=new URL(ref).hostname.replace(/^www\./,'')}catch{}}
    else if(/[?&]utm_source=/.test(location.search)){const m=location.search.match(/[?&]utm_source=([a-z0-9.\-_]+)/i);if(m)source=m[1];}
    const corps=JSON.stringify({page:(route==='accueil'?'/':(route==='livre'&&book?'/livre/'+book.id:'/'+route)),source,appareil:matchMedia('(max-width:800px)').matches?'mobile':'ordinateur',session:sid});
    if(navigator.sendBeacon){navigator.sendBeacon('/api/hit',new Blob([corps],{type:'application/json'}));}
    else{fetch('/api/hit',{method:'POST',headers:{'Content-Type':'application/json'},body:corps,keepalive:true}).catch(()=>{});}
  }catch(e){}
})();
// — Une page s'ouvre TOUJOURS en haut -------------------------------------
// Le navigateur, lui, restaure la position au rechargement et au retour
// arrière : on le lui retire. La seule exception est une ancre explicite
// (?page=aide#acheter) — dans ce cas on va à la section demandée.
if('scrollRestoration' in history)history.scrollRestoration='manual';
function goTop(instant){
  const y=0;
  if(instant){window.scrollTo(0,y);document.documentElement.scrollTop=y;if(document.body)document.body.scrollTop=y}
  else{try{window.scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}catch{window.scrollTo(0,y)}}
}
function openAtTop(){
  const raw=location.hash.slice(1);
  if(raw){let target=null;try{target=document.getElementById(decodeURIComponent(raw))}catch{target=document.getElementById(raw)}
    if(target){target.scrollIntoView({block:'start',behavior:'instant'});return true}}
  goTop(true);return false;
}
openAtTop();
requestAnimationFrame(()=>openAtTop());
addEventListener('load',()=>openAtTop());
addEventListener('pageshow',e=>{if(e.persisted)openAtTop()});
// Le même lien que la page courante ne recharge rien : il doit au moins
// ramener en haut, sinon la page semble « ne pas s'ouvrir ».
document.addEventListener('click',event=>{
  const link=event.target.closest&&event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0)return;
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  if(link.target&&link.target!=='_self')return;
  let url;try{url=new URL(link.getAttribute('href'),location.href)}catch{return}
  if(url.pathname!==location.pathname)return;
  if(url.hash||url.search!==location.search)return;
  if(document.body.classList.contains('menu-locked')&&typeof setMenu==='function')setMenu(false);
  event.preventDefault();goTop(false);
},false);
const carousel=document.querySelector('#carousel');document.querySelector('#prev')?.addEventListener('click',()=>carousel.scrollBy({left:-350,behavior:'smooth'}));document.querySelector('#next')?.addEventListener('click',()=>carousel.scrollBy({left:350,behavior:'smooth'}));
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const o=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');o.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>o.observe(el))}
let rates=null,current='XAF';const select=document.querySelector('#currency');async function changeCurrency(){current=select.value;try{localStorage.setItem('kheops-currency',current)}catch{}if(!rates){try{const r=await fetch('https://api.frankfurter.dev/v2/rates?base=XAF&quotes=EUR,USD',{signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error();rates=Object.fromEntries((await r.json()).filter(x=>['EUR','USD'].includes(x.quote)&&x.rate>0).map(x=>[x.quote,x]))}catch{rates=null}}document.querySelectorAll('.price-num').forEach(e=>{const x=Number(e.dataset.xaf);e.textContent=(current==='XAF'||!rates?.[current]?new Intl.NumberFormat('fr-FR').format(x):'≈ '+new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(x*rates[current].rate)).replace(/[\u202f\u00a0]/g,' ')});document.querySelectorAll('.price-cur').forEach(e=>{e.textContent=current==='XAF'||!rates?.[current]?'FCFA':current});document.querySelectorAll('.price').forEach(e=>{const x=Number(e.dataset.xaf);e.textContent=(x===0?'Gratuit':current==='XAF'||!rates?.[current]?new Intl.NumberFormat('fr-FR').format(x)+' FCFA':'≈ '+new Intl.NumberFormat('fr-FR',{style:'currency',currency:current}).format(x*rates[current].rate)).replace(/[\u202f\u00a0]/g,' ')});{const rateInfo=document.querySelector('#rate-info');if(rateInfo)rateInfo.textContent=current==='XAF'?'Prix en XAF. Conversions indicatives.':rates?.[current]?`Taux indicatif du ${rates[current].date} · Frankfurter · Tu paies dans ta devise.`:'Taux indisponible. Prix affichés en XAF.'}{const L=document.querySelector('.dev-legend');if(L){const F=(v,c)=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:c,currencyDisplay:'narrowSymbol',maximumFractionDigits:c==='XAF'?0:2}).format(v).replace(/[\u202f\u00a0]/g,' ');const put=(k,txt)=>{const e=L.querySelector('[data-dev-'+k+']');if(e){e.textContent=txt;e.classList.toggle('is-off',txt==='—')}};put('xaf',F(7990,'XAF').replace('XAF','FCFA'));put('eur',rates?.EUR?'≈ '+F(7990*rates.EUR.rate,'EUR'):'—');put('usd',rates?.USD?'≈ '+F(7990*rates.USD.rate,'USD'):'—')}}}try{let s=localStorage.getItem('kheops-currency');if(['XAF','EUR','USD'].includes(s))select.value=s}catch{}select.addEventListener('change',changeCurrency);changeCurrency();
initCheckout();

// Navigation flottante et texte progressif au défilement, avec accès réduit aux animations.
// (l'ouverture en haut et les ancres sont gérées juste après le rendu)
document.querySelectorAll('.sh-nav a,.sh-panel nav a').forEach(a=>{const p=new URL(a.href,location.href);const raw=new URLSearchParams(location.search).get('page')||'accueil';const cur=({livre:'boutique',commande:'boutique'})[raw]||raw;const want=new URLSearchParams(p.search).get('page');if(want&&want===cur)a.setAttribute('aria-current','page')});
const navPill=document.querySelector('.nav-pill');function refreshPill(){navPill.classList.toggle('is-scrolled',window.scrollY>10)}window.addEventListener('scroll',refreshPill,{passive:true});refreshPill();
const shMenu=document.querySelector('.sh-menu'),shHead=document.querySelector('.site-head');function setMenu(open){shHead.classList.toggle('menu-open',open);document.body.classList.toggle('menu-locked',open);shMenu.setAttribute('aria-expanded',String(open));shMenu.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')}shMenu.onclick=()=>setMenu(!shHead.classList.contains('menu-open'));document.querySelectorAll('.sh-panel a,.sh-veil').forEach(el=>el.addEventListener('click',()=>setMenu(false)));addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});addEventListener('resize',()=>{if(innerWidth>800)setMenu(false)});
const footMark=document.querySelector('.foot-mark');
if(footMark){const coarse=matchMedia('(hover:none)');footMark.addEventListener('click',()=>{if(!coarse.matches)return;const on=footMark.classList.toggle('is-peek');footMark.setAttribute('aria-expanded',String(on))});footMark.addEventListener('blur',()=>footMark.classList.remove('is-peek'))}
const shiftText=document.querySelector('.shift>p');if(shiftText&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const html=shiftText.textContent.trim().split(/\s+/).map(w=>`<span class="shift-word">${w}</span>`).join(' ');shiftText.innerHTML=html;const words=[...shiftText.querySelectorAll('.shift-word')];function revealWords(){const r=shiftText.getBoundingClientRect();const progress=Math.min(1,Math.max(0,(innerHeight*.86-r.top)/(innerHeight*.55)));words.forEach((el,i)=>el.classList.toggle('lit',i/words.length<progress))}addEventListener('scroll',revealWords,{passive:true});revealWords()}

// Comme dans la référence : la section reste à l’écran pendant que le défilement vertical fait avancer les cartes horizontalement.
const tourRunway=document.querySelector('#tour-runway'),tourTrack=document.querySelector('#tour-track'),tourFill=document.querySelector('#tour-progress-fill');
if(tourRunway&&tourTrack){const reduce=matchMedia('(prefers-reduced-motion: reduce)');let raf=0;function measureTour(){if(reduce.matches){tourRunway.style.height='';return}const distance=Math.max(0,tourTrack.scrollWidth-innerWidth);tourRunway.style.height=(innerHeight+distance)+'px';updateTour()}function updateTour(){raf=0;if(reduce.matches){tourTrack.style.transform='';return}const distance=Math.max(0,tourTrack.scrollWidth-innerWidth);const rect=tourRunway.getBoundingClientRect();const total=Math.max(1,tourRunway.offsetHeight-innerHeight);const p=Math.min(1,Math.max(0,-rect.top/total));tourTrack.style.transform=`translate3d(${-p*distance}px,0,0)`;if(tourFill)tourFill.style.width=(p*100).toFixed(2)+'%'}function requestTour(){if(!raf)raf=requestAnimationFrame(updateTour)}window.addEventListener('scroll',requestTour,{passive:true});window.addEventListener('resize',measureTour);reduce.addEventListener?.('change',measureTour);window.addEventListener('load',measureTour,{once:true});measureTour()}

// Cartes du parcours : mêmes effets que la référence de près (ressorts, encoche, forme d'onde, lignes).
const tourDecks=[...document.querySelectorAll('.tour-card')];
if(tourDecks.length){
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const stiffness=170,damping=26;
  const running=[];let raf=0,last=0;
  function tick(t){
    const dt=Math.min(.032,(t-last)/1000||.016);last=t;
    for(let i=running.length-1;i>=0;i--){
      const a=running[i];
      if(a.delay>0){a.delay-=dt;continue}
      let done=true;
      for(const k in a.to){
        const target=a.to[k],x=a.cur[k],v=a.vel[k];
        const f=-stiffness*(x-target)-damping*v;
        a.vel[k]=v+f*dt;a.cur[k]=x+a.vel[k]*dt;
        if(Math.abs(a.cur[k]-target)>.005||Math.abs(a.vel[k])>.005)done=false;
        else{a.cur[k]=target;a.vel[k]=0}
      }
      a.apply(a.cur);
      if(done){running.splice(i,1);if(a.done)a.done()}
    }
    if(running.length)raf=requestAnimationFrame(tick);else raf=0;
  }
  function pump(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
  function anim(from,to,apply,opts){
    const a={cur:{},vel:{},to:{},apply,delay:(opts&&opts.delay)||0,done:opts&&opts.done};
    for(const k in to){a.cur[k]=from[k];a.vel[k]=0;a.to[k]=to[k]}
    apply(a.cur);running.push(a);pump();
    return a;
  }
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function fadeIn(el,y,delay){
    el.style.opacity='0';
    return anim({o:0,y:y||10},{o:1,y:0},c=>{el.style.opacity=clamp(c.o,0,1);el.style.transform='translateY('+c.y.toFixed(2)+'px)'},{delay:delay||0});
  }
  function fadeOut(el,y,delay){
    const o=parseFloat(el.style.opacity);const start=isNaN(o)?1:o;
    return anim({o:start,y:0},{o:0,y:y||-6},c=>{el.style.opacity=clamp(c.o,0,1);el.style.transform='translateY('+c.y.toFixed(2)+'px)'},{delay:delay||0});
  }
  function sizeTo(el,h,w){
    const h0=parseFloat(el.style.height);const w0=parseFloat(el.style.width);
    return anim({h:isNaN(h0)?20:h0,w:isNaN(w0)?34:w0},{h,w},c=>{
      el.style.height=c.h.toFixed(1)+'px';el.style.width=clamp(c.w,34,78).toFixed(2)+'%';
    });
  }
  function loop(period,fn){
    let timers=[];let wave=0;
    const clear=()=>{timers.forEach(clearTimeout);timers=[];if(wave){clearInterval(wave);wave=0}};
    const api={stop:null};
    const run=()=>{
      clear();
      fn(ms=>{timers.push(setTimeout(ms.f,ms.ms))},w=>{wave=w},()=>{if(wave){clearInterval(wave);wave=0}},api);
    };
    run();const id=setInterval(run,period);
    api.stop=()=>{clear();clearInterval(id)};
    return api;
  }

  tourDecks.forEach(card=>{
    const stage=card.querySelector('.tour-stage');
    const type=card.dataset.anim;
    const notch=stage.querySelector('.t-notch');
    const inner=notch?notch.querySelector('.t-notch-in'):null;
    const rows=[...stage.querySelectorAll('.tour-mock .t-row')];
    const typed=stage.querySelector('.t-typed');
    const bars=[...stage.querySelectorAll('.t-wave i')];
    const mascot=stage.querySelector('.t-bar img');

    // Hauteur ouverte de l'encoche, mesurée une fois le contenu en place.
    let openH=92;
    if(notch&&inner){
      notch.style.width='78%';notch.style.height='auto';
      openH=inner.offsetHeight;
      notch.style.width='34%';notch.style.height='20px';
      inner.style.opacity='0';
    }

    if(calm.matches){
      if(notch){notch.style.width='78%';notch.style.height=openH+'px';inner.style.opacity='1'}
      return;
    }

    let cycle=null;
    function play(){
      if(type==='voice'){
        cycle=loop(7000,(at,setWave,stopWave)=>{
          typed.style.opacity='0';typed.style.transform='translateY(14px)';
          bars.forEach(b=>{b.style.height='3px'});
          at({f:()=>{setWave(setInterval(()=>{
            bars.forEach(b=>{b.style.height=(2+Math.random()*11).toFixed(1)+'px'});
            if(mascot)mascot.style.transform='translateY('+(-Math.random()*1.8).toFixed(2)+'px) scale('+(1.002+Math.random()*.032).toFixed(3)+')';
          },90))},ms:160});
          at({f:()=>{stopWave();bars.forEach(b=>{b.style.height='3px'});if(mascot)mascot.style.transform='none'},ms:2750});
          at({f:()=>fadeIn(typed,14),ms:2860});
          at({f:()=>fadeOut(typed,-4),ms:6000});
        });
      }else if(type==='notch'){
        cycle=loop(7000,at=>{
          sizeTo(notch,20,34);
          inner.style.opacity='0';inner.style.transform='translateY(6px)';
          at({f:()=>{
            sizeTo(notch,openH,78);
            anim({o:0,y:6},{o:1,y:0},c=>{inner.style.opacity=clamp(c.o,0,1);inner.style.transform='translateY('+c.y.toFixed(2)+'px)'},{delay:.12});
          },ms:520});
          at({f:()=>fadeOut(inner,0),ms:3800});
          at({f:()=>sizeTo(notch,20,34),ms:3960});
        });
      }else if(type==='rows'){
        cycle=loop(7000,at=>{
          rows.forEach(r=>{r.style.opacity='0';r.style.transform='translateY(9px)'});
          rows.forEach((r,i)=>{
            at({f:()=>fadeIn(r,9),ms:120+i*200});
          });
          at({f:()=>rows.forEach((r,i)=>setTimeout(()=>fadeOut(r,-5),i*70)),ms:5300});
          at({f:()=>rows.forEach(r=>fadeIn(r,9)),ms:5900});
        });
      }
    }
    if('IntersectionObserver'in window){
      const watcher=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){
          card.classList.add('is-live');
          if(!cycle)play();
        }else if(cycle){
          cycle.stop();cycle=null;
          card.classList.remove('is-live');
        }
      }),{threshold:.12});
      watcher.observe(card);
    }else{play()}
  });

  // Parallaxe interne : les couches glissent moins vite que la carte.
  const layers=tourDecks.map(card=>[...card.querySelectorAll('[data-depth]')].map(el=>({el,depth:parseFloat(el.dataset.depth)||0})));
  let frame=0;
  function driftCards(){
    frame=0;
    if(calm.matches)return;
    tourDecks.forEach((card,index)=>{
      const r=card.getBoundingClientRect();
      if(r.right<-200||r.left>innerWidth+200)return;
      const ratio=(r.left+r.width/2-innerWidth/2)/Math.max(innerWidth,480);
      layers[index].forEach(({el,depth})=>{el.style.transform='translate3d('+(-ratio*depth*260).toFixed(2)+'px,0,0)'});
    });
  }
  function queueDrift(){if(!frame)frame=requestAnimationFrame(driftCards)}
  addEventListener('scroll',queueDrift,{passive:true});
  addEventListener('resize',queueDrift);
  queueDrift();
}

// Onglets de la communauté : même fonctionnement que la section de référence.
const communitySection=document.querySelector('.community-tabs');
if(communitySection){
  const tabs=[...communitySection.querySelectorAll('.ct-tabs [role="tab"]')];
  const screens=[...communitySection.querySelectorAll('.ct-screen')];
  const caption=communitySection.querySelector('#ct-caption');
  const link=communitySection.querySelector('#ct-link');
  function selectTab(id,focus){
    tabs.forEach(tab=>{const on=tab.dataset.tab===id;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;if(on&&focus)tab.focus()});
    screens.forEach(screen=>screen.classList.toggle('is-active',screen.dataset.screen===id));
    const data=communityTabs.find(t=>t.id===id);
    if(caption&&data){caption.classList.add('swap');setTimeout(()=>{caption.textContent=data.caption;caption.classList.remove('swap')},180)}
    if(link&&data){link.href=data.url;link.innerHTML='Ouvrir '+data.name+' '+ic('arrowUR')}
  }
  tabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>selectTab(tab.dataset.tab,false));
    tab.addEventListener('keydown',event=>{
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
      event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      selectTab(tabs[next].dataset.tab,true);
    });
  });
}


// Écriture progressive et remise à zéro, utilisées par les cartes animées.


/* ---- v63 : la fiche livre — objet 3D, pages qui tournent, champ de points ---- */
(function(){
 const hero=document.querySelector('.bx-hero');
 if(!hero)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

 /* --- champ de points : il s’allume autour du curseur et respire --- */
 const cv=hero.querySelector('.bx-dots');
 if(cv&&!reduce){
  const ctx=cv.getContext('2d');
  let W=0,H=0,dpr=1,px=.62,py=.42,tx=.62,ty=.42,t=0,raf=null,live=true;
  const size=()=>{const r=hero.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);
   cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)};
  const draw=()=>{
   ctx.clearRect(0,0,W,H);
   px+=(tx-px)*.07;py+=(ty-py)*.07;t+=.006;
   const step=W<700?22:26,cx=px*W,cy=py*H,fall=Math.min(W,H)*.72;
   for(let y=step/2;y<H;y+=step){
    for(let x=step/2;x<W;x+=step){
     const d=Math.hypot(x-cx,y-cy);
     const g=Math.max(0,1-d/fall);
     const wave=Math.sin(x*.011+y*.009+t*2.2)*.5+.5;
     const r=.8+g*g*2.6+wave*.35;
     const a=.07+g*g*.85+wave*.05;
     ctx.beginPath();ctx.arc(x,y,r,0,6.2832);
     ctx.fillStyle=`rgba(226,203,152,${a>1?1:a})`;ctx.fill();
    }
   }
   raf=live?requestAnimationFrame(draw):null;
  };
  size();draw();
  addEventListener('resize',()=>{size()},{passive:true});
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();
   tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height},{passive:true});
  new IntersectionObserver(([e])=>{const on=e.isIntersecting;
   if(on&&!raf){live=true;raf=requestAnimationFrame(draw)}
   if(!on){live=false;if(raf)cancelAnimationFrame(raf);raf=null}},{threshold:0}).observe(hero);
 }

 /* --- le livre tourne au défilement et s’incline sous le curseur --- */
 const obj=hero.querySelector('[data-book]'),holder=hero.querySelector('.bx-hero-obj');
 if(obj){
  const turn=()=>{
   const r=hero.getBoundingClientRect();
   const p=Math.min(1,Math.max(0,-r.top/(r.height||1)));
   obj.style.setProperty('--ry',(26-p*16).toFixed(2)+'deg');
   obj.style.setProperty('--rx',(6-p*5).toFixed(2)+'deg');
  };
  let ticking=false;
  const onScroll=()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{turn();ticking=false})};
  addEventListener('scroll',onScroll,{passive:true});turn();
  if(holder){
   holder.addEventListener('pointermove',e=>{
    const r=holder.getBoundingClientRect();
    const dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
    obj.style.setProperty('--mx',(dx*16).toFixed(2)+'deg');
    obj.style.setProperty('--my',(-dy*12).toFixed(2)+'deg');
   },{passive:true});
   holder.addEventListener('pointerleave',()=>{obj.style.setProperty('--mx','0deg');obj.style.setProperty('--my','0deg')});
  }
 }

 /* --- feuilleter : le défilement fait tourner les pages --- */
 const turn=document.querySelector('.bx-turn');
 const spreads=[...document.querySelectorAll('.bx-spread')];
 const dots=[...document.querySelectorAll('.bx-dot')];
 if(spreads.length&&dots.length){
  let cur=0;
  const pick=(i,silent)=>{
   if(i===cur&&!silent)return;
   spreads.forEach((s,j)=>{s.classList.toggle('is-on',j===i);s.classList.toggle('is-out',j<i);s.setAttribute('aria-hidden',String(j!==i))});
   dots.forEach((d,j)=>{d.classList.toggle('is-on',j===i);d.setAttribute('aria-selected',String(j===i))});
   cur=i;
  };
  dots.forEach((d,i)=>{
   d.addEventListener('click',()=>pick(i));
   d.addEventListener('keydown',e=>{
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    e.preventDefault();
    const n=(i+(e.key==='ArrowRight'?1:-1)+dots.length)%dots.length;
    pick(n);dots[n].focus();
   });
  });
  const bar=document.querySelector('.bx-turn-bar i');
  const io=()=>{
   if(!turn||innerWidth<900)return;
   const r=turn.getBoundingClientRect();
   const total=Math.max(1,turn.offsetHeight-innerHeight);
   const p=Math.min(1,Math.max(0,-r.top/total));
   if(bar)bar.style.transform='scaleX('+p.toFixed(3)+')';
   pick(Math.min(spreads.length-1,Math.floor(p*spreads.length*0.999)));
  };
  let ticking=false;
  addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{io();ticking=false})},{passive:true});
  addEventListener('resize',io);io();
 }

 /* --- le plan : les pages glissent latéralement, en perspective --- */
 const fly=document.querySelector('[data-fly]');
 if(fly){
  [...fly.querySelectorAll('.bx-card')].forEach((c,i)=>c.style.setProperty('--tilt',((i%3)-1)*3));
  const view=fly.parentElement;
  const move=()=>{
   const r=view.getBoundingClientRect();
   if(r.bottom<0||r.top>innerHeight)return;
   const span=r.height+innerHeight;
   const p=Math.min(1,Math.max(0,(innerHeight-r.top)/span));
   const max=Math.max(0,fly.scrollWidth-innerWidth+40);
   fly.style.setProperty('--fx',(-p*max*0.55).toFixed(1)+'px');
  };
  let ticking=false;
  addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{move();ticking=false})},{passive:true});
  addEventListener('resize',move);move();
  if(!reduce){
   const r2=window.matchMedia('(hover:none)').matches;
   if(r2)fly.setAttribute('tabindex','0');
   fly.addEventListener('keydown',e=>{
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    e.preventDefault();
    const cur=parseFloat(fly.style.getPropertyValue('--fx'))||0;
    fly.style.setProperty('--fx',(cur+(e.key==='ArrowRight'?-260:260))+'px');
   });
  }
 }

 /* --- boutons magnétiques --- */
 if(!matchMedia('(hover:none)').matches&&!reduce){
  document.querySelectorAll('[data-magnet]').forEach(btn=>{
   btn.addEventListener('pointermove',e=>{
    const r=btn.getBoundingClientRect();
    const dx=(e.clientX-r.left-r.width/2)/r.width,dy=(e.clientY-r.top-r.height/2)/r.height;
    btn.style.transform=`translate(${(dx*7).toFixed(1)}px,${(dy*5).toFixed(1)}px)`;
   });
   btn.addEventListener('pointerleave',()=>{btn.style.transform=''});
  });
 }

 /* --- fil de progression, tout en haut --- */
 const prog=document.querySelector('.bx-prog');
 if(prog){
  const fill=()=>{
   const max=document.body.scrollHeight-innerHeight;
   prog.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0).toFixed(4)+')';
  };
  let ticking=false;
  addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{fill();ticking=false})},{passive:true});
  fill();
 }

 /* --- la barre collante d’achat --- */
})();


/* ---- FAQ : un seul volet ouvert à la fois ---- */
(function(){
 const list=document.querySelector('.faq-list');
 if(!list)return;
 const items=[...list.querySelectorAll('.faq-item')];
 items.forEach(function(item){
  const btn=item.querySelector('.faq-q');
  btn.addEventListener('click',function(){
   const wasOpen=item.classList.contains('is-open');
   items.forEach(function(o){o.classList.remove('is-open');o.querySelector('.faq-q').setAttribute('aria-expanded','false')});
   if(!wasOpen){item.classList.add('is-open');btn.setAttribute('aria-expanded','true')}
  });
 });
})();
/* ---- Agrandir la fenêtre de la communauté ---- */
(function(){
 const device=document.querySelector('.ct-device-wrap .ct-device');
 const trigger=document.querySelector('.ct-zoom-btn');
 if(!device||!trigger)return;
 const closeSvg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg>';
 const overlay=document.createElement('div');
 overlay.className='ct-zoom';
 overlay.setAttribute('role','dialog');
 overlay.setAttribute('aria-modal','true');
 overlay.setAttribute('aria-label','Aperçu agrandi de la page');
 overlay.innerHTML='<div class="ct-zoom-stage"><div class="ct-device ct-device-zoom"><div class="ct-chrome" aria-hidden="true"><span></span><span></span><span></span></div><div class="ct-screens ct-screens-zoom"></div></div></div><button class="ct-zoom-close" type="button" aria-label="Fermer l’aperçu">'+closeSvg+'</button>';
 document.body.appendChild(overlay);
 const zoomDevice=overlay.querySelector('.ct-device-zoom');
 const zoomScreens=overlay.querySelector('.ct-screens-zoom');
 let lastFocus=null;
 function open(){
  const active=device.querySelector('.ct-screen.is-active');
  const shot=!!(active&&active.classList.contains('has-shot'));
  zoomScreens.innerHTML=active?active.outerHTML:'';
  overlay.classList.toggle('is-shot',shot);
  zoomDevice.style.setProperty('--ar',shot?'1.839':'1.538');
  lastFocus=document.activeElement;
  overlay.classList.add('is-open');
  document.documentElement.classList.add('zoom-locked');
  overlay.querySelector('.ct-zoom-close').focus({preventScroll:true});
 }
 function close(){
  overlay.classList.remove('is-open');
  document.documentElement.classList.remove('zoom-locked');
  if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});
 }
 trigger.addEventListener('click',function(e){e.stopPropagation();open()});
 device.addEventListener('click',open);
 overlay.addEventListener('click',function(e){if(!e.target.closest('.ct-device-zoom'))close()});
 overlay.querySelector('.ct-zoom-close').addEventListener('click',close);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&overlay.classList.contains('is-open'))close()});
})();
const calmMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function typeText(el){
  if(!el||el.dataset.typing==='on')return;
  const full=el.dataset.text||'';
  if(calmMotion()){el.textContent=full;return}
  clearInterval(Number(el.dataset.timer||0));
  el.dataset.typing='on';
  el.textContent='';
  let index=0;
  const timer=setInterval(()=>{
    index+=1;
    el.textContent=full.slice(0,index);
    if(index>=full.length){clearInterval(timer);el.dataset.typing='';el.dataset.timer='0'}
  },52);
  el.dataset.timer=String(timer);
}
function resetText(el){
  if(!el)return;
  clearInterval(Number(el.dataset.timer||0));
  el.dataset.typing='';el.dataset.timer='0';
  el.textContent='';
}
function fillText(el){
  if(!el)return;
  clearInterval(Number(el.dataset.timer||0));
  el.dataset.typing='';el.dataset.timer='0';
  el.textContent=el.dataset.text||'';
}

// Section « Comment commencer » : un seul minuteur fait avancer les étapes et les cartes.
const howFlow=document.querySelector('.how-flow');
if(howFlow){
  const tabs=[...howFlow.querySelectorAll('.hf-tab')];
  const panels=[...howFlow.querySelectorAll('.hf-panel')];
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const perStep=4200;
  let index=0,paused=false,visible=false,timer=null,firstPaint=true;
  const totalSteps=howTabs.length*3;
  function paint(){
    const tabIndex=Math.floor(index/3),within=index%3;
    tabs.forEach((tab,i)=>{
      const active=i===tabIndex;
      tab.setAttribute('aria-selected',String(active));
      tab.tabIndex=active?0:-1;
      tab.classList.toggle('is-active',active);
      const bar=tab.querySelector('.hf-progress span');
      if(bar)bar.style.width=active?(((within+1)/3)*100).toFixed(2)+'%':'0%';
    });
    panels.forEach((panel,i)=>panel.classList.toggle('is-open',i===tabIndex));
    const currentPanel=panels[tabIndex];
    if(currentPanel)[...currentPanel.querySelectorAll('.hf-card')].forEach((card,i)=>{
      const isCurrent=i===within;
      const wasCurrent=card.classList.contains('is-current');
      card.classList.toggle('is-current',isCurrent);
      const typed=card.querySelector('.hf-typed');
      if(isCurrent){
        if(!wasCurrent||firstPaint){resetText(typed);typeText(typed)}
      }else{
        fillText(typed);
      }
    });
    firstPaint=false;
  }
  function schedule(){
    clearInterval(timer);
    if(calm)return;
    timer=setInterval(()=>{if(!paused&&visible){index=(index+1)%totalSteps;paint()}},perStep);
  }
  function jump(step){index=Math.max(0,Math.min(totalSteps-1,step));paint()}
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>jump(i*3));
    tab.addEventListener('keydown',event=>{
      if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(event.key))return;
      event.preventDefault();
      const current=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');
      const next=(current+(['ArrowDown','ArrowRight'].includes(event.key)?1:-1)+tabs.length)%tabs.length;
      jump(next*3);tabs[next].focus();
    });
  });
  panels.forEach((panel,panelIndex)=>[...panel.querySelectorAll('.hf-card')].forEach((card,cardIndex)=>{
    card.tabIndex=0;
    card.addEventListener('click',event=>{if(event.target.closest('a'))return;jump(panelIndex*3+cardIndex)});
    card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();jump(panelIndex*3+cardIndex)}});
  }));
  howFlow.addEventListener('pointerenter',()=>{paused=true});
  howFlow.addEventListener('pointerleave',()=>{paused=false});
  howFlow.addEventListener('focusin',()=>{paused=true});
  howFlow.addEventListener('focusout',()=>{paused=false});
  if('IntersectionObserver'in window){
    const watcher=new IntersectionObserver(entries=>entries.forEach(entry=>{visible=entry.isIntersecting}),{threshold:.25});
    watcher.observe(howFlow);
  }else{visible=true}
  paint();schedule();
}

// Onde au clic, comme un appui réel, sur les boutons et les onglets du site.
document.addEventListener('pointerdown',event=>{
  const target=event.target.closest('.pill, .hf-tab, .ct-tabs button, .hf-card, .book-card-image, .social-card');
  if(!target)return;
  if(calmMotion())return;
  const styles=getComputedStyle(target);
  if(styles.position==='static')target.style.position='relative';
  if(styles.overflow!=='hidden')target.style.overflow='hidden';
  const rect=target.getBoundingClientRect();
  const size=Math.max(rect.width,rect.height)*1.4;
  const ripple=document.createElement('span');
  ripple.className='tap-ripple';
  ripple.style.width=ripple.style.height=size+'px';
  ripple.style.left=(event.clientX-rect.left-size/2)+'px';
  ripple.style.top=(event.clientY-rect.top-size/2)+'px';
  target.appendChild(ripple);
  setTimeout(()=>ripple.remove(),620);
});

// Section « Ce qui change » : les cartes apparaissent en décalage puis leurs vignettes bouclent.
const featuresBento=document.querySelector('.fb-sec');
if(featuresBento){
  if('IntersectionObserver'in window){
    const watcher=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){
        featuresBento.classList.add('is-shown');
        setTimeout(()=>featuresBento.classList.add('is-running'),260);
      }
    }),{threshold:.16});
    watcher.observe(featuresBento);
  }else{
    featuresBento.classList.add('is-shown','is-running');
  }
}

// ===== Page Les livres : le sélecteur guide vers le bon guide =====
(function initShop(){
  const cards=[...document.querySelectorAll('.shop-card')];
  if(!cards.length)return;
  const out=document.querySelector('#shop-pick-out');
  document.querySelectorAll('.shop-chip').forEach(chip=>{
    chip.addEventListener('click',()=>{
      const id=chip.dataset.pick;
      document.querySelectorAll('.shop-chip').forEach(c=>c.classList.toggle('is-on',c===chip));
      cards.forEach(c=>c.classList.toggle('is-picked',c.dataset.book===id));
      const card=cards.find(c=>c.dataset.book===id);
      if(out&&card){
        out.textContent=card.dataset.out||'';
        out.classList.remove('is-pop');
        void out.offsetWidth;
        out.classList.add('is-pop');
      }
      if(card){
        const calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        card.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});
      }
    });
  });
})();

// ===== Page « Comment acheter » : le sommaire de droite suit la lecture =====
(function initDoc(){
  const links=[...document.querySelectorAll('.doc-toc a, .doc-group a[href^="#"]')];
  if(!links.length)return;
  const order=[],seen=new Set();
  links.forEach(a=>{const h=a.getAttribute('href');if(seen.has(h))return;const el=document.querySelector(h);if(!el)return;seen.add(h);order.push([h,el])});
  if(!order.length)return;
  let current=order[0][0];
  function spy(){
    let active=order[0][0];
    for(const [h,el] of order){if(el.getBoundingClientRect().top<=170)active=h}
    if(active===current&&document.querySelector('.is-current'))return;
    current=active;
    links.forEach(a=>{
      const on=a.getAttribute('href')===active;
      a.classList.toggle('is-current',on);
      if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll',spy,{passive:true});
  addEventListener('resize',spy);
  spy();
})();

// ===== Page « La communauté » : la démo — une souris qui s’abonne, réseau après réseau =====
(function initCmDemo(){
  const demos=[...document.querySelectorAll('.cm-demo')];
  if(!demos.length)return;
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  demos.forEach(demo=>{
    const rows=[...demo.querySelectorAll('.cm-demo-row')];
    const cursor=demo.querySelector('.cm-cursor');
    const ripple=demo.querySelector('.cm-ripple');
    const log=demo.querySelector('.cm-demo-log');
    if(!rows.length||!cursor)return;
    let on=false, gen=0;
    const sleep=ms=>new Promise(r=>setTimeout(r,ms));
    const say=t=>{if(log)log.textContent=t};
    const place=(x,y,instant)=>{
      if(instant)cursor.style.transition='none';
      cursor.style.transform=`translate(${x}px,${y}px)`;
      if(instant)requestAnimationFrame(()=>{cursor.style.transition=''});
    };
    const point=row=>{
      const b=row.querySelector('.cm-demo-btn').getBoundingClientRect(), d=demo.getBoundingClientRect();
      return [b.left-d.left+b.width*.52, b.top-d.top+b.height*.5];
    };
    const press=()=>{
      cursor.classList.add('is-press');
      void ripple.offsetWidth;
      ripple.classList.add('go');
      setTimeout(()=>{cursor.classList.remove('is-press');ripple.classList.remove('go')},640);
    };
    const rest=()=>{
      const d=demo.getBoundingClientRect();
      cursor.style.opacity='0';
      place(d.width*.6, d.height*.88, true);
    };
    const done=()=>{rows.forEach(r=>r.classList.add('is-done'));say('Quatre réseaux, quatre clics.');rest()};
    async function loop(){
      const my=++gen;
      while(on&&my===gen&&!calm.matches){
        rows.forEach(r=>r.classList.remove('is-done','is-hover'));
        say('Un clic, et c’est fait.');
        cursor.classList.remove('is-press');
        rest();
        await sleep(260);
        if(my!==gen||!on)return;
        cursor.style.opacity='1';
        await sleep(520);
        for(const row of rows){
          if(my!==gen||!on)return;
          rows.forEach(r=>r.classList.remove('is-hover'));
          const [x,y]=point(row);
          place(x,y);
          await sleep(860);
          if(my!==gen||!on)return;
          row.classList.add('is-hover');
          await sleep(150);
          press();
          await sleep(280);
          row.classList.remove('is-hover');
          row.classList.add('is-done');
          say(row.dataset.done||'Abonné');
          await sleep(440);
        }
        if(my!==gen||!on)return;
        say('Quatre réseaux, quatre clics.');
        await sleep(1600);
        if(my!==gen||!on)return;
        rows.forEach(r=>r.classList.remove('is-hover'));
        cursor.style.opacity='0';
        await sleep(760);
      }
    }
    function stop(){on=false;gen++}
    function start(){if(on)return;on=true;loop()}
    function applyCalm(){
      if(calm.matches){stop();done()}
      else start();
    }
    applyCalm();
    document.addEventListener('visibilitychange',()=>{document.hidden?stop():applyCalm()});
    calm.addEventListener?.('change',applyCalm);
    addEventListener('pagehide',stop);
  });
})();

// ===== Page « Contact » : la démo — le curseur remplit le formulaire et l’envoie =====
(function initCtDemo(){
  const stage=document.querySelector('.ct-browser');
  if(!stage)return;
  const cursor=stage.querySelector('.ct-cursor');
  const ripple=stage.querySelector('.cm-ripple');
  const fields=[...stage.querySelectorAll('.ct-field')];
  const send=stage.querySelector('[data-send]');
  if(!cursor||!fields.length||!send)return;
  const texts=['Awa Diallo','awa.diallo@mail.com','Une commande','Bonjour, je n’ai pas reçu le lien du guide après le paiement. Pouvez-vous m’aider ?'];
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  let on=false, gen=0;
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const place=(x,y,instant)=>{
    if(instant)cursor.style.transition='none';
    cursor.style.transform=`translate(${x}px,${y}px)`;
    if(instant)requestAnimationFrame(()=>{cursor.style.transition=''});
  };
  const point=el=>{
    const b=el.getBoundingClientRect(), d=stage.getBoundingClientRect();
    return [b.left-d.left+b.width*.18, b.top-d.top+Math.min(b.height*.5,24)];
  };
  const clear=()=>{
    fields.forEach(f=>{f.querySelector('.ct-typed').textContent='';f.classList.remove('is-focus')});
    send.classList.remove('is-hover');
    stage.classList.remove('is-sent');
    cursor.classList.remove('is-press');
    cursor.style.opacity='0';
  };
  async function fill(field,text,my){
    const span=field.querySelector('.ct-typed');
    const step=text.length>60?16:34;
    for(let i=1;i<=text.length;i++){
      if(my!==gen||!on)return;
      span.textContent=text.slice(0,i);
      await sleep(step);
    }
  }
  function finish(){fields.forEach((f,i)=>{f.querySelector('.ct-typed').textContent=texts[i]||'';f.classList.remove('is-focus')});stage.classList.add('is-sent')}
  async function loop(){
    const my=++gen;
    while(on&&my===gen&&!calm.matches){
      clear();
      const d=stage.getBoundingClientRect();
      place(d.width*.66,d.height*.92,true);
      await sleep(300);
      if(my!==gen||!on)return;
      cursor.style.opacity='1';
      await sleep(420);
      for(const [i,field] of fields.entries()){
        if(my!==gen||!on)return;
        const input=field.querySelector('.ct-input');
        const [x,y]=point(input);
        place(x,y);
        await sleep(560);
        if(my!==gen||!on)return;
        field.classList.add('is-focus');
        await fill(field,texts[i]||'',my);
        await sleep(180);
        if(my!==gen||!on)return;
        field.classList.remove('is-focus');
      }
      const [sx,sy]=point(send);
      place(sx,sy);
      await sleep(660);
      if(my!==gen||!on)return;
      send.classList.add('is-hover');
      await sleep(160);
      cursor.classList.add('is-press');
      void ripple.offsetWidth;
      ripple.classList.add('go');
      setTimeout(()=>{cursor.classList.remove('is-press');ripple.classList.remove('go')},620);
      await sleep(340);
      if(my!==gen||!on)return;
      send.classList.remove('is-hover');
      stage.classList.add('is-sent');
      await sleep(420);
      if(my!==gen||!on)return;
      cursor.style.opacity='0';
      await sleep(2400);
      if(my!==gen||!on)return;
      await sleep(700);
    }
  }
  function stop(){on=false;gen++}
  function start(){if(on)return;on=true;loop()}
  function apply(){
    if(calm.matches){stop();finish();cursor.style.opacity='0'}
    else{stage.classList.remove('is-sent');start()}
  }
  apply();
  document.addEventListener('visibilitychange',()=>{document.hidden?stop():apply()});
  calm.addEventListener?.('change',apply);
  addEventListener('pagehide',stop);
})();

// ===== Page « Contact » : le message part au tableau de bord =====
(function initCtForm(){
  const form=document.querySelector('.ct-f');
  if(!form)return;
  const ok=form.querySelector('.ct-f-ok');
  const ko=form.querySelector('.ct-f-ko');
  const bouton=form.querySelector('button[type="submit"]');
  const val=n=>{const el=form.querySelector(`[name="${n}"]`);return el&&el.value?el.value.trim():''};
  const dire=(texte,bon)=>{
    if(ok)ok.hidden=!bon;
    if(ko){ko.hidden=bon;ko.textContent=bon?'':texte;}
    if(!bon&&ko&&!ko.textContent)ko.textContent=texte;
  };
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const nom=val('nom'),mail=val('mail'),sujet=val('sujet')||'Une question',msg=val('msg'),site=val('site');
    if(ko){ko.hidden=true;ko.textContent='';}
    if(nom.length<2){dire('Indique ton nom (deux lettres au moins).',false);return;}
    if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(mail)){dire('Cette adresse e-mail ne semble pas valide.',false);return;}
    if(msg.length<10){dire('Écris au moins une phrase (dix caractères).',false);return;}
    const texteBouton=bouton?bouton.textContent:'';
    if(bouton){bouton.disabled=true;bouton.textContent='Envoi…';}
    try{
      const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({nom,mail,sujet,msg,site,page:location.pathname})});
      const j=await r.json().catch(()=>({}));
      if(r.ok&&j.ok){
        form.reset();
        dire(j.message||'Message reçu. Réponse sous 24 heures.',true);
        if(bouton){bouton.textContent='Envoyé';bouton.disabled=true;}
        return;
      }
      dire(j.error||'Le message n’est pas parti. Réessaie, ou écris à kheopset@gmail.com.',false);
    }catch(err){
      dire('Pas de connexion. Réessaie, ou écris à kheopset@gmail.com.',false);
    }
    if(bouton){bouton.disabled=false;bouton.textContent=texteBouton;}
  });
})();

// ===== Page « Mentions légales » : le bouton Copier, comme sur la référence =====
(function initDocCopy(){
  const btn=document.querySelector('[data-copy]');
  if(!btn)return;
  const label=btn.querySelector('[data-copy-label]');
  const body=document.querySelector('.doc-body');
  if(!body)return;
  btn.addEventListener('click',()=>{
    const text=body.innerText.replace(/\n{3,}/g,'\n\n').trim();
    const done=()=>{btn.classList.add('is-done');if(label)label.textContent='Copié';
      setTimeout(()=>{btn.classList.remove('is-done');if(label)label.textContent='Copier';},2000)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done).catch(done);
    else done();
  });
})();

/* ---- v64 : le livre suit la souris, le feuilleté se tourne au doigt ---- */
(function(){
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tilt=(host,el)=>{
  if(!host||!el||!fine)return;
  host.addEventListener('pointermove',e=>{
   const r=host.getBoundingClientRect();
   const dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
   el.style.setProperty('--ry',(dx*17).toFixed(2)+'deg');
   el.style.setProperty('--rx',(-dy*11).toFixed(2)+'deg');
   el.style.setProperty('--lift','-7px');
  },{passive:true});
  host.addEventListener('pointerleave',()=>{
   el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg');el.style.setProperty('--lift','0px');
  });
 };
 const plate=document.querySelector('.pd-plate');
 tilt(plate,plate&&plate.querySelector('.book3d-in'));
 document.querySelectorAll('.pd-more-card').forEach(card=>tilt(card,card.querySelector('.book3d-in')));

 const bar=document.querySelector('.pd-sticky');
 if(!bar)return;
 const hero=document.querySelector('.pd-hero'),order=document.querySelector('.pd-order');
 const check=()=>{
  const past=hero?hero.getBoundingClientRect().bottom<40:true;
  const oTop=order?order.getBoundingClientRect().top:1e9;
  const nearEnd=document.body.scrollHeight-(scrollY+innerHeight)<160;
  bar.classList.toggle('is-on',innerWidth<700&&past&&oTop>innerHeight*.6&&!nearEnd);
 };
 addEventListener('scroll',check,{passive:true});addEventListener('resize',check);check();
})();

/* ---- v67 : le sommaire tourne autour d'un cylindre ---- */
(function(){
 const band=document.querySelector('[data-band]');
 if(!band)return;
 const scene=band.querySelector('[data-band-scene]');
 const src=band.querySelector('[data-band-src]');
 if(!scene||!src)return;
 const cards=[...src.children].map(c=>c.outerHTML);
 if(!cards.length)return;
 const N=cards.length,SLICES=16,CAMERA=2.2,MAXW=66;
 let uid=0;
 const styleEl=document.createElement('style');
 document.head.appendChild(styleEl);
 const arcSpec=b=>(CAMERA-1+Math.cos(b))/(2*CAMERA*Math.sin(b));
 const params=W=>W<600?{t:66,c:54,g:8,a:1.02,sp:6.5}:W<1000?{t:64,c:62,g:7,a:1.14,sp:6}:{t:62,c:70,g:7,a:1.22,sp:6.5};

 function build(){
  const W=band.clientWidth,H=band.clientHeight;
  if(W<60||H<60)return;
  const p=params(W),bend=p.c*Math.PI/180;
  const h=Math.min(p.t/100*H,(MAXW/100*W)/p.a);
  const radius=W*arcSpec(bend);
  if(!(h>0)||!(radius>0))return;
  const unit=(h/radius)*180/Math.PI;
  const pitch=(p.a+p.g/100)*unit;
  const limit=p.c+p.a*unit/2;
  const columns=Math.min(24,Math.max(2,Math.ceil(2*limit/pitch)));
  const sweep=Math.min(columns*pitch/2,360);
  const lim=Math.min(sweep,limit);
  const cw=h*p.a,share=cw/SLICES,R=+radius.toFixed(2);
  const turn=d=>`translateZ(${R}px) rotateY(${(+d).toFixed(4)}deg) translateZ(-${R}px)`;
  const hide=Math.max(0,((sweep-lim)/(2*sweep||1))*100);
  const name='smOrbit'+(++uid),dur=+(columns*p.sp).toFixed(2);
  styleEl.textContent='@keyframes '+name+'{from{transform:'+turn(-sweep)+'}to{transform:'+turn(sweep)+'}'+
   '0%,'+hide.toFixed(4)+'%,'+(100-hide).toFixed(4)+'%,100%{visibility:hidden}'+
   (hide+0.001).toFixed(4)+'%,'+(100-hide-0.001).toFixed(4)+'%{visibility:visible}}';

  scene.style.perspective=(R*CAMERA).toFixed(2)+'px';
  scene.style.perspectiveOrigin='50% 50%';
  scene.innerHTML='';

  for(let t=0;t<columns;t++){
   const first=columns-1-t;
   const tile=document.createElement('div');
   tile.className='sm-tile';
   const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
   tile.style.cssText='left:'+((W-cw)/2).toFixed(2)+'px;top:'+(H/2-h/2).toFixed(2)+'px;width:'+cw.toFixed(2)+'px;height:'+h.toFixed(2)+'px;'
    +(still?'transform:'+turn(-sweep+t*pitch):'animation:'+name+' '+dur+'s linear '+(-t*p.sp).toFixed(3)+'s infinite');
   let idx=((first%N)+N)%N,laps=0;
   const faces=[];
   for(let k=0;k<SLICES;k++){
    const sl=document.createElement('div');
    sl.className='sm-slice'+(k===0?' is-first':'')+(k===SLICES-1?' is-last':'');
    const ang=(p.a/2-(k+0.5)*(p.a/SLICES))*unit;
    const wid=k===SLICES-1?share:share+1;
    sl.style.cssText='left:'+(cw/2-share/2).toFixed(2)+'px;width:'+wid.toFixed(2)+'px;height:'+h.toFixed(2)+'px;transform:'+turn(ang);
    const face=document.createElement('div');
    face.className='sm-face';
    face.style.cssText='left:'+(-k*share).toFixed(2)+'px;width:'+cw.toFixed(2)+'px;height:'+h.toFixed(2)+'px';
    face.innerHTML=cards[idx];
    sl.appendChild(face);faces.push(face);tile.appendChild(sl);
   }
   tile.addEventListener('animationiteration',()=>{
    laps++;
    const i=((laps*columns+first)%N+N)%N;
    if(i===idx)return;idx=i;
    for(const f of faces)f.innerHTML=cards[i];
   });
   scene.appendChild(tile);
  }
  band.classList.add('is-ready');
 }

 let raf=0;
 const queue=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;build();});};
 build();
 if(window.ResizeObserver)new ResizeObserver(queue).observe(band);
 else addEventListener('resize',queue);
 if(window.IntersectionObserver){
  new IntersectionObserver(es=>{band.classList.toggle('is-paused',!es[0].isIntersecting);},{threshold:0}).observe(band);
 }
})();

/* ---- v70 : la barre passe à l'encre quand la scène noire est dessous ---- */
(function(){
 const head=document.querySelector('.site-head');
 const dark=[...document.querySelectorAll('[data-nav-dark]')];
 if(!head||!dark.length)return;
 let raf=0,on=null;
 const tick=()=>{
  raf=0;
  const line=100;
  let hit=false;
  for(const s of dark){
   const r=s.getBoundingClientRect();
   if(r.top<line&&r.bottom>0){hit=true;break;}
  }
  if(hit!==on){on=hit;head.classList.toggle('is-dark',hit);}
 };
 const queue=()=>{if(!raf)raf=requestAnimationFrame(tick);};
 tick();
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',queue);
})();

/* ---- v70 : deux scènes épinglées ------------------------------------
   Le défilement n'anime pas des choses : il écrit une position. Chaque
   élément lit --enter (0 → 1) et --exit (0 → 1) et en tire sa profondeur.
   Rien n'est joué au temps, tout est joué au geste du lecteur. */
(function(){
 const scenes=[...document.querySelectorAll('[data-pin]')];
 if(!scenes.length)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=v=>v<0?0:v>1?1:v;
 const parts=scenes.map(s=>{
  s.classList.add('is-live');
  return {
   s,
   track:s.querySelector('.ln-track'),
   items:[...s.querySelectorAll('[data-item]')],
   lis:[...s.querySelectorAll('[data-li]')],
   dots:[...s.querySelectorAll('[data-dot]')],
   ghost:s.querySelector('[data-ghost]'),
   last:-1
  };
 });
 let raf=0,frozen=false;
 const paint=()=>{
  raf=0;
  const vh=innerHeight||800;
  for(const o of parts){
   if(!o.track)continue;
   const r=o.track.getBoundingClientRect();
   if(r.bottom<-120||r.top>vh+120)continue;
   const span=Math.max(1,r.height-vh);
   const p=clamp(-r.top/span);
   o.s.style.setProperty('--p',p.toFixed(4));
   const n=o.items.length;
   if(!n)continue;
   const phase=p*n;
   const turn=o.s.dataset.pin==='deck';
   for(let i=0;i<n;i++){
    const u=phase-i;
    /* deck : la page ne s'efface pas, elle se tourne et découvre la suivante.
       La dernière reste ouverte : on ne tourne pas la page de la fin. */
    const exit=i===n-1?0:clamp((u-.38)/(turn?.36:.14));
    const enter=turn?0:clamp((u+.52)/.14);
    const back=clamp(-u,0,1);
    const el=o.items[i];
    el.style.setProperty('--exit',exit.toFixed(4));
    el.style.setProperty('--enter',enter.toFixed(4));
    el.style.setProperty('--back',back.toFixed(4));
    el.style.setProperty('--fade',clamp((exit-.86)/.14).toFixed(4));
    el.classList.toggle('is-on',u>-.5&&u<.5);
   }
   const idx=Math.min(n-1,Math.max(0,Math.floor(phase+.5)));
   if(idx!==o.last){
    o.last=idx;
    for(let i=0;i<o.lis.length;i++)o.lis[i].classList.toggle('is-on',i===idx);
    for(let i=0;i<o.dots.length;i++)o.dots[i].classList.toggle('is-on',i===idx);
    if(o.ghost)o.ghost.textContent=(idx<9?'0':'')+(idx+1);
   }
  }
 };
 const queue=()=>{if(raf||frozen)return;raf=requestAnimationFrame(paint);};
 /* mouvement réduit : la scène reste une pile lisible, sans épinglage */
 const still=()=>{
  frozen=true;
  for(const o of parts)o.s.classList.remove('is-live');
  for(const o of parts)for(const el of o.items){el.style.removeProperty('--enter');el.style.removeProperty('--exit');}
 };
 if(reduce.matches){still();}
 else{
  paint();
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue);
  addEventListener('orientationchange',queue);
 }
 if(reduce.addEventListener)reduce.addEventListener('change',()=>{if(reduce.matches)still();else{frozen=false;paint();queue();}});
})();


/* ---- v71 : le guichet de « Comment acheter » --------------------------- */
(function(){
 const stage=document.querySelector('[data-tilt]');
 if(!stage)return;
 const btns=[...document.querySelectorAll('[data-tk-btn]')];
 const tickets=[...document.querySelectorAll('[data-ticket]')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 tickets.forEach(t=>t.removeAttribute('hidden'));
 const go=i=>{
  btns.forEach((b,j)=>{
   const on=j===i;
   b.classList.toggle('is-on',on);
   b.setAttribute('aria-selected',on?'true':'false');
   b.tabIndex=on?0:-1;
  });
  tickets.forEach((t,j)=>{
   const on=j===i;
   t.classList.toggle('is-on',on);
   t.setAttribute('aria-hidden',on?'false':'true');
   if(on)t.style.setProperty('--rx','0deg'),t.style.setProperty('--ry','0deg');
  });
 };
 btns.forEach((b,i)=>{
  b.addEventListener('click',()=>go(i));
  b.addEventListener('keydown',e=>{
   const k=e.key;
   if(!['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(k))return;
   let n=i;
   if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%btns.length;
   else if(k==='ArrowUp'||k==='ArrowLeft')n=(i-1+btns.length)%btns.length;
   else if(k==='Home')n=0;else n=btns.length-1;
   go(n);btns[n].focus();e.preventDefault();
  });
 });
 /* inclinaison au survol : le billet suit le curseur */
 if(!reduce&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  stage.addEventListener('pointermove',e=>{
   const t=tickets.find(x=>x.classList.contains('is-on'));
   if(!t)return;
   const r=stage.getBoundingClientRect();
   const px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
   t.style.setProperty('--ry',(px*11).toFixed(2)+'deg');
   t.style.setProperty('--rx',(-py*7).toFixed(2)+'deg');
  });
  stage.addEventListener('pointerleave',()=>{
   const t=tickets.find(x=>x.classList.contains('is-on'));
   if(!t)return;
   t.style.setProperty('--ry','0deg');
   t.style.setProperty('--rx','0deg');
  });
 }
})();

/* ---- v72 : la devise s'ouvre sous son bouton --------------------------- */
(function(){
 const btn=document.querySelector('[data-cur-btn]');
 const menu=document.querySelector('[data-cur-menu]');
 const sel=document.querySelector('#currency');
 if(!btn||!menu||!sel)return;
 const code=btn.querySelector('[data-cur-code]');
 const opts=[...menu.querySelectorAll('[data-cur-opt]')];
 const sync=()=>{
  const v=sel.value||'XAF';
  if(code)code.textContent=v;
  for(const o of opts)o.setAttribute('aria-selected',o.dataset.curOpt===v?'true':'false');
  btn.setAttribute('aria-label','Devise des prix : '+v+' — changer');
 };
 const open=on=>{
  menu.hidden=!on;
  btn.setAttribute('aria-expanded',on?'true':'false');
  if(on){
   const cur=opts.find(o=>o.getAttribute('aria-selected')==='true')||opts[0];
   if(cur)cur.focus();
  }
 };
 btn.addEventListener('click',e=>{
  e.stopPropagation();
  open(menu.hidden);
 });
 btn.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open(true);}
  else if(e.key==='Escape'){open(false);}
 });
 for(const o of opts){
  o.addEventListener('click',()=>{
   sel.value=o.dataset.curOpt;
   sel.dispatchEvent(new Event('change'));
   sync();
   open(false);
   btn.focus();
  });
  o.addEventListener('keydown',e=>{
   const i=opts.indexOf(o);
   if(e.key==='ArrowDown'){e.preventDefault();opts[(i+1)%opts.length].focus();}
   else if(e.key==='ArrowUp'){e.preventDefault();opts[(i-1+opts.length)%opts.length].focus();}
   else if(e.key==='Home'){e.preventDefault();opts[0].focus();}
   else if(e.key==='End'){e.preventDefault();opts[opts.length-1].focus();}
   else if(e.key==='Escape'){e.preventDefault();open(false);btn.focus();}
   else if(e.key==='Enter'||e.key===' '){e.preventDefault();o.click();}
  });
 }
 document.addEventListener('click',e=>{
  if(menu.hidden)return;
  if(menu.contains(e.target)||btn.contains(e.target))return;
  open(false);
 });
 sel.addEventListener('change',()=>{
  sync();
  const big=document.querySelector('.dev-big');
  if(big){
   big.classList.remove('is-roll');
   void big.offsetWidth;
   big.classList.add('is-roll');
  }
 });
 sync();
})();

/* ---- v79 : les scènes des heros de pages secondaires --------------------
   Elles ne tournent que lorsqu'elles sont à l'écran : hors champ, une
   animation en boucle ne coûte rien mais chauffe le téléphone pour rien. */
(function(){
 const stages=[...document.querySelectorAll('.s2-stage')];
 if(!stages.length)return;
 if(!('IntersectionObserver' in window)){stages.forEach(s=>s.classList.add('is-live'));return;}
 const io=new IntersectionObserver(list=>{
  list.forEach(e=>{
   if(!e.isIntersecting)return;
   e.target.classList.add('is-live');
   io.unobserve(e.target);
  });
 },{threshold:.3});
 stages.forEach(s=>io.observe(s));
})();

/* ==========================================================================
   v92 — formulaire de commande : vérification professionnelle et design épuré

   Deux principes, tenus des deux côtés (navigateur ET serveur) :
     • on refuse ce qui est FAUX (format) — avec la raison exacte ;
     • on ne bloque pas sur une SUSPICION (domaine mal orthographié) : on
       propose la correction, la personne décide.
   L'exemple de numéro suit le pays choisi et ne correspond à personne.
   ========================================================================== */

function countries(){
  return [
    {c:'CM',n:'Cameroun',d:'+237',min:9,max:9,pre:/^[26]/,ex:'6 12 34 56 78'},
    {c:'CI',n:'Côte d’Ivoire',d:'+225',min:8,max:10,ex:'07 12 34 56 78'},
    {c:'SN',n:'Sénégal',d:'+221',min:9,max:9,pre:/^7/,ex:'77 123 45 67'},
    {c:'ML',n:'Mali',d:'+223',min:8,max:8,ex:'70 12 34 56'},
    {c:'BF',n:'Burkina Faso',d:'+226',min:8,max:8,ex:'70 12 34 56'},
    {c:'BJ',n:'Bénin',d:'+229',min:8,max:10,ex:'97 12 34 56'},
    {c:'TG',n:'Togo',d:'+228',min:8,max:8,ex:'90 12 34 56'},
    {c:'GN',n:'Guinée',d:'+224',min:9,max:9,ex:'620 12 34 56'},
    {c:'GA',n:'Gabon',d:'+241',min:8,max:9,ex:'06 12 34 56'},
    {c:'CG',n:'Congo',d:'+242',min:9,max:9,ex:'06 123 45 67'},
    {c:'CD',n:'RD Congo',d:'+243',min:9,max:9,ex:'81 123 45 67'},
    {c:'TD',n:'Tchad',d:'+235',min:8,max:8,ex:'66 12 34 56'},
    {c:'CF',n:'Centrafrique',d:'+236',min:8,max:8,ex:'70 12 34 56'},
    {c:'RW',n:'Rwanda',d:'+250',min:9,max:9,ex:'78 123 45 67'},
    {c:'NG',n:'Nigeria',d:'+234',min:10,max:10,ex:'80 1234 5678'},
    {c:'GH',n:'Ghana',d:'+233',min:9,max:10,ex:'24 123 4567'},
    {c:'KE',n:'Kenya',d:'+254',min:9,max:9,ex:'71 123 45 67'},
    {c:'MA',n:'Maroc',d:'+212',min:9,max:9,pre:/^[67]/,ex:'6 12 34 56 78'},
    {c:'DZ',n:'Algérie',d:'+213',min:9,max:9,ex:'5 12 34 56 78'},
    {c:'TN',n:'Tunisie',d:'+216',min:8,max:8,ex:'20 123 456'},
    {c:'FR',n:'France',d:'+33',min:9,max:9,ex:'6 12 34 56 78'},
    {c:'BE',n:'Belgique',d:'+32',min:8,max:9,ex:'470 12 34 56'},
    {c:'CH',n:'Suisse',d:'+41',min:9,max:9,ex:'76 123 45 67'},
    {c:'LU',n:'Luxembourg',d:'+352',min:9,max:9,ex:'621 123 456'},
    {c:'CA',n:'Canada',d:'+1',min:10,max:10,ex:'514 123 4567'},
    {c:'US',n:'États-Unis',d:'+1',min:10,max:10,ex:'415 123 4567'},
    {c:'HT',n:'Haïti',d:'+509',min:8,max:8,ex:'34 12 34 56'},
    {c:'BR',n:'Brésil',d:'+55',min:10,max:11,ex:'11 91234 5678'},
    {c:'GB',n:'Royaume-Uni',d:'+44',min:10,max:10,ex:'7400 123456'},
    {c:'DE',n:'Allemagne',d:'+49',min:10,max:11,ex:'151 1234 5678'},
    {c:'ES',n:'Espagne',d:'+34',min:9,max:9,ex:'600 123 456'},
    {c:'IT',n:'Italie',d:'+39',min:9,max:10,ex:'320 123 4567'},
    {c:'PT',n:'Portugal',d:'+351',min:9,max:9,ex:'910 123 456'},
    {c:'NL',n:'Pays-Bas',d:'+31',min:9,max:9,ex:'6 1234 5678'},
    {c:'CN',n:'Chine',d:'+86',min:11,max:11,ex:'130 1234 5678'},
    {c:'IN',n:'Inde',d:'+91',min:10,max:10,ex:'90000 12345'},
    {c:'AE',n:'Émirats arabes unis',d:'+971',min:9,max:9,ex:'50 123 4567'},
    {c:'SA',n:'Arabie saoudite',d:'+966',min:9,max:9,ex:'50 123 4567'}
  ];
}

function countryOf(code){
  var l = countries();
  for (var i = 0; i < l.length; i++) if (l[i].c === code) return l[i];
  return l[0];
}

function countryOptions(){
  return countries().map(function(c){
    return '<option value="' + c.c + '">' + c.n + ' ' + c.d + '</option>';
  }).join('');
}

function phoneHint(code){
  var c = countryOf(code);
  var n = c.min === c.max ? String(c.min) : c.min + ' à ' + c.max;
  return n + ' chiffres, sans le ' + c.d + '. Exemple : ' + c.ex + '.';
}

function tick(){
  return '<svg class="ic co-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.8l4.2 4.2L19 6.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

function warnIcon(){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.8v5"/><path d="M12 16.1v.1"/></svg>';
}

/* ---------- email : la vérification porte sur la FORME de l'adresse ---------- */

/* Règles (RFC 5322 simplifiée, celles qu'appliquent les services sérieux) :
   une partie locale de 1 à 64 caractères, un seul @, un domaine en
   étiquettes de 1 à 63 caractères, une terminaison de 2 lettres minimum.
   On n'essaie pas de deviner si « yahoo » est bien écrit : ce n'est pas une
   erreur de forme, seulement une suspicion — traitée à part, sans bloquer. */
function emailParts(raw){
  var original = String(raw == null ? '' : raw);
  var v = original.trim();
  return { original:original, v:v, at:v.lastIndexOf('@') };
}

function checkEmail(raw){
  var p = emailParts(raw), v = p.v;
  if (!v) return { ok:false, field:'email', msg:'Indique ton adresse email : le guide y sera envoyé.' };
  if (/\s/.test(v)) return { ok:false, field:'email', msg:'Une adresse email ne contient pas d’espace.' };
  if (v.length > 254) return { ok:false, field:'email', msg:'Cette adresse est trop longue (254 caractères au maximum).' };
  var ats = v.split('@').length - 1;
  if (ats === 0) return { ok:false, field:'email', msg:'Il manque le @ dans cette adresse (exemple : prenom.nom@exemple.com).' };
  if (ats > 1) return { ok:false, field:'email', msg:'Il y a plusieurs @ dans cette adresse : il n’en faut qu’un seul.' };
  var local = v.slice(0, p.at), domain = v.slice(p.at + 1);
  if (!local) return { ok:false, field:'email', msg:'Il manque la partie avant le @ (ton nom, par exemple).' };
  if (local.length > 64) return { ok:false, field:'email', msg:'La partie avant le @ est trop longue (64 caractères au maximum).' };
  if (!/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/.test(local)) {
    return { ok:false, field:'email', msg:'Avant le @, seuls les lettres, chiffres, points, tirets et _ sont acceptés (pas d’espace, ni virgule, ni accent).' };
  }
  if (!domain) return { ok:false, field:'email', msg:'Il manque le domaine après le @ (exemple : gmail.com).' };
  var labels = domain.split('.');
  if (labels.length < 2) return { ok:false, field:'email', msg:'Le domaine est incomplet : il manque le point et la fin (exemple : gmail.com).' };
  for (var i = 0; i < labels.length; i++) {
    var lab = labels[i];
    if (!lab) return { ok:false, field:'email', msg:'Il y a deux points qui se suivent dans le domaine.' };
    if (lab.length > 63) return { ok:false, field:'email', msg:'Une partie du domaine est trop longue (63 caractères au maximum).' };
    if (!/^[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?$/.test(lab)) {
      return { ok:false, field:'email', msg:'Le domaine contient un caractère interdit : seuls les lettres, chiffres et tirets sont acceptés.' };
    }
  }
  var tld = labels[labels.length - 1];
  if (!/^[A-Za-z]{2,24}$/.test(tld) && !/^xn--[A-Za-z0-9-]{2,}$/i.test(tld)) {
    return { ok:false, field:'email', msg:'La fin de l’adresse doit faire au moins deux lettres (exemple : .com, .fr, .cm).' };
  }
  return { ok:true, field:'email', value: local + '@' + domain.toLowerCase() };
}

/* Suspicion de faute de frappe : jamais un refus, seulement une proposition.
   On compare le domaine aux messageries les plus utilisées, avec une distance
   qui compte aussi les lettres inversées (hotmial → hotmail). Une adresse
   parfaitement formée passe toujours : on ne bloque pas sur une intuition. */
function emailSuggestion(raw){
  var p = checkEmail(raw);
  if (!p.ok) return '';
  var addr = p.value, at = addr.lastIndexOf('@');
  var local = addr.slice(0, at), domain = addr.slice(at + 1);
  var connus = ['gmail.com','yahoo.com','yahoo.fr','hotmail.com','hotmail.fr','outlook.com','outlook.fr','icloud.com','proton.me','protonmail.com','live.com','orange.fr','wanadoo.fr','aol.com','gmx.com','zoho.com'];
  if (connus.indexOf(domain) !== -1) return '';

  /* distance de Damerau-Levenshtein (insertion, suppression, remplacement,
     inversion de deux lettres voisines) */
  function distance(a, b){
    if (Math.abs(a.length - b.length) > 2) return 99;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) { d[0][j] = j; }
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        var cout = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cout);
        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[a.length][b.length];
  }

  var fins = { con:'com', comm:'com', cpm:'com', vom:'com', ocm:'com', cm:'com', om:'com', co:'com', commm:'com', nte:'net', ner:'net', ne:'net', orgg:'org' };
  var parts = domain.split('.'), base = parts[0], tld = parts[parts.length - 1];
  for (var i = 0; i < connus.length; i++) {
    var cb = connus[i].split('.')[0], ct = connus[i].split('.')[1];
    if (base === cb && tld !== ct && fins[tld] === ct) return local + '@' + connus[i];
    if (tld === ct && distance(base, cb) === 1) return local + '@' + connus[i];
    if (distance(domain, connus[i]) === 1) return local + '@' + connus[i];
  }
  return '';
}

/* ---------- prénom / nom ---------- */
function checkName(raw, quoi){
  var v = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
  if (!v) return { ok:false, field:quoi === 'prénom' ? 'first_name' : 'last_name', msg:'Indique ton ' + quoi + '.' };
  if (v.length < 2) return { ok:false, msg:'Le ' + quoi + ' est trop court : deux lettres au minimum.' };
  if (v.length > 50) return { ok:false, msg:'Le ' + quoi + ' est trop long (50 caractères maximum).' };
  if (/[0-9]/.test(v)) return { ok:false, msg:'Le ' + quoi + ' ne contient pas de chiffres.' };
  if (!/^[\p{L}\p{M}][\p{L}\p{M}\s'’.-]*$/u.test(v)) {
    return { ok:false, msg:'Seules les lettres, les tirets et les apostrophes sont acceptés (pas de symbole).' };
  }
  return { ok:true, value:v };
}

/* ---------- téléphone : la longueur dépend du pays choisi ---------- */
function checkPhone(raw, code){
  var c = countryOf(code);
  var digits = String(raw == null ? '' : raw).replace(/[^0-9]/g, '');
  if (!digits) return { ok:false, msg:'Indique ton numéro de téléphone : Chariow en a besoin pour la commande.' };
  var dial = c.d.replace('+', '');
  if (digits.length > c.max && digits.indexOf(dial) === 0) digits = digits.slice(dial.length);
  if (digits.length === c.max + 1 && digits.charAt(0) === '0') digits = digits.slice(1);
  var n = c.min === c.max ? String(c.min) : c.min + ' à ' + c.max;
  if (digits.length < c.min || digits.length > c.max) {
    return { ok:false, msg:'Un numéro ' + c.n + ' compte ' + n + ' chiffres (exemple : ' + c.ex + ').' };
  }
  if (/^([0-9])\1+$/.test(digits)) return { ok:false, msg:'Ce numéro ne peut pas être fait du même chiffre répété.' };
  if (c.pre && !c.pre.test(digits)) {
    return { ok:false, msg:'Un numéro ' + c.n + ' commence par ' + String(c.pre).replace(/[\^\$\/\[\]]/g, '').split('').join(' ou ') + ' (exemple : ' + c.ex + ').' };
  }
  return { ok:true, value:digits };
}

/* ---------- vie du formulaire ---------- */
function initCheckout(){
  var form = document.querySelector('#checkout-form');
  if (!form) return;

  var status = document.querySelector('#checkout-status');
  var alertBox = document.querySelector('#checkout-alert');
  var btn = form.querySelector('button[type=submit]');
  var pays = form.elements['country_code'];
  var barre = document.querySelector('#co-progress-fill');
  var champs = ['first_name', 'last_name', 'email', 'phone'];

  function box(name){ return form.querySelector('[data-field="' + name + '"]'); }
  function input(name){ return form.elements[name]; }
  function errBox(name){ return document.querySelector('#co-' + name + '-err'); }
  function sugBox(){ return document.querySelector('#co-email-suggest'); }

  function etat(name, quoi, msg){
    var b = box(name);
    if (!b) return;
    b.classList.toggle('is-bad', quoi === 'bad');
    b.classList.toggle('is-ok', quoi === 'ok');
    input(name).setAttribute('aria-invalid', String(quoi === 'bad'));
    var e = errBox(name);
    if (e) {
      e.hidden = quoi !== 'bad';
      e.innerHTML = quoi === 'bad' ? warnIcon() + '<span>' + msg + '</span>' : '';
    }
  }

  function barre3(){
    var faits = 0;
    champs.forEach(function(n){
      var b = box(n);
      if (b && b.classList.contains('is-ok')) faits++;
    });
    if (barre) barre.style.width = Math.round(faits / champs.length * 100) + '%';
  }

  function verifie(name, silencieux){
    var v, res;
    if (name === 'first_name') v = checkName(input('first_name').value, 'prénom');
    else if (name === 'last_name') v = checkName(input('last_name').value, 'nom');
    else if (name === 'email') v = checkEmail(input('email').value);
    else if (name === 'phone') v = checkPhone(input('phone').value, pays.value);
    else v = { ok:true };

    if (v.ok) {
      etat(name, input(name).value.trim() ? 'ok' : '', '');
      if (name === 'email') suggestion();
    } else if (!silencieux) {
      etat(name, 'bad', v.msg);
    }
    barre3();
    return v;
  }

  /* proposition de correction : discrète, jamais bloquante */
  function suggestion(){
    var s = sugBox();
    if (!s) return;
    var p = emailSuggestion(input('email').value);
    if (!p) { s.hidden = true; s.innerHTML = ''; return; }
    s.hidden = false;
    s.innerHTML = '<span>Voulais-tu dire <b>' + p + '</b> ?</span>' +
      '<button type="button" id="co-use-suggest" data-value="' + p.replace(/"/g, '&quot;') + '">Corriger</button>';
  }

  function majExample(){
    var h = document.querySelector('#co-phone-hint');
    var c = countryOf(pays.value);
    if (h) h.textContent = phoneHint(pays.value);
    input('phone').placeholder = c.ex;
    input('phone').setAttribute('inputmode', 'numeric');
  }

  /* pré-remplissage : rien n'est repris d'une autre personne, seulement de
     la même navigateur, et jamais le téléphone */
  try {
    var fromUrl = routes.get('e') || '';
    var saved = fromUrl || localStorage.getItem('kheops-email');
    if (saved && !input('email').value) input('email').value = saved;
    var who = JSON.parse(localStorage.getItem('kheops-client') || '{}');
    if (who.first_name && !input('first_name').value) input('first_name').value = who.first_name;
    if (who.last_name && !input('last_name').value) input('last_name').value = who.last_name;
    if (who.country_code && pays.querySelector('option[value="' + who.country_code + '"]')) pays.value = who.country_code;
  } catch (e) {}
  majExample();
  champs.forEach(function(n){ if (String(input(n).value).trim()) verifie(n, true); });

  champs.forEach(function(name){
    var f = input(name);
    if (!f) return;
    f.addEventListener('blur', function(){
      if (!String(f.value).trim()) { etat(name, '', ''); barre3(); return; }
      verifie(name);
    });
    f.addEventListener('input', function(){
      var b = box(name);
      if (b && b.classList.contains('is-bad')) verifie(name);
      else if (b) { b.classList.remove('is-ok'); barre3(); }
      if (name === 'email' && sugBox() && !sugBox().hidden) suggestion();
    });
  });

  pays.addEventListener('change', function(){
    majExample();
    if (String(input('phone').value).trim()) verifie('phone');
  });

  /* la proposition de correction s'applique d'un clic, sans valider à la place */
  form.addEventListener('click', function(ev){
    var b = ev.target.closest ? ev.target.closest('#co-use-suggest') : null;
    if (!b) return;
    ev.preventDefault();
    input('email').value = b.getAttribute('data-value');
    verifie('email');
    input('email').focus();
    status.textContent = 'Adresse corrigée. Continue quand tu veux.';
  });

  form.addEventListener('submit', async function(ev){
    ev.preventDefault();
    if (form.dataset.busy === '1') return;

    var faux = [];
    champs.forEach(function(name){ if (!verifie(name, false).ok) faux.push(name); });

    if (faux.length) {
      var noms = { first_name:'prénom', last_name:'nom', email:'email', phone:'téléphone' };
      if (alertBox) {
        alertBox.hidden = false;
        alertBox.innerHTML = warnIcon() + '<span>' +
          (faux.length === 1 ? 'Une information à corriger' : 'Des informations à corriger (' + faux.length + ')') +
          ' : ' + faux.map(function(n){ return noms[n]; }).join(', ') + '.</span>';
      }
      var premier = input(faux[0]);
      premier.focus();
      if (premier.scrollIntoView) premier.scrollIntoView({ block:'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      status.textContent = '';
      return;
    }

    if (alertBox) alertBox.hidden = true;

    if (String(form.elements['ap_hp'] && form.elements['ap_hp'].value || '').trim()) {
      status.textContent = 'Envoi refusé. Recharge la page et réessaie.';
      return;
    }

    var data = new FormData(form);
    var mail = String(data.get('email') || '').trim();
    var prenom = String(data.get('first_name') || '').trim();
    var nom = String(data.get('last_name') || '').trim();
    var tel = String(data.get('phone') || '').trim();
    var code = String(data.get('country_code') || 'CM');

    try {
      localStorage.setItem('kheops-email', mail);
      localStorage.setItem('kheops-client', JSON.stringify({ first_name:prenom, last_name:nom, country_code:code }));
    } catch (e) {}

    form.dataset.busy = '1';
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    status.textContent = 'Préparation de ta commande…';

    try {
      var response = await fetch('/api/checkout', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({
          product:id, first_name:prenom, last_name:nom, email:mail,
          phone:tel, country_code:code, origin:'commande'
        })
      });
      var result = await response.json().catch(function(){ return {}; });

      if (result && result.checkout_url) {
        var u = new URL(result.checkout_url, location.href);
        if (u.protocol !== 'https:') throw new Error('Lien de paiement invalide.');
        status.textContent = 'Redirection vers la page de paiement Chariow…';
        location.assign(u.href);
        return;
      }

      if (response.status === 429) {
        status.textContent = 'Trop de tentatives d’affilée. Attends une minute, puis réessaie.';
        return;
      }

      if (!response.ok) {
        var champ = result && result.field;
        if (champ && input(champ)) {
          etat(champ, 'bad', result.error || 'Vérifie cette information.');
          input(champ).focus();
          if (alertBox) {
            alertBox.hidden = false;
            alertBox.innerHTML = warnIcon() + '<span>Une information à corriger : le détail est écrit sous le champ concerné.</span>';
          }
        }
        throw new Error((result && result.error) || 'Commande momentanément indisponible. Réessaie dans un instant.');
      }

      if (result.step === 'completed') status.textContent = 'Ta commande gratuite est confirmée. Vérifie ton email ou ton espace client Chariow.';
      else if (result.step === 'already_purchased') status.textContent = 'Tu possèdes déjà ce guide. Retrouve-le dans ton espace client Chariow.';
      else throw new Error('Réponse inattendue de Chariow. Écris-nous sur WhatsApp.');
    } catch (err) {
      var m = String(err && err.message || '');
      if (/Failed to fetch|NetworkError|Load failed/i.test(m)) m = 'Connexion interrompue : rien n’a été débité. Vérifie ton réseau et réessaie.';
      status.textContent = m || 'Service indisponible. Réessaie dans un instant.';
    } finally {
      form.dataset.busy = '';
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
    }
  });

  /* dernier remplissage : la barre montre où on en est sans rien demander */
  form.addEventListener('input', barre3);
  barre3();
}

/* ---- v93 · les prix barrés suivent chaque rendu de page ---- */
(function(){
  if (typeof document === 'undefined') return;
  const cible = document.querySelector('#app');
  if (!cible) return;
  let trame = 0;
  const poser = () => {
    cancelAnimationFrame(trame);
    trame = requestAnimationFrame(() => { try { appliquerPromos(); } catch (e) {} });
  };
  poser();
  if ('MutationObserver' in window) new MutationObserver(poser).observe(cible, { childList: true, subtree: true });
})();
