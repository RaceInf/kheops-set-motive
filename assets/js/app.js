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

/* =========================================================================
   v201 — la copie du modèle : mêmes blocs, mêmes animations, nos textes.
   ========================================================================= */

/* les icônes du modèle (trait fin, 24×24, Lucide) ------------------------- */
const IC2 = {
  fleche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  haut: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
  horloge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  livre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  portefeuille: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 7V5a2 2 0 0 0-2-2H6a2 2 0 0 0 0 4h13a1 1 0 0 1 1 1v3h-4a2 2 0 0 0 0 4h4v3a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V7"/></svg>',
  boussole: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.4-6.3 2 2.1-6.3z"/></svg>',
  minuteur: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><circle cx="12" cy="14" r="8"/><path d="M12 14l3-3"/></svg>',
  couches: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>',
  cahier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>',
  calcul: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"/></svg>',
  bilan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  cible: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/></svg>',
  eclair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
  feuille: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
  ancre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="3"/><path d="M12 8v13"/><path d="M5 13a7 7 0 0 0 14 0"/></svg>',
  calendrier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg>',
  sablier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2h12M6 22h12"/><path d="M6 2c0 6 6 7 6 10s-6 4-6 10"/><path d="M18 2c0 6-6 7-6 10s6 4 6 10"/></svg>',
  balance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7h6z"/><path d="m19 7-3 7h6z"/></svg>',
  porte: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21h16"/><path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M14 12h.01"/></svg>',
  brique: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="6" rx="1"/><rect x="3" y="13" width="8" height="6" rx="1"/><rect x="13" y="13" width="8" height="6" rx="1"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5"/></svg>',
  argent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h4a1.8 1.8 0 0 1 0 3.6h-4M9.5 13h4a1.8 1.8 0 0 1 0 3.6h-4"/></svg>',
};

/* une étiquette monospace avec son icône : le motif du modèle ------------- */
function kicker(icone, texte) {
  return `<span class="kicker">${icone}${echappe(texte)}</span>`;
}

/* la phrase du héros, mot par mot, avec ses jetons-image ---------------- */
function phraseIntro(mots, jetons) {
  /* jetons : { '3': '<span…>' } — l’index est la place du jeton dans la phrase */
  return mots
    .map((m, i) => {
      const jeton = jetons[i] || '';
      const ton = m.ton === 'doux' ? ' data-tone="soft"' : '';
      const mot = m.mot != null ? m.mot : m;
      return (typeof m === 'string' ? `<span style="--i:${i}">${echappe(mot)}</span>` : `<span style="--i:${i}"${ton}>${echappe(mot)}</span>`) + (jeton ? ' ' + jeton : '') + ' ';
    })
    .join('');
}

/* la FAQ, dans la grammaire du modèle ----------------------------------- */
function faqBloc() {
  return `<div class="faq-list">${faq
    .map(
      (f, i) => `<details class="faq-row"${i === 0 ? ' open' : ''}>
      <summary><span class="faq-row__num">${String(i + 1).padStart(2, '0')}</span><span>${echappe(f.q)}</span><span class="faq-row__plus" aria-hidden="true">+</span></summary>
      <div class="rep"><p>${echappe(f.a)}</p>${f.cta ? `<p><a class="text-link" href="${bookUrl(f.cta)}">Lire ${echappe(guide(f.cta).title)} ${IC2.fleche}</a></p>` : ''}</div>
    </details>`
    )
    .join('')}</div>`;
}

/* une carte de guide, pour les autres pages ----------------------------- */
function carteGuide(b) {
  return `<article class="guide">
    <img src="${b.image}" alt="Couverture — ${echappe(b.title)}" loading="lazy" decoding="async">
    <div class="fiche">
      <span class="sur">${echappe(b.theme)}</span>
      <h3>${echappe(b.title)}</h3>
      <div class="pus"><span>${b.pages} pages</span><span>PDF</span></div>
      <p>${echappe(b.promise)}</p>
      ${prixDe(b)}
      <a class="text-link" href="${bookUrl(b)}">${b.price ? 'Lire le détail' : 'Télécharger'} ${IC2.fleche}</a>
    </div>
  </article>`;
}

/* =========================================================================
   L’ACCUEIL — dix blocs, dans l’ordre du modèle
   ========================================================================= */
function accueil() {
  const capital = guide('capital'), code = guide('code'), protocole = guide('protocole');

  /* 1 — le héros : une phrase, deux jetons, trois repères */
  const hero = `
<div class="hero-scene">
<section id="top" class="hero section-shell">
  <div class="hero__inner">
    <div class="eyebrow">Méthode · Trois guides</div>
    <h1 class="intro-statement">${phraseIntro(
      [
        'Ce', "n’est", 'pas', "l’envie", 'qui', 'manque.',
        { mot: "C’est", ton: 'doux' }, { mot: 'la', ton: 'doux' }, { mot: 'méthode.', ton: 'doux' },
      ],
      {
        3: `<span class="intro-chip intro-chip--circle" aria-hidden="true"><img alt="" loading="eager" draggable="false" src="${protocole.image}"></span>`,
        5: `<span class="intro-chip intro-chip--card" aria-hidden="true"><img alt="" loading="eager" draggable="false" src="${capital.image}"></span>`,
      }
    )}</h1>
    <div class="hero__facts" aria-label="En bref">
      <span>${IC2.livre}3 guides, 79 pages</span>
      <span>${IC2.argent}Paiement unique, Mobile Money</span>
      <span>${IC2.feuille}PDF immédiat, sans compte</span>
    </div>
  </div>
</section>`;

  /* 2 — les trois pièces */
  const pieces = [
    { t: 'Le Capital', tx: "L’argent. Savoir où il part, et poser des limites.", i: IC2.portefeuille, img: capital.image },
    { t: 'Le Code', tx: 'La décision. Choisir vite, sans suivre les autres.', i: IC2.boussole, img: code.image },
    { t: 'Le Protocole', tx: 'Le temps. Récupérer deux heures par jour.', i: IC2.minuteur, img: protocole.image },
  ];
  const roles = `
<section id="roles" class="combination section-shell">
  <div class="section-intro section-intro--center">
    <div class="section-intro__head">
      <div class="reveal">${kicker(IC2.couches, 'Trois pièces')}</div>
      <div class="reveal" style="--reveal-delay:110ms"><h2>Trois pièces, <span>une méthode.</span></h2></div>
    </div>
    <div class="section-intro__side"></div>
  </div>
  <div class="roles">
    ${pieces
      .map(
        (p, i) => `<div class="reveal role-slot" style="--reveal-delay:${i * 110}ms"><button type="button" class="role${i === 0 ? ' role--active' : ''}" aria-expanded="${i === 0}">
      <span class="role__media" aria-hidden="true"><img alt="" loading="lazy" draggable="false" src="${p.img}"><span class="role__grain"></span><span class="role__scrim"></span></span>
      <span class="role__body"><span class="role__icon">${p.i}</span><span class="role__title">${echappe(p.t)}</span><span class="role__text">${echappe(p.tx)}</span></span>
    </button></div>`
      )
      .join('')}
  </div>
  <p class="combination__close">Le Bâtisseur ne se plaint pas. Il compte ce qu’il a, puis il pose une brique.</p>
</section>
</div>`;

  /* 3 — les trois guides */
  const fiche = (b, cote, i) => `
    <div class="work-slide work-slide--${cote}">
      <a class="work-slide__figure" href="${bookUrl(b)}">
        <span class="work-slide__image"><img alt="Couverture — ${echappe(b.title)}" loading="lazy" decoding="async" src="${b.image}"><span class="work-slide__cta" aria-hidden="true">Ouvrir la fiche</span></span>
        <span class="work-slide__card">
          <span class="work-slide__head"><span class="work-slide__icon">${IC2.livre}</span><span class="work-slide__name">${echappe(b.title)}</span></span>
          <span class="work-slide__title">${echappe(b.promise)}</span>
          <span class="work-slide__tags"><span>${b.pages} pages</span><span>${echappe(b.theme.split(' ')[0])}</span></span>
          ${prixDe(b)}
          <span class="work-slide__note">${echappe(b.problem)}</span>
        </span>
      </a>
    </div>`;
  const guides = `
<section id="work" class="work">
  <div class="section-shell">
    <div class="section-intro section-intro--center">
      <div class="section-intro__head">
        <div class="reveal">${kicker(IC2.livre, 'Les guides')}</div>
        <div class="reveal" style="--reveal-delay:110ms"><h2>Trois guides</h2></div>
      </div>
      <div class="reveal section-intro__side"><p>Écrits pour être lus en une soirée. Chacun traite une seule chose, et la traite à fond.</p></div>
    </div>
  </div>
  <div class="work-stage"><div class="work-stage__inner">${fiche(capital, 'left', 0)}${fiche(code, 'right', 1)}${fiche(protocole, 'left', 2)}</div></div>
  <div class="section-shell"><div class="reveal extra">
    <h3>Ce que ces guides ne font pas.</h3>
    <p>Aucune promesse de revenus. Aucune recette miracle. Aucun remplacement d’un médecin, d’un avocat ou d’un comptable. Quand une situation te dépasse, tu vas voir quelqu’un dont c’est le métier.</p>
  </div></div>
</section>`;

  /* 4 — six étapes */
  const etapes = [
    ['Tu reçois le PDF', 'Le lien arrive tout de suite dans ta boîte mail. Pas de compte à créer, pas de délai.'],
    ['Tu lis la première page', 'Elle tient en dix lignes. Elle dit ce que le guide fait, et ce qu’il ne fait pas.'],
    ['Tu choisis une règle', "Une seule. Celle qui t’embête le plus en ce moment, et que tu peux tenir."],
    ['Tu lui donnes une heure', "Une heure dans ta journée, écrite noir sur blanc. Pas dans ta tête : dans l’agenda."],
    ['Tu la tiens sept jours', 'Sept jours, pas sept semaines. Si ça tient une semaine, ça tient souvent un mois.'],
    ['Tu comptes ce qui a changé', 'Trois lignes sur un carnet. Ce qui a marché, ce qui a lâché, ce que tu gardes.'],
  ];
  const methode = `
<section id="methode" class="work section-shell">
  <div class="section-intro">
    <div class="section-intro__head">
      <div class="reveal">${kicker(IC2.brique, 'La méthode')}</div>
      <div class="reveal" style="--reveal-delay:110ms"><h2>De l’achat<br><span>au troisième mois.</span></h2></div>
    </div>
    <div class="reveal section-intro__side"><p>Six étapes, les mêmes pour tout le monde. Pas parce que les situations se ressemblent, mais parce que savoir ce qui vient ensuite t’empêche d’abandonner.</p></div>
  </div>
  <div class="steps">
    ${etapes
      .map(
        ([t, d], i) => `<div class="reveal step" style="--reveal-delay:${i * 70}ms">
      <span class="step__icon">${[IC2.feuille, IC2.livre, IC2.cible, IC2.calendrier, IC2.sablier, IC2.bilan][i]}</span>
      <h3>${echappe(t)}</h3><p>${echappe(d)}</p></div>`
      )
      .join('')}
  </div>
  <div class="reveal manifesto"><p>Un guide est fini quand il change une semaine, <span>pas quand il est lu.</span></p></div>
</section>`;

  /* 5 — pourquoi on parle comme ça */
  const principes = [
    ['Franc, jamais humiliant.', "On dit ce qui bloque, sans se moquer. Tu n’as rien à prouver à un PDF."],
    ['Pas de consolation.', "Une phrase qui rassure et qui n’apprend rien, c’est du temps perdu. On la coupe."],
    ['Du concret, jamais du rêve.', 'Des comptes, des heures, des phrases à écrire. Pas de vision à quinze ans.'],
    ['Le compte, pas les intentions.', 'Ce qui se mesure reste. Le reste est une bonne intention, et elle ne paie pas.'],
  ];
  const pourquoi = `
<section id="pourquoi" class="why section-shell">
  <div class="section-intro">
    <div class="section-intro__head">
      <div class="reveal">${kicker(IC2.balance, 'Pourquoi on parle comme ça')}</div>
      <div class="reveal" style="--reveal-delay:110ms"><h2>Le Bâtisseur<br><span>ne se raconte pas.</span></h2></div>
    </div>
    <div class="reveal section-intro__side"><p>Un Bâtisseur, ici, c’est quelqu’un qui pose une brique par jour même quand personne ne regarde. Quatre principes tiennent cette façon d’écrire.</p></div>
  </div>
  <div class="observations">
    ${principes
      .map(
        ([t, d], i) => `<div class="observation" tabindex="0"><span class="observation__icon">${IC2.check}</span><span class="observation__slot"><h3>${echappe(t)}</h3><span class="observation__more">${echappe(d)}</span></span></div>`
      )
      .join('')}
  </div>
</section>`;

  /* 6 — avec quoi on travaille */
  const outils = [
    ['Carnet', 'Écrire', 'Une liste, à la main. Ce qui se fait, ce qui reste.'],
    ['Calcul', 'Chiffrer', 'Où part chaque franc, et ce qui reste à la fin du mois.'],
    ['Agenda', 'Réserver', "Une heure posée pour une règle. Pas quand il reste du temps."],
    ['Relevé', 'Vérifier', 'Ce que disent les comptes, pas ce que dit le souvenir.'],
    ['Minuteur', 'Tenir', 'Vingt-cinq minutes sans téléphone, puis on recommence.'],
    ['Photo', 'Compter', 'Une photo de la ligne écrite le jour même. La preuve la plus simple.'],
  ];
  const angles = [20, 65, 110, 155, 200, 245];
  const anneaux = [1, 1.18, 1, 1.2, 1, 1.16];
  const atelier = `
<section id="outils" class="toolfield" aria-label="Avec quoi on travaille">
  <div class="toolfield__stage">
    <div class="toolfield__headline"><h2>Avec quoi<br>on travaille</h2><p class="toolfield__hint">Survole pour lire</p></div>
    <div class="toolfield__items">
      ${outils
        .map(
          ([mot, nom, quoi], i) => `<div class="tool-chip" data-angle="${angles[i]}" data-ring="${anneaux[i]}" tabindex="0" aria-label="${echappe(nom)}, ${echappe(mot)}">
        <span class="tool-chip__inner"><span class="tool-chip__mark"><span class="tool-chip__word">${echappe(mot)}</span></span>
        <span class="tool-chip__info" aria-hidden="true"><strong>${echappe(nom)}</strong><em>${echappe(mot)}</em><small>${echappe(quoi)}</small></span></span></div>`
        )
        .join('')}
    </div>
  </div>
</section>`;

  /* 7 — le parcours, de J1 à J100 */
  const arrets = [
    ['J1', "Le premier soir", 'Le guide acheté, PDF', "Tu lis la première page. C’est le soir où tu décides de commencer par une seule règle."],
    ['J7', 'La première semaine', 'Sept jours plus tard', 'La règle a tenu six jours sur sept. Tu écris le septième, et pourquoi il a lâché.'],
    ['J30', 'Le premier mois', 'Un mois après', 'Les comptes sont écrits quelque part. Tu sais ce qui rentre, ce qui sort, ce qui reste.'],
    ['J60', 'Le deuxième mois', 'Deux mois après', 'Deux limites posées, deux heures récupérées. Ce qui a changé se compte, à la main.'],
    ['J100', 'Le troisième mois', 'Cent jours après', "Tu relis tes trois lignes du début. Ce n’est pas parfait. C’est posé, et ça tient."],
  ];
  const parcours = `
<section id="parcours" class="timeline">
  <div class="section-shell">
    <div class="section-intro">
      <div class="section-intro__head">
        <div class="reveal">${kicker(IC2.ancre, 'Le parcours')}</div>
        <div class="reveal" style="--reveal-delay:110ms"><h2>Le chemin<br><span>de cent jours.</span></h2></div>
      </div>
      <div class="reveal section-intro__side"><p>Cinq arrêts entre le premier soir et le troisième mois. Les dates sont des repères, pas une obligation.</p></div>
    </div>
  </div>
  <div class="chrono"><div class="chrono__stage"><div class="chrono__line"><span class="chrono__line-fill"></span></div>
    <ol class="chrono__track">
      ${arrets
        .map(
          ([jour, titre, org, texte], i) => `<li class="chrono-stop chrono-stop--${i % 2 ? 'down' : 'up'}">
        <span class="chrono-stop__dot"></span>
        <div class="chrono-stop__body">
          <span class="chrono-stop__years">${IC2.calendrier}${echappe(jour)}</span>
          <h3>${echappe(titre)}</h3><span class="chrono-stop__org">${echappe(org)}</span>
          <p>${echappe(texte)}</p>
        </div></li>`
        )
        .join('')}
    </ol>
  </div></div>
</section>`;

  /* 8 — trois choses que le Bâtisseur ne fait pas */
  const trois = [
    ['Il ne jure pas', "Un objectif annoncé n’est pas un objectif tenu. Il écrit la règle, puis il la tient sept jours."],
    ['Il ne compare pas', "Le salaire du voisin ne paie pas tes factures. Il regarde son relevé, pas son fil d’actualité."],
    ['Il ne se plaint pas', "Même nombre d’heures dans une journée. Il compte ce qu’il a, puis il choisit quoi poser."],
  ];
  const troisChoses = `
<section id="regles" class="personal section-shell">
  <div class="personal__split">
    <div class="personal__head">
      <div class="reveal">${kicker(IC2.brique, 'Trois choses')}</div>
      <div class="reveal" style="--reveal-delay:110ms"><h2>Trois choses<br><span>qu’il ne fait pas.</span></h2></div>
    </div>
    <div><dl class="personal__list">
      ${trois
        .map(
          ([t, d], i) => `<div class="reveal personal-row" style="--reveal-delay:${i * 80}ms"><dt><span class="personal-row__num">${String(i + 1).padStart(2, '0')}</span><span aria-hidden="true">·</span>${echappe(t)}</dt><dd>${echappe(d)}</dd></div>`
        )
        .join('')}
    </dl></div>
  </div>
</section>`;

  /* 9 — les questions */
  const questions = `
<section id="questions" class="personal section-shell">
  <div class="personal__split">
    <div class="personal__head">
      <div class="reveal">${kicker(IC2.cible, 'Les questions')}</div>
      <div class="reveal" style="--reveal-delay:110ms"><h2>Ce qu’on<br><span>demande souvent.</span></h2></div>
    </div>
    <div>${faqBloc()}</div>
  </div>
</section>`;

  /* 10 — l’écrire : ce bloc reste, il est le seul endroit où on répond */
  const ecrire = `
<section id="ecrire" class="personal section-shell">
  <div class="personal__split">
    <div class="personal__head">
      <div class="reveal">${kicker(IC2.porte, 'Écris-nous')}</div>
      <div class="reveal" style="--reveal-delay:110ms"><h2>Une question<br><span>avant d’acheter ?</span></h2></div>
    </div>
    <div>
      <p class="ecrire-lead">Écris-nous. On répond en une journée ouvrée, du lundi au samedi. Si le guide ne correspond pas à ta situation, on te le dit.</p>
      <form class="ct-f" id="ecrire-form" novalidate>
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
        <label>Ton message<textarea name="msg" rows="4" placeholder="Dis-nous ce qui se passe."></textarea></label>
        <div class="ct-f-piege" aria-hidden="true"><label>Ne pas remplir<input type="text" name="site" tabindex="-1" autocomplete="off"></label></div>
        <button class="closing__cta" type="submit">Envoyer le message<span class="btn__icon">${IC2.fleche}</span></button>
        <p class="ct-f-note">Le message arrive dans la boîte du tableau de bord. Réponse en une journée ouvrée — et rien n'est publié.</p>
        <p class="ct-f-ok" hidden role="status">Message reçu. On te répond sous 24 h.</p>
        <p class="ct-f-ko" hidden role="alert"></p>
      </form>
    </div>
  </div>
</section>`;

  return [hero, roles, guides, methode, pourquoi, atelier, parcours, troisChoses, questions, ecrire].join('\n');
}

/* le pied de page du modèle --------------------------------------------- */
function pied(page) {
  const titre = page === 'livre' ? 'On commence ?' : page === 'commande' ? 'Tu y es presque.' : 'On commence ?';
  const lettres = titre
    .split(' ')
    .map((mot) => `<span class="blur-letters__word" aria-hidden="true">${[...mot].map((c) => `<span class="blur-letters__char">${c === ' ' ? '&nbsp;' : echappe(c)}</span>`).join('')}</span>`)
    .join('');
  const lien1 = page === 'accueil' ? `<a class="closing__cta" href="/livre/capital">Prendre Le Capital<span class="btn__icon">${IC2.fleche}</span></a>` : `<a class="closing__cta" href="/#work">Voir les trois guides<span class="btn__icon">${IC2.fleche}</span></a>`;
  const lien2 =
    page === 'accueil'
      ? `<a class="closing__cta closing__cta--ghost" href="/livre/protocole">Le Protocole, gratuit<span class="btn__icon">${IC2.fleche}</span></a>`
      : `<a class="closing__cta closing__cta--ghost" href="/">Retour à l’accueil<span class="btn__icon btn__icon--up">${IC2.haut}</span></a>`;
  return `<div class="closing__inner">
    <h2 class="blur-letters"><span class="visually-hidden">${echappe(titre)}</span>${lettres}</h2>
    <p class="closing__lead">Prends le premier guide, ou les trois. Le Protocole est offert.</p>
    <div class="closing__actions">${lien1}${lien2}</div>
    <div class="closing__foot">
      <a class="is-mail" href="mailto:kheopset@gmail.com">kheopset@gmail.com</a>
      <a href="https://wa.me/237654172703">+237 6 54 17 27 03</a>
      <a href="/legal">Informations légales</a>
      <label>Devise<select id="devise" aria-label="Choisir la devise"><option value="XAF">XAF</option><option value="EUR">EUR</option><option value="USD">USD</option></select></label>
      <span>© ${new Date().getFullYear()} Kheops Set</span>
    </div>
  </div>`;
}

/* =========================================================================
   LA FICHE D’UN GUIDE
   ========================================================================= */
function ficheGuide(id) {
  const b = guide(id);
  const autres = books.filter((x) => x.id !== b.id);
  return `
<section class="hero section-shell fiche-tete">
  <div class="hero__inner">
    <div class="eyebrow">${echappe(b.theme)} · ${b.pages} pages</div>
    <h1 class="intro-statement">${phraseIntro(
      [
        { mot: b.title.split(' ').slice(0, 2).join(' '), ton: '' },
        { mot: b.title.split(' ').slice(2).join(' ') || '', ton: 'doux' },
      ],
      {}
    )}</h1>
    <p class="fiche-promesse">${echappe(b.promise)}</p>
    <div class="hero__facts" aria-label="En bref">
      <span>${IC2.feuille}PDF immédiat</span>
      <span>${IC2.argent}${b.price ? prixDe(b) + ' paiement unique' : 'Gratuit, sans compte'}</span>
      <span>${IC2.livre}${b.pages} pages</span>
    </div>
    <div class="fiche-actions">
      <a class="closing__cta" href="/commande?id=${b.id}">${b.price ? 'Commander' : 'Télécharger'}<span class="btn__icon">${IC2.fleche}</span></a>
      <a class="closing__cta closing__cta--ghost" href="/#work">Les trois guides<span class="btn__icon">${IC2.fleche}</span></a>
    </div>
  </div>
</section>

<section class="section-shell fiche-corps">
  <div class="fiche-visuel reveal"><img src="${b.image}" alt="Couverture — ${echappe(b.title)}" width="420" height="520" loading="lazy" decoding="async"></div>
  <div class="fiche-texte">
    <div class="reveal">${kicker(IC2.cible, 'Le problème')}</div>
    <p class="reveal fiche-p">${echappe(b.problem)}</p>
    <div class="reveal">${kicker(IC2.check, 'Ce que tu obtiens')}</div>
    <ul class="fiche-liste reveal">${b.benefits.map((x) => `<li>${echappe(x)}</li>`).join('')}</ul>
    <p class="reveal fiche-resultat">${echappe(b.result)}</p>
    <p class="reveal fiche-note">${echappe(b.note)}</p>
  </div>
</section>

<section class="personal section-shell">
  <div class="personal__split">
    <div class="personal__head"><div class="reveal">${kicker(IC2.livre, 'Les autres guides')}</div><div class="reveal"><h2>Le reste<br><span>de la méthode.</span></h2></div></div>
    <div><dl class="personal__list">${autres
      .map(
        (x, i) => `<div class="reveal personal-row"><dt><a href="/livre/${x.id}"><span class="personal-row__num">${String(i + 1).padStart(2, '0')}</span><span aria-hidden="true">·</span>${echappe(x.title)}</a></dt><dd>${echappe(x.promise)} ${x.price ? fmt(x.price) + ' FCFA.' : 'Gratuit.'}</dd></div>`
      )
      .join('')}</dl></div>
  </div>
</section>`;
}

/* =========================================================================
   LES MENTIONS
   ========================================================================= */
function legal() {
  return `
<section class="hero section-shell fiche-tete">
  <div class="hero__inner">
    <div class="eyebrow">Mentions légales · données</div>
    <h1 class="intro-statement">${phraseIntro([{ mot: 'Qui vend,', ton: '' }, { mot: 'quoi,', ton: '' }, { mot: 'et sous quelles conditions.', ton: 'doux' }], {})}</h1>
    <p class="fiche-promesse">Tout ce qui engage l'achat, écrit en clair. Dernière mise à jour : décembre 2026.</p>
  </div>
</section>
<section class="section-shell legal-page">
  <div class="legal-bloc reveal"><h2>L'éditeur</h2>
    <p>Kheops Set est une maison de guides numériques. Elle est éditée depuis Douala, au Cameroun, par une équipe de trois personnes.</p>
    <p>Le responsable de la publication est le fondateur de Kheops Set. Pour toute question, une seule adresse suffit.</p>
    <dl class="legal-liste"><dt>Responsable</dt><dd>Kheops Set</dd><dt>Email</dt><dd><a href="mailto:kheopset@gmail.com">kheopset@gmail.com</a></dd><dt>Téléphone</dt><dd><a href="https://wa.me/237654172703">+237 6 54 17 27 03</a></dd><dt>Ville</dt><dd>Douala, Cameroun</dd></dl>
  </div>
  <div class="legal-bloc reveal"><h2>Les produits</h2>
    <p>Trois guides numériques au format PDF. Le Capital du Bâtisseur fait 49 pages et coûte 7 990 FCFA. Le Code du Bâtisseur fait 24 pages et coûte 3 995 FCFA. Le Protocole d'Isolation fait 6 pages et il est gratuit.</p>
    <p>Ce sont des textes éducatifs. Ils ne promettent aucun revenu. Ils ne remplacent ni un médecin, ni un avocat, ni un comptable.</p>
    <p>Les pages annoncées sont celles du fichier livré. Les exemples cités viennent de situations réelles, sans nom et sans détail qui permettrait de reconnaître quelqu'un.</p>
  </div>
  <div class="legal-bloc reveal"><h2>Le prix</h2>
    <p>Le prix est affiché en francs CFA. Il est ferme au moment de la commande, et il inclut tout : pas de frais cachés, pas d'abonnement.</p>
    <p>Les conversions en euros et en dollars sont indicatives. Elles suivent le taux du jour, sans garantie. Le montant réel est celui que Chariow affiche au paiement.</p>
    <p>Une promotion peut modifier le prix. Elle est annoncée sur le site, avec le prix normal barré et la remise en pourcentage.</p>
  </div>
  <div class="legal-bloc reveal"><h2>Le paiement</h2>
    <p>Le paiement est traité par Chariow, notre encaisseur. Mobile Money ou carte, au choix, sur sa page sécurisée.</p>
    <p>Aucune donnée de carte ne passe par ce site. Nous ne voyons ni le numéro, ni le cryptogramme, ni le solde du compte mobile.</p>
    <p>Quatre informations seulement sont demandées : prénom, nom, email et téléphone. Elles partent directement chez Chariow.</p>
  </div>
  <div class="legal-bloc reveal"><h2>La livraison</h2>
    <p>Le lien de téléchargement part par email dans les secondes qui suivent la confirmation du paiement.</p>
    <p>Il arrive parfois que le message tombe dans les indésirables. Regarde ce dossier avant de nous écrire. Si rien n'arrive d'ici une heure, écris-nous et on te le renvoie.</p>
    <p>Le fichier reste accessible depuis ton espace client Chariow. Tu peux le retélécharger autant de fois que tu veux.</p>
  </div>
  <div class="legal-bloc reveal"><h2>Le retour</h2>
    <p>Un fichier numérique ne se reprend pas. C'est pour cette raison que le Protocole est gratuit : il permet de voir le style avant de payer.</p>
    <p>Si le contenu ne correspond pas à ce qui est annoncé, écris-nous dans les sept jours. On cherche une solution. On rembourse si le guide est en cause.</p>
  </div>
  <div class="legal-bloc reveal"><h2>Les données</h2>
    <p>Les informations de commande servent à deux choses : éditer le reçu et envoyer le PDF. Elles ne sont ni revendues, ni partagées avec un tiers publicitaire.</p>
    <p>Le journal des ventes est tenu par nos soins, pour la comptabilité. Les messages du formulaire de contact restent dans notre tableau de bord.</p>
    <p>Tu peux demander l'accès, la correction ou la suppression de tes données. Écris à kheopset@gmail.com. On répond en une journée ouvrée.</p>
  </div>
  <div class="legal-bloc reveal"><h2>La mesure d'audience</h2>
    <p>Le site utilise Google Analytics. Il reste désactivé tant que tu n'as pas cliqué sur « D'accord ». Aucun cookie publicitaire n'est posé, et rien n'est revendu.</p>
    <p>Pour refuser, un seul bouton suffit. Le site fonctionne exactement pareil : les guides, le tunnel et les fiches ne dépendent pas de la mesure.</p>
  </div>
  <div class="legal-bloc reveal"><h2>La propriété du texte</h2>
    <p>Les guides restent la propriété de Kheops Set. Tu peux les lire, les annoter et les imprimer pour toi.</p>
    <p>Tu ne peux pas les revendre, ni les diffuser en entier, ni les utiliser pour un service payant. Pour citer un passage, indique la source.</p>
  </div>
  <div class="legal-bloc reveal"><h2>La loi applicable</h2>
    <p>La vente est soumise au droit camerounais. En cas de désaccord, on cherche d'abord une solution écrite, entre nous.</p>
    <p>Si aucune solution n'est trouvée, le litige revient aux tribunaux de Douala. Rien dans cette page ne te retire les droits que la loi te donne.</p>
  </div>
  <div class="legal-bloc reveal"><h2>Nous joindre</h2>
    <p>Pour une commande, une question avant l'achat ou un problème de téléchargement, une adresse : kheopset@gmail.com. Le téléphone et WhatsApp fonctionnent aussi.</p>
    <p>Réponse en une journée ouvrée, du lundi au samedi. Nous écrivons en français simple, sans détour.</p>
  </div>
</section>`;
}

/* =========================================================================
   LA PAGE INTROUVABLE
   ========================================================================= */
function introuvable() {
  return `
<section class="hero section-shell fiche-tete">
  <div class="hero__inner">
    <div class="eyebrow">Erreur 404</div>
    <h1 class="intro-statement">${phraseIntro([{ mot: 'Cette page', ton: '' }, { mot: "n’existe pas.", ton: 'doux' }], {})}</h1>
    <p class="fiche-promesse">Le lien est peut-être ancien. Les trois guides, eux, sont toujours là.</p>
    <div class="fiche-actions"><a class="closing__cta" href="/">Revenir à l’accueil<span class="btn__icon">${IC2.fleche}</span></a></div>
  </div>
</section>`;
}

/* =========================================================================
   LE TUNNEL — mêmes identifiants, autre habit
   ========================================================================= */
function commande(){
  const cle=new URLSearchParams(location.search).get('id') || 'capital';
  const b=guide(cle) || books[0];
  const etat=new URLSearchParams(location.search).get('etat');
  const note=etat==='retour'?`<p class="checkout-note" role="status"><b>Paiement transmis à Chariow.</b> La confirmation arrive par email dans les secondes qui suivent ; le PDF part à la même adresse. Rien reçu d’ici une heure ? Écris-nous.</p>`
    :etat==='recu'?`<p class="checkout-note" role="status"><b>Commande confirmée.</b> Le guide est déjà parti sur ton adresse email.</p>`
    :etat==='deja'?`<p class="checkout-note" role="status"><b>Tu possèdes déjà ce guide.</b> Retrouve-le dans ton espace client Chariow, ou écris-nous et on te le renvoie.</p>`:'';
  return `
<section class="hero section-shell fiche-tete">
  <div class="hero__inner">
    <div class="eyebrow">Ta commande</div>
    <h1 class="intro-statement">${phraseIntro([{ mot: 'Encore un pas', ton: '' }, { mot: 'et tu y es.', ton: 'doux' }], {})}</h1>
    <p class="fiche-promesse">Remplis tes informations. Le paiement, si nécessaire, sera traité sur la page sécurisée de Chariow.</p>
    <div class="fiche-actions"><a class="text-link" href="/livre/${b.id}">${IC.gauche} Retour au guide</a></div>
  </div>
</section>

<section class="section-shell co-page">
  <div class="co-panneau">
    ${note}
    <div class="co-produit"><img src="${b.image}" alt="Couverture — ${echappe(b.title)}"><div><small>TON GUIDE</small><h2>${echappe(b.title)}</h2>${prixDe(b)}</div></div>
    <form id="checkout-form" class="co-form" novalidate>
<div class="co-progress" aria-hidden="true"><span id="co-progress-fill"></span></div>
<p class="co-why" id="checkout-why"><span class="co-why-i" aria-hidden="true">${IC.cadenas}</span><span><b>Pourquoi ces quatre informations ?</b>Prénom, nom, email et téléphone partent <strong>directement chez Chariow</strong>, notre encaisseur : ils servent à <strong>éditer ton reçu</strong> et à <strong>t’envoyer le PDF</strong>. Rien d’autre n’est demandé, et <strong>aucune donnée de carte</strong> ne passe par ce site.</span></p>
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
<button class="closing__cta co-submit" type="submit">${b.price?'Continuer vers le paiement':'Obtenir le guide'}<span class="btn__icon">${IC2.fleche}</span></button>
<p class="co-fine">Le prix final et la devise de débit sont fixés par Chariow au moment du paiement. Les conversions affichées ici sont indicatives.</p>
<p role="status" id="checkout-status" aria-live="polite"></p>
</form>
  </div>
</section>`;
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
  const piedEl = document.getElementById('pied');
  if (piedEl) piedEl.innerHTML = pied(page);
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
  animer();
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
  const e = document.querySelector('.site-header');
  if (!e) return;
  const etapes = [...document.querySelectorAll('.site-header nav a[data-cible]')];
  const cibles = etapes.map((x) => document.getElementById(x.dataset.cible)).filter(Boolean);
  if (!cibles.length) { addEventListener('scroll', () => e.classList.toggle('est-colle', window.scrollY > 24), { passive: true }); return; }
  const maj = () => {
    e.classList.toggle('est-colle', window.scrollY > 24);
    if (!cibles.length) return;
    const y = window.scrollY + innerHeight * 0.42;
    let actif = 0;
    cibles.forEach((c, i) => { if (c.offsetTop <= y) actif = i; });
    etapes.forEach((x, i) => x.classList.toggle('is-active', i === actif));
  };
  maj();
  addEventListener('scroll', maj, { passive: true });
}

/* ---------- les animations du modèle, en CSS pur ------------------------- */
function animer() {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- GSAP : les effets qui suivent le défilement ---------------- */
  /* Le modèle ne se contente pas de faire apparaître : son héros reste collé
     et s'efface pendant que la section suivante le recouvre. Mesuré sur
     place : opacity 1 → 0,4 et scale 1 → 0,97, linéaire, sur la hauteur du
     héros. C'est ScrollTrigger qui le fait ici, pas une règle CSS. */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.getAll().forEach((t) => t.kill());
    const scene = document.querySelector('.hero-scene');
    const heros = scene && scene.querySelector('.hero__inner');
    if (heros && !calme) {
      gsap.to(heros, {
        opacity: 0.4,
        scale: 0.97,
        ease: 'none',
        scrollTrigger: {
          trigger: scene.querySelector('.hero'),
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }

  /* les révélations au défilement */
  const anime = '.reveal, .blur-letters, .intro-statement, .observation';
  document.querySelectorAll(anime).forEach((el) => el.classList.remove('is-visible'));
  if (calme) {
    document.querySelectorAll(anime).forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { rootMargin: '-6% 0px -10% 0px', threshold: 0.05 });
    document.querySelectorAll('.reveal, .blur-letters, .observation').forEach((el) => io.observe(el));
    /* les quatre observations montent l'une après l'autre, 70 ms d'écart */
    document.querySelectorAll('.observation').forEach((el, i) => el.style.setProperty('--observation-delay', (i * 70) + 'ms'));
    /* la phrase du héros part tout de suite : c'est la première chose vue */
    document.querySelectorAll('.hero .intro-statement').forEach((el) => requestAnimationFrame(() => el.classList.add('is-visible')));
  }

  /* ---------- les icônes se dessinent ------------------------------------ */
  /* Le modèle pose sur chaque trait un `stroke-dasharray` égal à sa longueur,
     puis le fait tomber à zéro : 0,85 s, cubic-bezier(.22,1,.36,1), 65 ms
     d'écart entre deux traits. Relevé dans son DOM. */
  if (!calme) {
    const traitsDe = (svg) => [...svg.querySelectorAll('path, line, polyline, circle, ellipse, rect')];
    const svgs = [...document.querySelectorAll('.kheops-site svg')].filter((s) => traitsDe(s).length);
    svgs.forEach((s) => traitsDe(s).forEach((t) => {
      let l = 0;
      try { l = t.getTotalLength(); } catch (e) { l = 0; }
      if (!l) return;
      t.style.strokeDasharray = l;
      t.style.strokeDashoffset = l;
    }));
    const dessinateur = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (!e.isIntersecting) return;
        traitsDe(e.target).forEach((t, i) => {
          t.style.transition = 'stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1) ' + (i * 65) + 'ms';
          t.style.strokeDashoffset = 0;
        });
        dessinateur.unobserve(e.target);
      });
    }, { threshold: 0.25 });
    svgs.forEach((s) => dessinateur.observe(s));
  }

  /* les pastilles d'outils : un cercle, comme dans le modèle */
  const champ = document.querySelector('.toolfield__items');
  if (champ) {
    const placer = () => {
      const l = champ.clientWidth, h = champ.clientHeight;
      const rayon = Math.min(l * 0.3, h * 0.3, 280);
      champ.querySelectorAll('.tool-chip').forEach((c) => {
        const a = (parseFloat(c.dataset.angle) || 0) * Math.PI / 180;
        const r = (parseFloat(c.dataset.ring) || 1) * rayon;
        c.style.transform = 'translate(' + (Math.cos(a) * r).toFixed(1) + 'px,' + (Math.sin(a) * r).toFixed(1) + 'px)';
      });
    };
    placer();
    addEventListener('resize', placer, { passive: true });
  }

  /* les cartes-rôles : une seule ouverte, comme dans le modèle.
     Mesuré sur place : le survol suffit à ouvrir une carte, le focus clavier
     aussi, le clic aussi — et rien ne se referme : il y a toujours une carte
     ouverte. */
  const roles = [...document.querySelectorAll('.role')];
  const ouvrirRole = (cible) => roles.forEach((x) => {
    const on = x === cible;
    x.classList.toggle('role--active', on);
    x.setAttribute('aria-expanded', on ? 'true' : 'false');
  });
  roles.forEach((r) => {
    r.addEventListener('mouseenter', () => ouvrirRole(r));
    r.addEventListener('focus', () => ouvrirRole(r));
    r.addEventListener('click', () => ouvrirRole(r));
  });

  /* les guides : l'empilement au défilement */
  const scene = document.querySelector('.work-stage');
  const lames = [...document.querySelectorAll('.work-slide')];
  if (scene && lames.length) {
    const poser = () => {
      const boite = scene.getBoundingClientRect();
      const course = scene.offsetHeight - innerHeight;
      const avance = Math.min(Math.max(-boite.top / (course || 1), 0), 1) * (lames.length - 1);
      lames.forEach((l, i) => {
        const d = i - avance;
        const actif = Math.abs(d) < 0.55;
        l.style.opacity = actif ? 1 : 0;
        l.style.transform = 'translate3d(' + (d * (d < 0 ? -18 : 18)).toFixed(1) + '%,' + (d * -14).toFixed(1) + 'px,0) scale(' + (1 - Math.min(Math.abs(d), 1) * 0.06).toFixed(3) + ')';
        l.style.pointerEvents = actif ? 'auto' : 'none';
      });
    };
    addEventListener('scroll', poser, { passive: true });
    addEventListener('resize', poser, { passive: true });
    poser();
  }

  /* la frise : elle glisse, le trait se remplit */
  const chrono = document.querySelector('.chrono');
  if (chrono) {
    const piste = chrono.querySelector('.chrono__track');
    const trait = chrono.querySelector('.chrono__line-fill');
    const poser = () => {
      const boite = chrono.getBoundingClientRect();
      const course = chrono.offsetHeight - innerHeight;
      const p = Math.min(Math.max(-boite.top / (course || 1), 0), 1);
      const trop = Math.max(piste.scrollWidth - innerWidth + 120, 0);
      piste.style.transform = 'translate3d(' + (-p * trop).toFixed(1) + 'px,0,0)';
      if (trait) trait.style.width = (12 + p * 88).toFixed(1) + '%';
    };
    addEventListener('scroll', poser, { passive: true });
    addEventListener('resize', poser, { passive: true });
    poser();
  }

  /* le rideau d'ouverture ne s'affiche qu'une fois par visite */
  const rideau = document.querySelector('.intro-curtain');
  if (rideau) {
    let deja = false;
    try { deja = sessionStorage.getItem('kheops-rideau') === '1'; } catch (e) {}
    if (deja || calme) rideau.remove();
    else {
      try { sessionStorage.setItem('kheops-rideau', '1'); } catch (e) {}
      rideau.addEventListener('animationend', () => rideau.remove());
    }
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
