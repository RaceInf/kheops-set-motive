'use strict';
/* ==========================================================================
   Kheops Set — v200
   Une page, trois fiches, un tunnel, une page légale. Pas de framework, pas
   de dépendance : le paiement (api/) est intact, on ne fait que la vitrine.
   ========================================================================== */

const SITE = 'https://kheops-set-seven.vercel.app';

/* ---------- les icônes ---------------------------------------------------- */
const IC = {
  fleche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  cadenas: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="4.6" y="10.4" width="14.8" height="10" rx="2.6"/><path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4"/></svg>',
  gauche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
  marque: '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 3 30 29H2L16 3Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 14v9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
};

/* ---------- les guides ---------------------------------------------------- */
const books=[{id:'capital',pages:49,title:'Le Capital du Bâtisseur',price:7990,image:COVERS.capital,theme:'Finances & entourage',promise:'Garde ton argent et pose des limites à ta famille.',benefits:['Comprends où part ton argent.','Pose des limites avec ton entourage.','Construis des bases financières solides.'],problem:'Tu travailles, mais ton argent disparaît vite ? Les dépenses et les attentes des autres te freinent ?',result:'Fais le point sur tes dépenses. Protège tes ressources. Commence à bâtir un plan adapté à ta vie.',note:'Ce guide est éducatif. Il ne promet pas de revenus et ne remplace pas un conseil financier personnalisé.'},{id:'code',pages:24,title:'Le Code du Bâtisseur',price:3995,image:COVERS.code,theme:'Discipline & mentalité',promise:'Décide comme un responsable, pas comme un suiveur.',benefits:['Renforce ta discipline chaque jour.','Agis au lieu de toujours attendre.','Développe ta propre façon de penser.'],problem:'Tu as des projets, mais tu as du mal à rester constant ? Tu suis parfois les autres au lieu de choisir ta voie ?',result:'Découvre sept principes pour mieux penser, prendre tes décisions et avancer avec discipline.',note:'Des idées à lire à ton rythme. Garde celles qui correspondent à ta situation.'},{id:'protocole',pages:6,title:'Le Protocole d’Isolation',price:0,image:COVERS.protocole,theme:'Focus & énergie',promise:'Retrouve deux heures par jour. Gratuit.',benefits:['Repère ce qui te vide.','Pose des limites claires.','Garde du temps pour tes projets.'],problem:'Tu te sens épuisé ? Certaines distractions ou relations prennent toute ton énergie ?',result:'Fais le point sur ton entourage. Pose des limites saines. Réserve de la place à ce qui compte.',note:'Un outil de réflexion à adapter à ta vie. Cherche du soutien si une situation te met en danger.'}];

/* ---------- les prix publiés depuis le tableau de bord -------------------- */
/* /api/config.js pose window.__KH_CONFIG avant ce fichier : un prix changé
   dans le tableau de bord s'applique au rendu suivant, sans reconstruction. */
const KH = (typeof window !== 'undefined' && window.__KH_CONFIG) || null;
if (KH && KH.produits) {
  books.forEach((b) => {
    const p = KH.produits[b.id];
    if (!p) return;
    const prix = Number(p.prix);
    b.priceNormal = Number(p.prixNormal) || Number(b.price) || 0;
    b.promo = !!p.promo && b.priceNormal > prix;
    b.remise = Number(p.remise) || 0;
    if (Number.isFinite(prix) && prix >= 0) b.price = prix;
  });
}

/* ---------- le formulaire « écris-nous » ---------------------------------- */
function brancherContact() {
  const form = document.querySelector('.ct-f');
  if (!form) return;
  const ok = form.querySelector('.ct-f-ok');
  const ko = form.querySelector('.ct-f-ko');
  const bouton = form.querySelector('button[type="submit"]');
  const val = (n) => { const el = form.querySelector('[name="' + n + '"]'); return el && el.value ? el.value.trim() : ''; };
  const dire = (texte, bon) => {
    if (ok) ok.hidden = !bon;
    if (ko) { ko.hidden = bon; ko.textContent = bon ? '' : texte; }
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nom = val('nom'), mail = val('mail'), sujet = val('sujet') || 'Une question', msg = val('msg'), site = val('site');
    if (ko) { ko.hidden = true; ko.textContent = ''; }
    if (nom.length < 2) { dire('Indique ton nom (deux lettres au moins).', false); return; }
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(mail)) { dire('Cette adresse e-mail ne semble pas valide.', false); return; }
    if (msg.length < 10) { dire('Écris au moins une phrase (dix caractères).', false); return; }
    const texteBouton = bouton ? bouton.textContent : '';
    if (bouton) { bouton.disabled = true; bouton.textContent = 'Envoi…'; }
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, mail, sujet, msg, site, page: location.pathname })
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) {
        form.reset();
        dire(j.message || 'Message reçu. Réponse sous 24 heures.', true);
        if (bouton) { bouton.textContent = 'Envoyé'; bouton.disabled = true; }
        return;
      }
      dire(j.error || 'Le message n’est pas parti. Réessaie, ou écris à kheopset@gmail.com.', false);
    } catch (err) {
      dire('Pas de connexion. Réessaie, ou écris à kheopset@gmail.com.', false);
    }
    if (bouton) { bouton.disabled = false; bouton.textContent = texteBouton; }
  });
}

/* la promotion se voit sur le prix barré et la remise annoncée */
function appliquerPromos() {
  const map = new Map();
  books.forEach((b) => { if (b.promo && b.priceNormal > b.price) map.set(String(b.price), b); });
  if (!map.size) return;
  document.querySelectorAll('[data-xaf]').forEach((el) => {
    const b = map.get(String(el.dataset.xaf));
    if (!b) return;
    const hote = el.parentElement;
    if (!hote || hote.querySelector('.price-strike')) return;
    const barre = document.createElement('s');
    barre.className = 'price-strike';
    barre.textContent = fmt(b.priceNormal);
    hote.insertBefore(barre, el);
    if (!hote.querySelector('.promo-badge')) {
      const badge = document.createElement('span');
      badge.className = 'promo-badge';
      badge.textContent = '−' + b.remise + ' %';
      badge.title = 'Promotion en cours';
      hote.appendChild(badge);
    }
  });
}

/* ---------- les questions ------------------------------------------------- */
const faq=[
{q:'À qui s’adressent ces guides ?',a:'À ceux qui travaillent et qui, le 25, se demandent où est passé l’argent. À ceux qui envoient chez eux chaque mois, sans avoir jamais osé dire non. À ceux qui ont des idées et qui les regardent passer. Douala, Abidjan, Dakar, Kinshasa ou l’Europe : tu reconnaîtras les scènes.'},
{q:'Et si je gagne à peine de quoi vivre ?',a:'C’est justement là que tout commence. Le chapitre 5 du Capital s’appelle Le mythe du petit salaire. Tant que tu attends d’avoir « assez », tu attendras toute ta vie. Le premier geste ne coûte pas un million. Il coûte 5 % de ce que tu gagnes. Cinq mille francs sur cent mille. Prélevés le jour où l’argent tombe, avant tout le reste.',cta:'capital'},
{q:'Je suis une femme, ça me parle aussi ?',a:'Oui. Les histoires racontées sont celles d’hommes, parce que c’était le public du départ. Mais la tante qui appelle le cinq du mois ne choisit pas ton sexe. Ni le cousin qui te vide. Ni le salaire qui n’arrive jamais à la fin. Prends la méthode, laisse le décor.'},
{q:'Par lequel je commence ?',a:'Épuisé, avec un téléphone qui te mange : prends Le Protocole d’Isolation. Six pages, gratuit, tu peux commencer ce soir. Tu sais quoi faire mais tu ne le fais pas : prends Le Code du Bâtisseur. L’argent et ceux qui te le réclament : prends Le Capital du Bâtisseur.'},
{q:'C’est de la théorie ou il y a des exercices ?',a:'Chaque chapitre finit par une tâche, jamais par un résumé. Dans Le Capital, ça va de la règle des 72 heures à la boule de neige pour les dettes. Dans Le Code, chaque principe finit par son application. Si tu refermes le livre sans rien faire, le livre n’est pas en cause.'},
{q:'En combien de temps je vois quelque chose ?',a:'Trente jours suffisent pour un premier signe. Une dette qui baisse. Un compte qui ne se vide plus le 28. Le reste demande des mois, pas des semaines. Personne ici ne te donnera de date. Ceux qui en donnent vendent un rêve, pas une méthode.'},
{q:'Comment refuser de l’argent à ma famille sans la perdre ?',a:'Tu ne refuses pas l’amour. Tu fermes le robinet. Le chapitre 2 du Capital propose un budget mensuel pour l’aide : 5 % de tes revenus, pas plus. Quand ce budget est à zéro, la phrase ne change jamais : « Mon budget d’aide est fini pour ce mois. » Sans explication. Justifier, c’est déjà négocier. Ceux qui t’aiment comprennent. Les autres comptaient sur ton compte, pas sur toi.',cta:'capital'},
{q:'Comment savoir si c’est une urgence ou une habitude ?',a:'Un accident, une maladie, un toit qui menace de tomber : urgence. Un frère sans travail depuis deux ans, un oncle qui n’a pas payé son loyer : habitude. Le chapitre 2 met les deux dans la même balance. Tu choisis une fois. Financer l’incompétence des autres, c’est la financer toute ta vie.',cta:'capital'},
{q:'Ma famille dit que j’ai changé, que je suis égoïste.',a:'Tu as changé, oui : tu as arrêté d’être un distributeur. Attends-toi à deux ou trois mois difficiles. Les appels, les reproches, l’histoire de l’oncle racontée dans ton dos. Ça ne se règle pas avec un discours. Ça se règle avec une règle qui ne bouge plus. Un jour, plus personne ne te demande.'},
{q:'Comment sortir de la dette avec ce que je gagne ?',a:'D’abord, arrête de creuser : plus un franc de crédit pour ce qui se consomme. Ensuite, une seule dette à la fois, la plus petite, pour gagner vite. Le chapitre 3 appelle ça la boule de neige. Il ajoute la partie que personne n’aime entendre : parfois il faut revendre ce qui t’étouffe, même à perte.',cta:'capital'},
{q:'Est-ce que je dois vendre ma voiture ?',a:'Une seule question, celle du chapitre 4 : est-ce qu’elle te fait gagner de l’argent, ou est-ce qu’elle en sort ? Si elle en sort, ce n’est pas toi qui la possèdes. Elle te possède. Et si tu hésites, la règle des 72 heures est faite pour ça. Trois jours d’attente avant tout achat qui sert à être vu.'},
{q:'Je gagne mieux qu’avant et je n’ai toujours rien.',a:'C’est la loi de Parkinson. Le chapitre 5 la décrit sans ménagement. Quand ton salaire monte, ton train de vie monte avec lui. Tu reviens au même point, un cran plus haut. Ce ne sont pas les grosses dépenses qui tuent. Ce sont les petites qui reviennent tous les jours. Fais le compte sur un an. Tu vas avoir mal.',cta:'capital'},
{q:'Comment mettre de côté s’il ne reste jamais rien ?',a:'Tu ne mets pas de côté ce qui reste. Tu mets de côté d’abord, le jour où l’argent tombe. Pas le lendemain. Pas le 15. Le chapitre 5 insiste sur un détail que tout le monde rate : la date. Et l’argent va sur un compte sans carte. Un compte qu’on ne peut pas vider un soir de faiblesse. C’est celui-là qui grandit.'},
{q:'Comment trouver une idée pour gagner plus ?',a:'Arrête de chercher l’idée. Regarde ce que les gens autour de toi détestent faire, et paieraient pour ne plus le faire. Le chapitre 6 montre ensuite comment additionner deux compétences banales. Un graphiste moyen, il y en a un million. Un graphiste qui sait vendre, il y en a dix.',cta:'capital'},
{q:'Combien d’heures il faut, quand je travaille déjà toute la journée ?',a:'Deux heures. Le chapitre 6 part d’un calcul simple. Entre le sommeil, le travail et les transports, il te reste souvent vingt à quarante heures par semaine. Le problème n’est pas d’en trouver d’autres. C’est de savoir où sont passées celles-là. Deux heures le soir, téléphone en mode avion, porte fermée.'},
{q:'Mon diplôme ne me donne pas de travail.',a:'Le chapitre 7 est écrit pour ce moment-là. Il pose une question qui fait mal. Combien de temps faudrait-il à ton patron pour apprendre ton travail à quelqu’un trouvé dans la rue ? Si la réponse est trois mois, tu n’es pas payé pour ta valeur. Tu es payé pour ta disponibilité. Ce n’est pas une condamnation, c’est une information. Et elle se travaille.',cta:'capital'},
{q:'Mes amis se moquent quand je parle de mes projets.',a:'Alors ils n’en sauront plus rien. Le chapitre 8 range les gens en trois catégories. Ceux qui te poussent. Ceux qui ne changent rien. Ceux qui te tirent en arrière en souriant. Aux derniers, on n’explique pas. On s’éloigne doucement. Le livre appelle ça la démission silencieuse.'},
{q:'Pourquoi il faudrait cacher ce que je construis ?',a:'Parce que le dire te soulage avant de le faire. Ton cerveau encaisse la récompense, et le travail devient moins urgent. Et parce qu’une personne au courant peut te décourager pendant que tu es encore fragile. Travaille dans le noir. Laisse les résultats allumer la lumière.'},
{q:'Comment arrêter de scroller ?',a:'En traitant ton attention comme de l’argent. Le Protocole d’Isolation consacre une étape entière au téléphone. Les notifications. Les applications qui volent les heures. Tout ce qui entre sans que tu l’aies choisi. Ce n’est pas une question de volonté. C’est une question de portes fermées.',cta:'protocole'},
{q:'Je suis épuisé, je n’ai envie de rien. Lequel je prends ?',a:'Le Protocole d’Isolation. Il est gratuit. Il commence par la scène que tu vis. Tu rentres, tu t’assois, tu ouvres ton téléphone, et la soirée a disparu. Avant de parler d’argent, il parle des gens et des écrans qui vident. Souvent, l’épuisement n’est pas un manque de sommeil. C’est le prix de ce qu’on laisse entrer.',cta:'protocole'},
{q:'J’ai déjà essayé plusieurs fois et j’ai abandonné.',a:'Alors prends Le Code du Bâtisseur. Son premier principe : la responsabilité. Personne ne viendra te sauver, et c’est une bonne nouvelle. Ça veut dire que tu arrêtes d’attendre. Le deuxième principe est encore plus utile quand on a échoué : l’action imparfaite. Mal faite. Petite. Mais faite ce soir.',cta:'code'},
{q:'Quel format, quelle langue, combien de pages ?',a:'Des PDF en français, écrits court. Le Capital du Bâtisseur : 49 pages, une heure et demie de lecture. Le Code : 24 pages. Le Protocole : 6 pages. Tu les ouvres sur ton téléphone, dans un taxi, sans rien installer.'},
{q:'Le Protocole est vraiment gratuit ?',a:'Oui. Pas de carte, pas d’inscription, pas de piège. Six pages, trois étapes. Si ça te sert, tu sauras où trouver le reste. C’est le seul endroit du site où tu n’as rien à sortir.',cta:'protocole'},
{q:'Comment j’achète, et comment je reçois ?',a:'Tu choisis le guide, tu paies dans ta devise, et le PDF arrive par e-mail quelques minutes plus tard. Pas de compte à créer, pas de mot de passe à retenir. Si le paiement n’est pas encore ouvert pour ton pays, le canal WhatsApp l’annonce en premier.'},
{q:'Il y a quoi sur le canal WhatsApp ?',a:'Le quartier général. Des notes vocales, des réflexions brutes, des choses qu’on n’écrit pas sur Facebook. Un texte court, une action, à heure fixe. C’est gratuit et tu pars quand tu veux.'},
{q:'C’est un conseil financier ? Vous remplacez un psy ?',a:'Non, et les livres le disent dès les premières pages. Rien ici ne promet de revenus. Rien ne remplace un professionnel. Si tes dettes sont juridiques, si tu ne dors plus, si tu es en danger, va voir quelqu’un dont c’est le métier. Un guide donne une méthode, pas un diagnostic.'}
];

/* ---------- les petits outils -------------------------------------------- */
const CHEMINS = { accueil: '/', commande: '/commande', legal: '/legal' };
const url = (p) => CHEMINS[p] || '/' + p;
const bookUrl = (b) => '/livre/' + (b && b.id ? b.id : b);
const guide = (id) => books.find((b) => b.id === id);
function fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
}
function prixDe(b) {
  return b.price ? `<div class="prix"><span data-xaf="${b.price}">${fmt(b.price)}</span> <small>FCFA</small></div>` : '<div class="prix">Gratuit <small>sans compte</small></div>';
}
const echappe = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- la FAQ, en accordéon ----------------------------------------- */
function faqBloc() {
  return `<div class="faq">${faq.map((f) => `<details${f === faq[0] ? ' open' : ''}><summary>${echappe(f.q)}</summary><div class="rep"><p>${echappe(f.a)}</p>${f.cta ? `<p><a class="lien-fleche" href="${bookUrl(f.cta)}">Lire ${echappe(guide(f.cta).title)} ${IC.fleche}</a></p>` : ''}</div></details>`).join('')}</div>`;
}

/* ---------- la carte d'un guide ------------------------------------------ */
function carteGuide(b) {
  return `<article class="guide">
    <img src="${b.image}" alt="Couverture — ${echappe(b.title)}" loading="lazy" decoding="async">
    <div class="fiche">
      <span class="sur" style="font-family:var(--mono);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--or)">${echappe(b.theme)}</span>
      <h3>${echappe(b.title)}</h3>
      <div class="pus"><span>${b.pages} pages</span><span>PDF</span></div>
      <p>${echappe(b.promise)}</p>
      ${prixDe(b)}
      <a class="lien-fleche" href="${bookUrl(b)}">${b.price ? 'Lire le détail' : 'Télécharger'} ${IC.fleche}</a>
    </div>
  </article>`;
}

/* ---------- la page unique ----------------------------------------------- */
function accueil() {
  return `
  <section class="bloc heros"><div class="shell">
    <span class="eyebrow">Kheops Set · la méthode du Bâtisseur</span>
    <h1 class="display">Ce n’est pas ta motivation qui manque. <span class="gris">C’est ta méthode.</span></h1>
    <p class="lead">Trois guides pour ceux qui travaillent dur et qui n’avancent pas. Le Bâtisseur ne promet pas : il pose une brique, ce soir, et il la compte.</p>
    <ul class="reperes"><li class="puce">150 000 abonnés</li><li class="puce">3 guides</li><li class="puce">79 pages</li><li class="puce">PDF immédiat</li></ul>
    <div class="cta-range"><a class="cta cta-or" href="#guides">Découvrir les guides ${IC.fleche}</a><a class="cta cta-clair" href="${bookUrl('protocole')}">Le Protocole, offert ${IC.fleche}</a></div>
  </div></section>

  <section class="bloc bloc-creux" id="methode"><div class="shell">
    <span class="eyebrow">La méthode</span>
    <h2 class="display">Trois pièces. <span class="gris">Une seule méthode.</span></h2>
    <div class="colonnes">
      <article class="carte"><span class="sur">Le Capital</span><h3>L’argent</h3><p>Ce qui rentre, ce qui sort, et ce que la famille demande le 25.</p></article>
      <article class="carte"><span class="sur">Le Code</span><h3>La décision</h3><p>Choisir sans débattre, écrire une heure, tenir la semaine.</p></article>
      <article class="carte"><span class="sur">Le Protocole</span><h3>Le temps</h3><p>Ce qui entre sans permission : les écrans, les gens, le bruit.</p></article>
    </div>
    <p class="chute">Tu n’as pas trois problèmes. Tu as un ordre à mettre.</p>
  </div></section>

  <section class="bloc" id="guides"><div class="shell">
    <span class="eyebrow">Les guides</span>
    <h2 class="display">Trois guides. <span class="gris">Pas trois rêves.</span></h2>
    <p class="lead">Prends celui qui règle le problème d’aujourd’hui. Chacun se lit seul, et chacun finit par une tâche.</p>
    <div class="guides">${books.map(carteGuide).join('')}</div>
  </div></section>

  <section class="bloc bloc-creux"><div class="shell">
    <span class="eyebrow">Avant que tu paies</span>
    <h2 class="display">Ce qu’ils ne font pas.</h2>
    <div class="colonnes">
      <article class="carte"><h3>Pas de revenus promis</h3><p>Aucun chiffre, aucune promesse d’argent. Une méthode, pas une recette.</p></article>
      <article class="carte"><h3>Pas un professionnel</h3><p>Ni médecin, ni avocat, ni conseiller financier. Si c’est grave, va voir quelqu’un dont c’est le métier.</p></article>
      <article class="carte"><h3>Pas le travail à ta place</h3><p>Le guide donne la règle et la date. Le geste, c’est toi qui le poses.</p></article>
    </div>
  </div></section>

  <section class="bloc"><div class="shell">
    <span class="eyebrow">Après l’achat</span>
    <h2 class="display">De l’achat <span class="gris">au troisième mois.</span></h2>
    <div class="etapes">
      <div class="etape"><span class="num">01</span><div><h3>Le PDF arrive</h3><p>Quelques minutes après le paiement, dans ta boîte mail.</p></div></div>
      <div class="etape"><span class="num">02</span><div><h3>Tu lis la première page</h3><p>Une soirée suffit. Pas un week-end.</p></div></div>
      <div class="etape"><span class="num">03</span><div><h3>Tu choisis une règle</h3><p>Une seule. Celle qui te bloque aujourd’hui.</p></div></div>
      <div class="etape"><span class="num">04</span><div><h3>Tu écris une heure</h3><p>À côté de la règle. Sans heure, ce n’est qu’un souhait.</p></div></div>
      <div class="etape"><span class="num">05</span><div><h3>Tu tiens sept jours</h3><p>Sept jours identiques valent mieux qu’un mois parfait.</p></div></div>
      <div class="etape"><span class="num">06</span><div><h3>Tu comptes</h3><p>Ce qui a changé : en francs, en heures, en décisions.</p></div></div>
    </div>
  </div></section>

  <section class="bloc bloc-creux"><div class="shell">
    <span class="eyebrow">Notre façon de parler</span>
    <h2 class="display">Franc. <span class="gris">Jamais humiliant.</span></h2>
    <div class="colonnes">
      <article class="carte"><h3>On nomme le fait</h3><p>Pas le ressenti. Un chiffre, une heure, une date.</p></article>
      <article class="carte"><h3>On ne console pas</h3><p>Consoler, c’est valider l’excuse. On préfère la règle.</p></article>
      <article class="carte"><h3>On ne promet pas de date</h3><p>On promet une règle qu’on peut tenir. Le résultat vient après.</p></article>
    </div>
  </div></section>

  <section class="bloc"><div class="shell">
    <span class="eyebrow">Les neuf règles</span>
    <h2 class="display">Neuf règles. <span class="gris">Une vie se construit brique par brique.</span></h2>
    <ol class="regles">
      <li>Tu commences petit, ou tu ne commences pas.</li>
      <li>Ce que tu promets, tu le tiens.</li>
      <li>Ton attention se paie.</li>
      <li>Le compte ne ment pas.</li>
      <li>Le cercle trie, ou il coule.</li>
      <li>Se forger, pas se distraire.</li>
      <li>Ton chemin ne se compare pas.</li>
      <li>Non est une phrase complète.</li>
      <li>La durée décide.</li>
    </ol>
  </div></section>

  <section class="bloc bloc-creux"><div class="shell">
    <span class="eyebrow">Le parcours</span>
    <h2 class="display">Cinq étapes. <span class="gris">Cent jours.</span></h2>
    <div class="parcours">
      <div class="pas"><span class="quand">Jour 1</span><div><h3>Tu choisis une règle</h3><p>Tu ouvres le guide, tu prends la règle qui te bloque, tu laisses le reste pour plus tard.</p></div></div>
      <div class="pas"><span class="quand">Jour 2</span><div><h3>Tu écris l’heure</h3><p>La règle existe à partir du moment où une heure est écrite à côté.</p></div></div>
      <div class="pas"><span class="quand">Jour 7</span><div><h3>Tu comptes la semaine</h3><p>Sept jours tenus, ou trois. Dans les deux cas, tu as un chiffre.</p></div></div>
      <div class="pas"><span class="quand">Jour 30</span><div><h3>Le premier signe</h3><p>Une dette qui baisse, un compte qui ne se vide plus le 28, une décision tenue.</p></div></div>
      <div class="pas"><span class="quand">Jour 100</span><div><h3>Tu recommences</h3><p>Le compte parle. Tu prends la deuxième règle, avec la même méthode.</p></div></div>
    </div>
  </div></section>

  <section class="bloc"><div class="shell">
    <span class="eyebrow">Le code</span>
    <h2 class="display">Trois choses <span class="gris">qu’il ne fait pas.</span></h2>
    <div class="etapes">
      <div class="etape"><span class="num">01</span><div><h3>Il ne jure pas</h3><p>Il promet peu, il pose beaucoup. La brique compte plus que la phrase.</p></div></div>
      <div class="etape"><span class="num">02</span><div><h3>Il ne compare pas</h3><p>Le chemin d’un autre n’est pas une mesure. Le sien se vérifie.</p></div></div>
      <div class="etape"><span class="num">03</span><div><h3>Il ne se plaint pas</h3><p>Il note le fait, il écrit l’heure, il agit dessus.</p></div></div>
    </div>
  </div></section>

  <section class="bloc bloc-creux" id="questions"><div class="shell">
    <span class="eyebrow">Questions</span>
    <h2 class="display">Ce qu’on nous demande <span class="gris">le plus souvent.</span></h2>
    ${faqBloc()}
  </div></section>

  <section class="bloc" id="ecrire"><div class="shell">
    <div class="ecrire-grille">
      <div>
        <span class="eyebrow">Une question</span>
        <h2 class="display">Écris-nous. <span class="gris">On répond.</span></h2>
        <p class="lead">Une commande qui n’arrive pas, une question avant d’acheter, un mot sur un guide. Le message arrive dans la boîte du tableau de bord, pas dans un formulaire perdu.</p>
        <p class="lead" style="font-size:15px">Réponse sous 24 h. Rien n’est publié. Si tu préfères : <a href="mailto:kheopset@gmail.com" style="color:var(--encre);border-bottom:1px solid var(--filet)">kheopset@gmail.com</a> ou <a href="https://wa.me/237654172703" target="_blank" rel="noopener" style="color:var(--encre);border-bottom:1px solid var(--filet)">WhatsApp</a>.</p>
      </div>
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
        <button class="cta cta-encre" type="submit">Envoyer le message</button>
        <p class="ct-f-note">Le message arrive directement dans la boîte du tableau de bord. Réponse sous 24 h — et rien n’est publié.</p>
        <p class="ct-f-ok" hidden role="status">Message reçu. On te répond sous 24 h.</p>
        <p class="ct-f-ko" hidden role="alert"></p>
      </form>
    </div>
  </div></section>

  <section class="bloc fin"><div class="shell">
    <span class="eyebrow">Le premier pas</span>
    <h2 class="display">Pose ta première brique <span class="gris">ce soir.</span></h2>
    <p class="lead">Il te manque une heure et un premier geste. Le Protocole est gratuit : six pages, sans compte et sans carte.</p>
    <div class="cta-range"><a class="cta cta-encre" href="${bookUrl('protocole')}">Télécharger le Protocole ${IC.fleche}</a><a class="cta cta-clair" href="#guides">Voir les trois guides ${IC.fleche}</a></div>
  </div></section>`;
}

/* ---------- la fiche d'un guide ------------------------------------------ */
function ficheGuide(id) {
  const b = guide(id);
  if (!b) return introuvable();
  const autres = books.filter((x) => x.id !== b.id);
  return `
  <section class="fiche-hero"><div class="shell">
    <p style="margin:0 0 22px"><a class="lien-fleche" href="/#guides" style="border-bottom:0;color:var(--texte);font-weight:500">← Les trois guides</a></p>
    <div class="fiche-grille">
      <div>
        <div class="fiche-couverture"><img src="${b.image}" alt="Couverture — ${echappe(b.title)}" width="700" height="1000"></div>
      </div>
      <div>
        <span class="eyebrow">${echappe(b.theme)}</span>
        <h1 class="display">${echappe(b.title)}</h1>
        <p class="lead">${echappe(b.promise)}</p>
        <div class="filet-or"></div>
        <p class="lead" style="margin-top:0">${echappe(b.result)}</p>
        <div class="bloc-achat" style="margin-top:34px"><div class="encart">
          ${prixDe(b)}
          <a class="cta ${b.price ? 'cta-or' : 'cta-encre'}" href="/api/pay?p=${b.id}">${b.price ? 'Commander — paiement sécurisé' : 'Télécharger gratuitement'} ${IC.fleche}</a>
          <small>${b.price ? 'PDF envoyé par e-mail dans les minutes qui suivent' : 'Sans compte, sans carte'}</small>
        </div></div>
      </div>
    </div>
  </div></section>

  <section class="bloc bloc-creux"><div class="shell">
    <span class="eyebrow">Ce que tu reçois</span>
    <h2 class="display">${b.pages} pages. <span class="gris">Une heure de lecture.</span></h2>
    <div class="colonnes">
      ${b.benefits.map((t) => `<article class="carte"><h3 style="font-size:19px">${echappe(t)}</h3></article>`).join('')}
    </div>
    <p class="lead" style="margin-top:34px">${echappe(b.problem)}</p>
  </div></section>

  <section class="bloc"><div class="shell">
    <span class="eyebrow">Avant d’acheter</span>
    <h2 class="display">Ce que ce guide <span class="gris">ne fait pas.</span></h2>
    <p class="lead">${echappe(b.note)}</p>
    <div class="cta-range">
      <a class="cta cta-encre" href="/api/pay?p=${b.id}">${b.price ? 'Commander' : 'Télécharger'} ${IC.fleche}</a>
      ${autres.map((a) => `<a class="cta cta-clair" href="${bookUrl(a)}">${echappe(a.title)} ${IC.fleche}</a>`).join('')}
    </div>
  </div></section>`;
}

/* ---------- la machine de commande (portée de la v102, intacte) -------- */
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
    var fromUrl = new URLSearchParams(location.search).get('e') || '';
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

function commande(){
  const cle=new URLSearchParams(location.search).get('id') || 'capital';
  const b=guide(cle) || books[0];
  const etat=new URLSearchParams(location.search).get('etat');
  const note=etat==='retour'?`<p class="checkout-note" role="status"><b>Paiement transmis à Chariow.</b> La confirmation arrive par email dans les secondes qui suivent ; le PDF part à la même adresse. Rien reçu d'ici une heure ? Écris-nous.</p>`
    :etat==='recu'?`<p class="checkout-note" role="status"><b>Commande confirmée.</b> Le guide est déjà parti sur ton adresse email.</p>`
    :etat==='deja'?`<p class="checkout-note" role="status"><b>Tu possèdes déjà ce guide.</b> Retrouve-le dans ton espace client Chariow, ou écris-nous et on te le renvoie.</p>`:'';
  return `<section class="bloc checkout-shell"><div class="shell"><div class="fiche-grille"><div class="co-intro"><span class="eyebrow">Ta commande</span><h1 class="display">Encore un pas <span class="gris">et tu y es.</span></h1><p>Remplis tes informations. Le paiement, si nécessaire, sera traité sur la page sécurisée de Chariow.</p><a href="/livre/${b.id}">${IC.gauche} Retour au guide</a></div><div class="checkout-panel">${note}<div class="checkout-product"><img src="${b.image}" alt=""><div><small>TON GUIDE</small><h3>${b.title}</h3><strong>${prixDe(b)}</strong></div></div><form id="checkout-form" class="co-form" novalidate>
<div class="co-progress" aria-hidden="true"><span id="co-progress-fill"></span></div>
<p class="co-why" id="checkout-why"><span class="co-why-i" aria-hidden="true">${IC.cadenas}</span><span><b>Pourquoi ces quatre informations ?</b>Prénom, nom, email et téléphone partent <strong>directement chez Chariow</strong>, notre encaisseur : ils servent à <strong>éditer ton reçu</strong> et à <strong>t'envoyer le PDF</strong>. Rien d'autre n'est demandé, et <strong>aucune donnée de carte</strong> ne passe par ce site.</span></p>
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
<button class="cta cta-or co-submit" type="submit">${b.price?'Continuer vers le paiement':'Obtenir le guide'}</button>
<p class="co-fine">Le prix final et la devise de débit sont fixés par Chariow au moment du paiement. Les conversions affichées ici sont indicatives.</p>
<p role="status" id="checkout-status" aria-live="polite"></p>
</form></div></div></div></section>`;
}

/* ---------- les mentions -------------------------------------------------- */
function legal() {
  const maj = '18 décembre 2026';
  const wa = 'https://wa.me/237654172703?text=' + encodeURIComponent('Bonjour Kheops Set, j’ai une question sur les mentions légales.');
  return `
  <section class="bloc" style="padding-top:calc(var(--haut) + 56px)"><div class="shell" style="max-width:820px">
    <span class="eyebrow">Informations légales · mise à jour du ${maj}</span>
    <h1 class="display">Mentions <span class="gris">et confidentialité.</span></h1>
    <p class="lead">Qui édite ce site, comment se passe une commande, ce que deviennent tes informations. Trois textes courts, écrits pour être lus — pas pour couvrir quelqu’un.</p>

    <div style="margin-top:40px;padding:28px 32px;background:var(--creux);border-radius:20px">
        <p class="eyebrow" style="margin:0 0 14px">La version courte</p>
        <ul style="margin:0;padding-left:18px;color:var(--texte);max-width:62ch">
          <li>Trois guides au format PDF, et rien d’autre : aucun service, aucune formation, aucun abonnement.</li>
          <li>Un paiement unique par guide, sur la page sécurisée de Chariow. Aucune donnée de carte ne passe par ce site.</li>
          <li>Le fichier arrive par e-mail dès la confirmation du paiement, et il reste à toi.</li>
          <li>Quatre informations demandées : prénom, nom, e-mail, téléphone. Ni revendues, ni louées, ni utilisées pour de la publicité.</li>
          <li>Une seule adresse pour tout, commandes comprises : kheopset@gmail.com.</li>
        </ul>
    </div>

    <article style="margin-top:48px">
      <h2 class="display" id="mentions" style="font-size:clamp(26px,3vw,36px);margin:0 0 16px">1. Qui édite ce site</h2>
      <p>Kheops Set est une marque de contenus numériques : trois guides au format PDF, écrits et publiés sous ce nom. Le site ne vend rien d’autre — aucun service, aucune formation, aucun abonnement.</p>
      <ul>
        <li><b>Éditeur.</b> Kheops Set, marque de contenus numériques, Douala, Cameroun.</li>
        <li><b>Publication.</b> Kheops Set écrit et publie elle-même ses guides.</li>
        <li><b>Contact.</b> kheopset@gmail.com, ou WhatsApp au +237 654 172 703.</li>
        <li><b>Hébergement.</b> Vercel Inc., 440 N Barranca Avenue, Covina, Californie, États-Unis.</li>
        <li><b>Paiement.</b> Assuré par notre prestataire Chariow, qui traite la transaction de bout en bout.</li>
      </ul>

      <h2 class="display" id="vente" style="font-size:clamp(26px,3vw,36px);margin:44px 0 16px">2. Comment se passe une commande</h2>
      <p>Les guides sont des fichiers numériques. Le prix affiché est le prix payé : une seule fois, sans abonnement, sans reconduction, sans frais cachés au moment du paiement.</p>
      <ul>
        <li><b>Prix et devise.</b> Les prix sont affichés en francs CFA (XAF). Le sélecteur en haut de page les convertit en euros ou en dollars. Le montant débité est celui que le prestataire affiche avant validation, dans la devise choisie.</li>
        <li><b>Paiement.</b> Il se fait sur la page sécurisée de Chariow. Aucune donnée de carte ne passe par ce site, et nous ne la voyons jamais.</li>
        <li><b>Livraison.</b> Le lien de téléchargement arrive par e-mail dès la confirmation du paiement. C’est un PDF : pas de colis, pas d’attente, rien à installer.</li>
        <li><b>Compte.</b> Aucun compte Kheops Set n’est créé, aucun mot de passe n’est demandé.</li>
        <li><b>Usage.</b> Le fichier est à toi, à vie : tu peux le lire, l’annoter, l’imprimer, le relire. Tu ne peux pas le revendre ni le redistribuer.</li>
        <li><b>Réclamation.</b> Le fichier n’arrive pas, ne s’ouvre pas, ou ne correspond pas à l’annonce ? Écris-nous, avec l’adresse e-mail de la commande. Chaque demande est regardée une par une.</li>
      </ul>

      <h2 class="display" id="confidentialite" style="font-size:clamp(26px,3vw,36px);margin:44px 0 16px">3. Ce que deviennent tes informations</h2>
      <p>Quatre informations sont demandées au moment de la commande : prénom, nom, adresse e-mail et numéro de téléphone. Elles servent à deux choses : livrer le fichier, et répondre si tu écris au sujet de ta commande.</p>
      <ul>
        <li><b>Ce que nous ne faisons pas.</b> Ni revente, ni location, ni publicité ciblée à partir de tes données.</li>
        <li><b>Conservation.</b> Les coordonnées de commande sont gardées le temps nécessaire au suivi, puis supprimées sur simple demande.</li>
        <li><b>Tes droits.</b> Accès, correction, suppression : écris à kheopset@gmail.com, la demande est traitée sans condition.</li>
        <li><b>Mesure d’audience.</b> Google Analytics 4 mesure la fréquentation, sans publicité. Le bandeau en bas de page permet de refuser : dans ce cas, aucune requête ne part vers Google.</li>
        <li><b>Cookies.</b> Aucun cookie de suivi n’est posé avant ton accord. Le refus est aussi simple que l’accord.</li>
      </ul>

      <h2 class="display" style="font-size:clamp(26px,3vw,36px);margin:44px 0 16px">4. Ce que ces guides ne sont pas</h2>
      <p>Le contenu est éducatif. Il ne promet aucun revenu, ne remplace ni un conseil financier personnalisé, ni un avis juridique, ni un suivi médical. Si une situation est grave — santé, dettes, sécurité — la bonne réponse est un professionnel, pas un PDF.</p>
      <p>Droit applicable : droit camerounais. En cas de désaccord, une solution amiable est cherchée d’abord, par e-mail.</p>
    </article>

    <div class="cta-range" style="margin-top:48px">
      <a class="cta cta-encre" href="mailto:kheopset@gmail.com">Écrire à Kheops Set ${IC.fleche}</a>
      <a class="cta cta-clair" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="cta cta-clair" href="/#guides">Revoir les guides</a>
    </div>
  </div></section>`;
}

/* ---------- la page introuvable ------------------------------------------ */
function introuvable() {
  return `
  <section class="bloc" style="padding-top:calc(var(--haut) + 80px);text-align:center"><div class="shell">
    <span class="eyebrow">Erreur 404</span>
    <h1 class="display">Cette page <span class="gris">n’existe pas.</span></h1>
    <p class="lead" style="margin-left:auto;margin-right:auto">Le lien est ancien, ou la page n’a jamais existé. Rien n’est cassé : mauvais chemin.</p>
    <div class="cta-range" style="justify-content:center"><a class="cta cta-encre" href="/">Revenir à l’accueil</a><a class="cta cta-clair" href="/#guides">Voir les guides</a></div>
  </div></section>`;
}

/* ---------- les métadonnées par page ------------------------------------- */
const META = {
  accueil: { t: 'Kheops Set — Ce n’est pas ta motivation qui manque, c’est ta méthode', d: 'Trois guides pour arrêter de promettre et commencer à poser des briques : Le Capital, Le Code et le Protocole, offert. PDF immédiat, paiement unique.', c: '/' },
  legal: { t: 'Mentions légales et confidentialité — Kheops Set', d: 'Éditeur, paiement, données personnelles et mesure d’audience : ce que nous faisons de tes informations.', c: '/legal' },
  commande: { t: 'Commande — Kheops Set', d: 'Quatre informations, puis le paiement sécurisé. Le PDF part par e-mail dès la confirmation.', c: '/commande', noindex: true }
};
/* ---------- les données structurées, posées à chaque rendu --------------- */
function poserStructures(page, b) {
  document.querySelectorAll('script[data-structure]').forEach((e) => e.remove());
  const poser = (obj) => {
    const sc = document.createElement('script');
    sc.type = 'application/ld+json';
    sc.setAttribute('data-structure', page);
    sc.textContent = JSON.stringify(obj);
    document.head.appendChild(sc);
  };
  if (page === 'livre' && b) {
    poser({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: b.title,
      description: b.promise,
      image: SITE + '/assets/web/' + b.id + '.webp',
      brand: { '@type': 'Brand', name: 'Kheops Set' },
      url: SITE + '/livre/' + b.id,
      offers: {
        '@type': 'Offer',
        price: String(b.price),
        priceCurrency: 'XAF',
        availability: 'https://schema.org/InStock',
        url: SITE + '/livre/' + b.id
      }
    });
  }
  if (page === 'livre' && b) {
    poser({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Les guides', item: SITE + '/#guides' },
        { '@type': 'ListItem', position: 3, name: b.title, item: SITE + '/livre/' + b.id }
      ]
    });
  }
  if (page === 'legal') {
    poser({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Informations légales', item: SITE + '/legal' }
      ]
    });
  }
  if (page === 'accueil') {
    poser({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.slice(0, 12).map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    });
  }
}

function poserMeta(page, extra) {
  const m = Object.assign({}, META[page] || META.accueil, extra || {});
  document.title = m.t;
  const set = (sel, attr, val) => { const e = document.querySelector(sel); if (e) e.setAttribute(attr, val); };
  set('meta[name="description"]', 'content', m.d);
  set('link[rel="canonical"]', 'href', SITE + m.c);
  set('meta[property="og:title"]', 'content', m.t);
  set('meta[property="og:description"]', 'content', m.d);
  set('meta[property="og:url"]', 'content', SITE + m.c);
  set('meta[name="twitter:title"]', 'content', m.t);
  set('meta[name="twitter:description"]', 'content', m.d);
  const robots = document.querySelector('meta[name="robots"]');
  if (robots) robots.setAttribute('content', m.noindex ? 'noindex,follow' : 'index,follow');
}

/* ---------- le routeur ---------------------------------------------------- */
function chemin() {
  const p = (location.pathname || '/').replace(/\/+$/, '') || '/';
  const q = new URLSearchParams(location.search);
  /* compatibilité : les anciennes adresses ?page=… et les redirections de
     l'API de paiement continuent de fonctionner */
  const ancien = q.get('page');
  if (p === '/index.html' || ancien) {
    if (ancien === 'commande') { try { history.replaceState(null, '', '/commande' + location.search.replace(/[?&]page=commande/, '').replace(/^&/, '?')); } catch (e) {} return chemin(); }
    if (ancien === 'livre') { const id = q.get('id'); try { history.replaceState(null, '', '/livre/' + id); } catch (e) {} return { nom: 'livre', id }; }
    /* les pages qui n'existent plus ramènent à la page unique */
    if (!ancien || ['accueil', 'boutique', 'aide', 'communaute', 'apropos'].includes(ancien)) {
      try { history.replaceState(null, '', '/'); } catch (e) {}
      return { nom: 'accueil' };
    }
    if (ancien === 'legal') { try { history.replaceState(null, '', '/legal'); } catch (e) {} return { nom: 'legal' }; }
    if (ancien === 'contact') { try { history.replaceState(null, '', '/#ecrire'); } catch (e) {} return { nom: 'accueil' }; }
    return { nom: 'introuvable' };
  }
  if (p === '/commande') return { nom: 'commande' };
  if (p === '/legal') return { nom: 'legal' };
  const m = p.match(/^\/livre\/([a-z0-9-]+)$/);
  if (m) return { nom: 'livre', id: m[1] };
  if (p === '/') return { nom: 'accueil' };
  return { nom: 'introuvable' };
}

function rendre() {
  const r = chemin();
  const app = document.getElementById('app');
  let html = '', page = 'accueil', extra = null, nf = false;
  if (r.nom === 'accueil') { html = accueil(); page = 'accueil'; }
  else if (r.nom === 'livre') {
    const b = guide(r.id);
    if (b) { html = ficheGuide(r.id); page = 'livre'; extra = {
      t: `${b.title} — ${b.theme} | Kheops Set`,
      d: `${b.title} · ${b.pages} pages. ${b.promise} ` + (b.price ? `PDF à ${fmt(b.price)} FCFA, paiement unique.` : 'PDF gratuit, sans compte.'),
      c: '/livre/' + b.id
    }; }
    else { html = introuvable(); page = 'introuvable'; nf = true; }
  }
  else if (r.nom === 'commande') { html = commande(); page = 'commande'; }
  else if (r.nom === 'legal') { html = legal(); page = 'legal'; }
  else { html = introuvable(); page = 'introuvable'; nf = true; }
  app.innerHTML = html;
  if (page === 'commande') { try { initCheckout(); } catch (e) { console.error(e); } }
  if (nf) { document.title = 'Page introuvable — Kheops Set'; const rb = document.querySelector('meta[name="robots"]'); if (rb) rb.setAttribute('content', 'noindex,follow'); }
  else poserMeta(page, extra);
  if (!nf) poserStructures(page, r.nom === 'livre' ? guide(r.id) : null);

  /* la mesure : une vue par page */
  if (typeof gtag === 'function' && !/[?&]ga=0(&|$)/.test(location.search)) {
    try {
      /* le chemin seul : les paramètres techniques (?id=, ?etat=) n'ont rien à
         faire dans les rapports ; l'adresse complète voyage à part */
      gtag('event', 'page_view', {
        page_path: location.pathname,
        page_location: location.origin + location.pathname,
        page_title: document.title
      });
    } catch (e) {}
  }
  /* l'en-tête : lien courant */
  document.querySelectorAll('[data-lien]').forEach((a) => {
    const c = a.getAttribute('data-lien');
    if ((c === 'guides' && (r.nom === 'accueil' || r.nom === 'livre'))) a.setAttribute('aria-current', 'true');
  });
  if (r.nom === 'commande') brancherCommande();
  appliquerPromos();
  brancherContact();
  window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
}

/* ---------- le formulaire de commande ------------------------------------ */
function brancherCommande() {
  const form = document.getElementById('form-commande');
  if (!form) return;
  const erreur = document.getElementById('erreur-commande');
  const etat = document.getElementById('etat-commande');
  const bouton = document.getElementById('bouton-commande');
  try {
    const mail = localStorage.getItem('kheops-email');
    if (mail) document.getElementById('email').value = mail;
    const client = JSON.parse(localStorage.getItem('kheops-client') || '{}');
    if (client.first_name) document.getElementById('prenom').value = client.first_name;
    if (client.last_name) document.getElementById('nom').value = client.last_name;
    if (client.country_code) document.getElementById('pays').value = client.country_code;
  } catch (e) {}

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    erreur.hidden = true;
    const d = Object.fromEntries(new FormData(form).entries());
    const manque = ['first_name', 'last_name', 'email', 'phone'].filter((k) => !String(d[k] || '').trim());
    if (manque.length) {
      erreur.textContent = 'Il manque : ' + manque.map((k) => ({ first_name: 'le prénom', last_name: 'le nom', email: 'l’e-mail', phone: 'le téléphone' }[k])).join(', ') + '.';
      erreur.hidden = false;
      form.querySelector('[name="' + manque[0] + '"]').focus();
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) {
      erreur.textContent = 'Cette adresse e-mail ne semble pas valide.';
      erreur.hidden = false;
      document.getElementById('email').focus();
      return;
    }
    try {
      localStorage.setItem('kheops-email', d.email);
      localStorage.setItem('kheops-client', JSON.stringify({ first_name: d.first_name, last_name: d.last_name, country_code: d.country_code }));
    } catch (e) {}
    bouton.disabled = true;
    etat.textContent = 'Préparation de ta commande…';
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product: d.product, first_name: d.first_name, last_name: d.last_name, email: d.email, phone: d.phone, country_code: d.country_code, origin: 'commande' })
      });
      const res = await r.json().catch(() => ({}));
      if (res && res.checkout_url) {
        const u = new URL(res.checkout_url, location.href);
        if (u.protocol !== 'https:') throw new Error('Lien de paiement invalide.');
        etat.textContent = 'Redirection vers la page de paiement…';
        location.assign(u.href);
        return;
      }
      erreur.textContent = (res && (res.message || res.error)) || 'Le paiement n’a pas pu être préparé. Réessaie dans un instant.';
      erreur.hidden = false;
    } catch (e) {
      erreur.textContent = 'Connexion interrompue. Vérifie ton réseau, puis réessaie.';
      erreur.hidden = false;
    } finally {
      bouton.disabled = false;
      if (!etat.textContent.startsWith('Redirection')) etat.textContent = '';
    }
  });
}

/* ---------- les petits comportements ------------------------------------ */
function entete() {
  const e = document.querySelector('.entete');
  const maj = () => e.classList.toggle('est-colle', window.scrollY > 8);
  maj();
  addEventListener('scroll', maj, { passive: true });

  const burger = document.querySelector('.burger');
  const panneau = document.querySelector('.panneau-mobile');
  if (burger && panneau) {
    burger.addEventListener('click', () => {
      const ouvert = panneau.classList.toggle('est-ouvert');
      burger.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    });
    panneau.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      panneau.classList.remove('est-ouvert');
      burger.setAttribute('aria-expanded', 'false');
    }));
  }

}

  /* la devise : le choix est gardé, et les prix suivent partout ------------ */
let TAUX = null;
async function chargerTaux() {
  if (TAUX) return TAUX;
  try {
    const stocke = JSON.parse(localStorage.getItem('kheops-taux') || 'null');
    if (stocke && Date.now() - stocke.t < 6 * 3600 * 1000) { TAUX = stocke.v; return TAUX; }
  } catch (e) {}
  try {
    const r = await fetch('https://api.frankfurter.dev/v2/rates?base=XAF&quotes=EUR,USD', { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error();
    const l = await r.json();
    TAUX = Object.fromEntries(l.filter((x) => ['EUR', 'USD'].includes(x.quote) && x.rate > 0).map((x) => [x.quote, x]));
    try { localStorage.setItem('kheops-taux', JSON.stringify({ t: Date.now(), v: TAUX })); } catch (e) {}
  } catch (e) { TAUX = null; }
  return TAUX;
}
function appliquerDevise(code) {
  document.querySelectorAll('[data-xaf]').forEach((el) => {
    const x = Number(el.dataset.xaf);
    const petit = el.parentElement && el.parentElement.querySelector('small');
    if (!code || code === 'XAF' || !TAUX || !TAUX[code]) {
      el.textContent = fmt(x);
      if (petit) petit.textContent = 'FCFA';
      return;
    }
    el.textContent = '≈ ' + fmt(Math.round(x * TAUX[code].rate));
    if (petit) petit.textContent = code;
  });
}
function deviseCourante() {
  const sel = document.getElementById('devise');
  return sel ? sel.value : 'XAF';
}
async function brancherDevise() {
  const sel = document.getElementById('devise');
  if (!sel) return;
  try { const v = localStorage.getItem('kheops-devise'); if (v && sel.options.length) sel.value = v; } catch (e) {}
  sel.addEventListener('change', async () => {
    try { localStorage.setItem('kheops-devise', sel.value); } catch (e) {}
    if (sel.value !== 'XAF') await chargerTaux();
    appliquerDevise(sel.value);
  });
  if (sel.value !== 'XAF') await chargerTaux();
  appliquerDevise(sel.value);
}

/* ---------- une page s'ouvre TOUJOURS en haut ---------------------------- */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
function haut(instant) {
  if (instant) { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; if (document.body) document.body.scrollTop = 0; }
  else { try { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }
}
function ouvrirEnHaut() {
  const brut = location.hash.slice(1);
  if (brut) {
    let cible = null;
    try { cible = document.getElementById(decodeURIComponent(brut)); } catch (e) { cible = document.getElementById(brut); }
    if (cible) { cible.scrollIntoView({ block: 'start', behavior: 'instant' }); return true; }
  }
  haut(true);
  return false;
}

/* ---------- le démarrage -------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  entete();
  rendre();
  brancherDevise();
  ouvrirEnHaut();
  requestAnimationFrame(ouvrirEnHaut);
  addEventListener('load', ouvrirEnHaut);
  addEventListener('pageshow', (e) => { if (e.persisted) ouvrirEnHaut(); });
});

document.addEventListener('click', (ev) => {
  const a = ev.target.closest && ev.target.closest('a[href^="/"]');
  if (!a || a.target === '_blank' || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin) return;

  /* le même lien que la page courante ne recharge rien : il ramène en haut */
  if (u.pathname === location.pathname && u.search === location.search && !u.hash) {
    ev.preventDefault();
    haut(false);
    return;
  }
  if (u.pathname === location.pathname) return; /* ancre sur place : le navigateur fait */

  ev.preventDefault();
  history.pushState(null, '', u.pathname + u.search + u.hash);
  rendre();
  if (u.hash) setTimeout(() => { const c = document.querySelector(u.hash); if (c) c.scrollIntoView({ behavior: 'smooth' }); }, 60);
  else ouvrirEnHaut();
});
addEventListener('popstate', () => { rendre(); ouvrirEnHaut(); });
