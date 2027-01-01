/* ==========================================================================
   v94 · le menu, le routeur, les actions et le démarrage
   ========================================================================== */

const MENU = [
  { cle: 'dashboard', titre: 'Tableau de bord', icone: 'grille', liens: [
    { route: '', nom: 'Vue d’ensemble', icone: 'grille' },
    { route: 'ventes', nom: 'Ventes', icone: 'billet' },
    { route: 'trafic', nom: 'Trafic', icone: 'courbe' },
    { route: 'marketing', nom: 'Marketing', icone: 'megaphone' }
  ] },
  { cle: 'clients', titre: 'Clients', icone: 'personnes', liens: [
    { route: 'messages', nom: 'Messages', icone: 'mail' },
    { route: 'clients', nom: 'Clients', icone: 'personnes' },
    { route: 'contact-ajout', nom: 'Ajouter un contact', icone: 'plus' }
  ] },
  { cle: 'boutique', titre: 'Boutique', icone: 'livre', liens: [
    { route: 'guides', nom: 'Guides', icone: 'livre' },
    { route: 'prix', nom: 'Prix & promotions', icone: 'etiquettes' },
    { route: 'commandes', nom: 'Commandes', icone: 'panier' },
    { route: 'transactions', nom: 'Transactions', icone: 'echange' },
    { route: 'factures', nom: 'Factures', icone: 'facture' },
    { route: 'calendrier', nom: 'Calendrier', icone: 'calendrier' }
  ] },
  { cle: 'analyse', titre: 'Analyse', icone: 'courbe', liens: [
    { route: 'graphiques/courbe', nom: 'Courbe', icone: 'courbe' },
    { route: 'graphiques/barres', nom: 'Barres', icone: 'barres' },
    { route: 'graphiques/camembert', nom: 'Camembert', icone: 'camembert' },
    { route: 'graphiques/radar', nom: 'Radar', icone: 'radar' },
    { route: 'graphiques/radial', nom: 'Radial', icone: 'cible' }
  ] },
  { cle: 'tableaux', titre: 'Tableaux', icone: 'tableau', liens: [
    { route: 'tableau-simple', nom: 'Tableau simple', icone: 'tableau' },
    { route: 'tableau-donnees', nom: 'Tableau de données', icone: 'liste' }
  ] },
  { cle: 'outils', titre: 'Outils', icone: 'reglage', liens: [
    { route: 'journal', nom: 'Journal', icone: 'journal' },
    { route: 'integrations', nom: 'Clés & intégrations', icone: 'cle' },
    { route: 'reglages', nom: 'Réglages', icone: 'reglage' },
    { route: 'profil', nom: 'Profil', icone: 'user' },
    { route: 'faq', nom: 'Aide', icone: 'question' }
  ] }
];


/* ---------- le menu ---------- */
function peindreMenu() {
  const ici = routeCourante();
  $('#menu').innerHTML = MENU.map((g) => {
    const ouvert = ETAT.menuOuvert[g.cle] !== false;
    const actif = g.liens.some((l) => l.route === ici);
    return '<div class="groupe' + (ouvert || actif ? ' ouvert' : '') + '" data-groupe="' + g.cle + '">' +
      '<button class="titre" data-faire="basculer-groupe" data-cle="' + g.cle + '" aria-expanded="' + (ouvert || actif) + '">' +
      ico(g.icone, 16) + '<span>' + g.titre + '</span>' + ico('fleche', 13, 'chev') + '</button>' +
      '<div class="sous">' + g.liens.map((l) =>
        '<a class="lien' + (l.route === ici ? ' actif' : '') + '" href="#/' + l.route + '" data-route="' + l.route + '">' +
        ico(l.icone, 17) + '<span>' + l.nom + '</span>' +
        (l.route === 'ventes' && toutesLesVentes().filter((v) => !v.paye).length ? '<span class="pastille">' + toutesLesVentes().filter((v) => !v.paye).length + '</span>' : '') +
        (l.route === 'messages' && nonLus() ? '<span class="pastille">' + nonLus() + '</span>' : '') +
        '</a>').join('') + '</div></div>';
  }).join('');
}

/* ---------- routeur ---------- */
function routeCourante() {
  const h = (location.hash || '#/').replace(/^#\/?/, '');
  return h.split('?')[0].replace(/\/$/, '') || '';
}
/* l'attente a la forme de ce qui vient : un titre, trois cartes, un grand
   cadre. Rien ne saute quand les vraies données arrivent. */
function esquisseDePage() {
  const carte = (h, l) => '<div class="carte"><div class="squelette" style="width:' + l + ';height:11px;margin-bottom:14px"></div>' +
    '<div class="squelette" style="width:' + h + ';height:26px;border-radius:8px"></div>' +
    '<div class="squelette" style="width:64%;height:10px;margin-top:12px"></div></div>';
  return '<div class="haut"><div><div class="squelette" style="width:210px;height:24px;border-radius:8px"></div>' +
    '<div class="squelette" style="width:330px;height:11px;margin-top:9px"></div></div></div>' +
    '<div class="esquisse-rangee">' + carte('62%', '48%') + carte('54%', '44%') + carte('70%', '52%') + '</div>' +
    '<div class="carte" style="margin-top:16px"><div class="squelette" style="width:180px;height:13px"></div>' +
    '<div class="squelette" style="width:100%;height:190px;margin-top:16px;border-radius:10px"></div></div>';
}
function routeVersVue(route) {
  if (route === '') return vueEnsemble;
  if (route === 'messages') return vueMessages;
  if (route === 'ventes') return vueVentes;
  if (route === 'trafic') return vueTrafic;
  if (route === 'marketing') return vueMarketing;
  if (route === 'clients') return vueClients;
  if (route === 'contact-ajout') return vueAjouterContact;
  if (route === 'guides') return vueGuides;
  if (route === 'prix') return vuePrix;
  if (route === 'commandes') return vueCommandes;
  if (route === 'transactions') return vueTransactions;
  if (route === 'factures') return vueFactures;
  if (route === 'calendrier') return vueCalendrier;
  if (route.indexOf('graphiques/') === 0) return () => vueGraphique(route.split('/')[1]);
  if (route === 'tableau-simple') return vueTableauSimple;
  if (route === 'tableau-donnees') return vueTableauDonnees;
  if (route === 'journal') return vueJournal;
  if (route === 'integrations') return vueIntegrations;
  if (route === 'reglages') return vueReglages;
  if (route === 'profil') return vueProfil;
  if (route === 'faq') return vueFaq;
  return vueIntrouvable;
}
/* Une adresse tapée à la main qui ne correspond à rien : on le dit franchement,
   sans quitter le tableau de bord. */
function vueIntrouvable() {
  return hautDePage('Page introuvable', 'Cette adresse ne correspond à aucune page du tableau de bord.',
    '<a class="btn" href="#/">' + ico('grille', 16) + ' Revenir à la vue d’ensemble</a>', '') +
    carteSimple('', '', vide('Rien ici', 'Le menu de gauche mène partout ailleurs.'));
}
const CACHE_ROUTE = {
  '': ['overview', 'leads', 'ventes', 'config', 'stats', 'messages'],
  ventes: ['ventes', 'config'],
  trafic: ['stats'],
  marketing: ['stats', 'leads', 'ventes'],
  clients: ['leads', 'ventes'],
  messages: ['messages'],
  'contact-ajout': ['config'],
  reglages: ['reglages', 'messages'],
  guides: ['config', 'ventes'],
  prix: ['config'],
  commandes: ['ventes'],
  transactions: ['ventes'],
  factures: ['ventes', 'config'],
  calendrier: ['stats', 'ventes'],
  journal: ['journal'],
  'tableau-simple': ['leads'],
  'tableau-donnees': ['leads', 'ventes']
};
async function chargerPour(route, force) {
  const besoin = CACHE_ROUTE[route] || (route.indexOf('graphiques/') === 0 ? ['stats', 'leads', 'ventes', 'config'] : null);
  if (!besoin) return;
  const travaux = [];
  if (besoin.indexOf('overview') !== -1) travaux.push(donnees('overview', force));
  if (besoin.indexOf('leads') !== -1) travaux.push(donnees('leads', force));
  if (besoin.indexOf('ventes') !== -1) travaux.push(donnees('ventes', force));
  if (besoin.indexOf('config') !== -1) travaux.push(chargerCatalogue(force));
  if (besoin.indexOf('stats') !== -1) travaux.push(chargerStats(14).then(() => chargerStats(30)));
  if (besoin.indexOf('messages') !== -1) travaux.push(donnees('messages', force));
  if (besoin.indexOf('reglages') !== -1) travaux.push(donnees('reglages', force));
  if (besoin.indexOf('journal') !== -1) travaux.push(donnees('journal', true));
  await Promise.all(travaux);
}
let RENDU = 0;
async function rendre(force) {
  const route = routeCourante();
  const corps = $('#vue');
  /* un rendu lent (chargement des données) ne doit jamais repeindre par-dessus
     la page que l'on vient d'ouvrir : seul le dernier rendu demandé peint. */
  const mien = ++RENDU;
  if (!ETAT.session || !ETAT.session.connecte) { afficherPorte(); return; }
  document.body.classList.remove('porte');
  $('#sidebar').hidden = false;
  document.querySelector('.entete').hidden = false;
  if (!force) corps.innerHTML = esquisseDePage();
  try {
    await chargerPour(route, force);
    if (mien !== RENDU) return;
    corps.innerHTML = routeVersVue(route)();
    peindreMenu();
    apresRendu(route);
    anime(corps);
  } catch (e) {
    if (mien !== RENDU) return;
    corps.innerHTML = hautDePage('Cette page n’a pas pu s’afficher', 'Le reste du tableau de bord fonctionne.',
      '<button class="btn" data-faire="rafraichir">Réessayer</button>') +
      '<div class="alerte faute">' + ico('alerte', 18) + '<div><b>' + echappe(e.message) + '</b>Prévenez-moi si cela se reproduit : la page et l’heure suffisent à retrouver la cause.</div></div>';
  }
  if (mien !== RENDU) return;
  window.scrollTo({ top: 0 });
  corps.focus({ preventScroll: true });
}
/* les effets du démo : au survol d'une courbe, un réticule et une bulle */
function brancheInfobulles(racine) {
  (racine || document).querySelectorAll('.ta-aire[data-aire]').forEach((hote) => {
    if (hote.dataset.branche === '1') return;
    hote.dataset.branche = '1';
    const svg = hote.querySelector('svg');
    const bulle = hote.querySelector('.ta-infobulle');
    const reticule = hote.querySelector('.ta-reticule');
    if (!svg || !bulle || !reticule) return;
    let donnees = null;
    try { donnees = JSON.parse(hote.dataset.aire || 'null'); } catch (e) { donnees = null; }
    if (!donnees || !donnees.labels || !donnees.labels.length) return;
    const capture = hote.querySelector('.ta-capture');
    if (!capture) return;
    const n = donnees.labels.length;
    const placer = (evt) => {
      const boite = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      const x = ((evt.clientX - boite.left) / boite.width) * vb.width;
      const margeG = Number((hote.dataset.marges || '40,12').split(',')[0]) || 40;
      const margeD = Number((hote.dataset.marges || '40,12').split(',')[1]) || 12;
      const zone = vb.width - margeG - margeD;
      const i = Math.max(0, Math.min(n - 1, Math.round(((x - margeG) / zone) * (n - 1))));
      const px = margeG + (i / Math.max(1, n - 1)) * zone;
      reticule.setAttribute('x1', px.toFixed(1));
      reticule.setAttribute('x2', px.toFixed(1));
      reticule.classList.add('on');
      bulle.innerHTML = '<b>' + donnees.labels[i] + '</b>' + donnees.series.map((s) =>
        '<br>' + s.nom + ' : <b>' + nombre((s.valeurs || [])[i] || 0) + '</b>').join('');
      bulle.style.left = ((px / vb.width) * boite.width) + 'px';
      bulle.style.top = ((24 / vb.height) * boite.height) + 'px';
      bulle.classList.add('on');
    };
    capture.addEventListener('mousemove', placer);
    capture.addEventListener('touchmove', (e) => { if (e.touches[0]) placer(e.touches[0]); }, { passive: true });
    const sortir = () => { bulle.classList.remove('on'); reticule.classList.remove('on'); };
    capture.addEventListener('mouseleave', sortir);
    capture.addEventListener('touchend', sortir);
  });
}
function apresRendu(route) {
  brancheInfobulles(document);
  if (route === 'reglages') {
    const sel = document.getElementById('p-ligne');
    if (sel) sel.value = String(TABLEAUX.donnees ? TABLEAUX.donnees.parPage : 8);
  }
  const selPeriode = document.getElementById('periode-trafic');
  if (selPeriode) {
    selPeriode.addEventListener('change', async () => {
      ETAT.periodeTrafic = Number(selPeriode.value) || 14;
      await chargerStats(ETAT.periodeTrafic);
      rendre(true);
    });
  }
  if (route === 'prix') {
    $$('[data-prod]').forEach((carte) => {
      const promo = carte.querySelector('[data-role="promo"]');
      const prixPromo = carte.querySelector('[data-role="prixPromo"]');
      const prix = carte.querySelector('[data-role="prix"]');
      const apercu = carte.querySelector('[data-role="apercu"]');
      const maj = () => {
        const p = Number(prix.value) || 0, pp = Number(prixPromo.value) || 0;
        apercu.innerHTML = (promo.checked && pp && pp < p)
          ? '<span class="pastille vert">−' + Math.round((1 - pp / p) * 100) + ' %</span>'
          : (promo.checked ? '<span class="pastille rouge">promo invalide</span>' : '<span class="pastille">Prix normal</span>');
      };
      [promo, prixPromo, prix].forEach((el) => el.addEventListener('input', maj));
      promo.addEventListener('change', maj);
    });
  }
}

/* ---------- la porte ---------- */
function afficherPorte() {
  document.body.classList.add('porte');
  $('#sidebar').hidden = true;
  document.querySelector('.entete').hidden = true;
  const connecte = location.hash.indexOf('#/connexion') !== -1;
  $('#vue').innerHTML = connecte ? vueConnexion() : vueConnexion();
  const champ = document.getElementById('porte-mdp');
  if (champ) {
    champ.addEventListener('keydown', (e) => { if (e.key === 'Enter') entrer(); });
    champ.focus();
  }
}
async function entrer() {
  const champ = document.getElementById('porte-mdp');
  const msg = document.getElementById('porte-msg');
  if (!champ) return;
  const mdp = champ.value;
  if (!mdp) { if (msg) msg.textContent = 'Entrez le mot de passe.'; return; }
  if (msg) { msg.style.color = 'var(--mute)'; msg.textContent = 'Vérification…'; }
  const r = await api('login', { method: 'POST', body: JSON.stringify({ password: mdp }) });
  if (r.statut === 200) {
    ETAT.session = await (await fetch('/api/admin/session')).json();
    peindreMenu(); rendre(); dire('Bienvenue.', 'ok');
    return;
  }
  if (msg) {
    msg.style.color = 'var(--rouge)';
    msg.textContent = (r.corps && r.corps.error) || 'Connexion impossible.';
  }
}
async function sortir() {
  await api('logout', { method: 'POST' });
  ETAT.session = { connecte: false };
  ETAT.leads = null; ETAT.ventes = null; ETAT.overview = null; ETAT.stats = {}; ETAT.config = null;
  location.hash = '#/';
  afficherPorte();
}

/* ---------- actions ---------- */
const ACTIONS = {
  'basculer-groupe': (el) => {
    const cle = el.dataset.cle;
    ETAT.menuOuvert[cle] = ETAT.menuOuvert[cle] === false;
    el.parentElement.classList.toggle('ouvert', ETAT.menuOuvert[cle] !== false);
    el.setAttribute('aria-expanded', String(ETAT.menuOuvert[cle] !== false));
  },
  /* les onglets 7 / 14 / 30 jours de la carte « Statistiques » */
  'periode-stats': async (el) => {
    const n = Number(el.dataset.jours) || 14;
    ETAT.periodeStats = n;
    el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('actif', b === el));
    await chargerStats(n);
    rendre(true);
  },
  rafraichir: async () => {
    ETAT.leads = null; ETAT.ventes = null; ETAT.overview = null; ETAT.stats = {}; ETAT.config = null;
    ETAT.messages = null; ETAT.reglages = null; ETAT.journal = null;
    await rendre(true);
    dire('Chiffres à jour.', 'ok');
  },
  'rafraichir-journal': async () => {
    ETAT.journal = null;
    await donnees('journal', true);
    rendre(true);
    dire('Journal à jour.', 'ok');
  },
  sortir: () => dialogue('Se déconnecter ?', 'La session sera effacée de ce navigateur.', [
    { texte: 'Annuler' }, { texte: 'Se déconnecter', genre: 'rouge', action: sortir }
  ]),
  entrer: () => entrer(),
  'enregistrer-objectif': async () => {
    const champ = document.getElementById('objectif-champ') || document.getElementById('p-objectif');
    const valeur = Number(champ && champ.value) || 0;
    const produits = {};
    Object.keys(ETAT.config.produits).forEach((id) => { produits[id] = ETAT.config.produits[id]; });
    const r = await api('catalogue', { method: 'PUT', body: JSON.stringify({ produits, objectif: valeur }) });
    if (r.statut === 200) {
      ETAT.config = r.corps.config;
      rendre(true);
      dire('Objectif enregistré : ' + nombre(valeur) + ' FCFA.', 'ok');
    } else dire((r.corps && r.corps.error) || 'Enregistrement impossible.', 'ko');
  },
  'publier-prix': async () => {
    const produits = {};
    $$('[data-prod]').forEach((carte) => {
      const id = carte.dataset.prod;
      const prix = Number(carte.querySelector('[data-role="prix"]').value) || 0;
      const pp = carte.querySelector('[data-role="prixPromo"]').value.trim();
      produits[id] = {
        titre: (ETAT.config.produits[id] || {}).titre,
        pages: (ETAT.config.produits[id] || {}).pages,
        actif: true,
        prix,
        prixPromo: pp === '' ? null : Number(pp),
        promo: carte.querySelector('[data-role="promo"]').checked
      };
    });
    const bouton = document.getElementById('publier-prix');
    if (bouton) bouton.disabled = true;
    const r = await api('catalogue', { method: 'PUT', body: JSON.stringify({ produits, objectif: ETAT.config.objectif }) });
    if (bouton) bouton.disabled = false;
    if (r.statut === 200) {
      ETAT.config = r.corps.config;
      viderCacheStats();
      rendre(true);
      const v = r.corps.vitrine.produits;
      dire('Publié. Le site affiche : ' + Object.keys(v).map((id) => v[id].prix + (v[id].promo ? ' (promo)' : '')).join(' · ') + ' FCFA.', 'ok');
    } else {
      dire((r.corps && r.corps.error) || 'Publication impossible.', 'ko');
    }
  },
  facture: (el) => {
    const id = el.dataset.id;
    const v = toutesLesVentes().find((x) => String(x.paiementId || x.id) === String(id)) || {};
    const hote = document.getElementById('dialogues');
    hote.innerHTML = '<div class="dialogue-voile">' + facture(v) + '</div>';
    const voile = hote.querySelector('.dialogue-voile');
    voile.addEventListener('click', (e) => { if (e.target === voile || e.target.hasAttribute('data-fermer')) hote.innerHTML = ''; });
    const fermer = (e) => { if (e.key === 'Escape') { hote.innerHTML = ''; document.removeEventListener('keydown', fermer); } };
    document.addEventListener('keydown', fermer);
    const b = voile.querySelector('[data-fermer]');
    if (b) b.focus();
  },
  'exporter-paniers': () => { window.location.href = '/api/admin/export?type=paniers'; },
  'exporter-ventes': () => { window.location.href = '/api/admin/export?type=ventes'; },
  'verifier-formulaire': () => {
    const email = document.getElementById('f-email');
    const champ = email.closest('.champ');
    const ok = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email.value);
    champ.classList.toggle('erreur', !ok);
    dire(ok ? 'Le formulaire est valide.' : 'Cette adresse ne semble pas valide.', ok ? 'ok' : 'ko');
  },
  demonstration: () => dire('Ce bouton ne fait rien de destructeur : c’est une démonstration.', 'ok'),
  'dire-demo': () => dire('Voici une notification — elle disparaît toute seule.', 'ok'),
  carrousel: (el) => {
    const piste = document.getElementById('piste-carrousel');
    if (!piste) return;
    const n = piste.children.length;
    ETAT.carrousel = ((ETAT.carrousel || 0) + Number(el.dataset.sens) + n) % n;
    piste.style.transform = 'translateX(-' + (ETAT.carrousel * 100) + '%)';
  },
  'dialogue-demo': () => dialogue('Confirmer l’action', 'Ce dialogue montre la confirmation : deux choix, un fond sombre, un clic à l’extérieur pour fermer.', [
    { texte: 'Annuler' }, { texte: 'Confirmer', genre: 'or', action: () => dire('Confirmé.', 'ok') }
  ]),
  'ouvrir-menu': (el) => {
    const cible = document.getElementById(el.dataset.cible);
    if (cible) cible.hidden = !cible.hidden;
  },
  'ouvrir-popover': (el) => {
    const hote = el.closest('.popover-hote');
    if (hote) hote.classList.toggle('ouvert');
  },
  'vider-stats': async () => {
    viderCacheStats();
    ETAT.leads = null; ETAT.ventes = null; ETAT.overview = null;
    await rendre(true);
    dire('Caches vidés, données rechargées.', 'ok');
  },
  'ouvrir-message': async (el) => {
    ETAT.messageOuvert = el.dataset.id;
    const m = (ETAT.messages || []).find((x) => String(x.id) === String(el.dataset.id));
    if (m && !m.lu) {
      await api('messages', { method: 'POST', body: JSON.stringify({ action: 'lire', id: m.id, lu: true }) });
      m.lu = true;
    }
    await rendre(true);
    /* sur téléphone, la conversation s'ouvre au-dessus de la liste : on l'amène
       sous les yeux, sinon on croit que le clic n'a rien fait. */
    const panneau = document.querySelector('.message-panneau');
    if (panneau && window.innerWidth <= 900) panneau.scrollIntoView({ block: 'start' });
    const zone = document.getElementById('reponse-texte');
    if (zone) zone.focus({ preventScroll: true });
  },
  'marquer-message': async (el) => {
    const lu = el.dataset.lu === '1';
    const r = await api('messages', { method: 'POST', body: JSON.stringify({ action: 'lire', id: el.dataset.id, lu }) });
    if (r.statut === 200) {
      await donnees('messages', true);
      rendre(true);
      dire(lu ? 'Marqué comme lu.' : 'Marqué comme non lu.', 'ok');
    } else dire((r.corps && r.corps.error) || 'Impossible de mettre à jour ce message.', 'ko');
  },
  'supprimer-message': (el) => dialogue('Supprimer ce message ?', 'Il disparaîtra de la boîte de réception. Cette action ne se défait pas.', [
    { texte: 'Annuler' },
    { texte: 'Supprimer', genre: 'rouge', action: async () => {
      const r = await api('messages', { method: 'POST', body: JSON.stringify({ action: 'supprimer', id: el.dataset.id }) });
      if (r.statut === 200) {
        ETAT.messageOuvert = null;
        await donnees('messages', true);
        rendre(true);
        dire('Message supprimé.', 'ok');
      } else dire((r.corps && r.corps.error) || 'Suppression impossible.', 'ko');
    } }
  ]),
  'repondre-message': async (el) => {
    const zone = document.getElementById('reponse-texte');
    const texte = zone ? zone.value.trim() : '';
    if (texte.length < 2) { dire('Écrivez votre réponse avant de l’envoyer.', 'ko'); if (zone) zone.focus(); return; }
    const r = await api('messages', { method: 'POST', body: JSON.stringify({ action: 'repondre', id: el.dataset.id, texte }) });
    if (r.statut !== 200) { dire((r.corps && r.corps.error) || 'La réponse n’est pas partie.', 'ko'); return; }
    await donnees('messages', true);
    rendre(true);
    if (r.corps.envoye) dire('Réponse envoyée par e-mail.', 'ok');
    else {
      dire('Réponse enregistrée. Votre messagerie s’ouvre avec le texte prêt.', 'ok');
      if (r.corps.lienMail) window.open(r.corps.lienMail, '_blank');
    }
  },
  'ajouter-contact': async () => {
    const v = (id) => { const el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; };
    const prenom = v('c-prenom') || 'Contact';
    const email = v('c-email');
    if (email && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) { dire('Cette adresse e-mail ne semble pas valide.', 'ko'); return; }
    if (!prenom) { dire('Indiquez au moins un prénom.', 'ko'); return; }
    const r = await api('contacts', { method: 'POST', body: JSON.stringify({
      prenom, nom: v('c-nom'), email, telephone: v('c-tel'), pays: v('c-pays') || 'CM',
      produit: v('c-produit') || 'capital', note: v('c-note'),
    }) });
    if (r.statut === 200) {
      ETAT.leads = null; ETAT.overview = null;
      dire('Contact ajouté à la liste des clients.', 'ok');
      ['c-prenom', 'c-nom', 'c-email', 'c-tel', 'c-pays', 'c-note'].forEach((id) => { const el = document.getElementById(id); if (el) el.value = ''; });
      await donnees('leads', true);
    } else dire((r.corps && r.corps.error) || 'Ajout impossible.', 'ko');
  },
  'tester-mail': async (el) => {
    const zone = document.getElementById('resultat-mail');
    if (zone) zone.textContent = 'Envoi en cours…';
    if (el) el.disabled = true;
    const r = await api('mail', { method: 'POST', body: JSON.stringify({}) });
    if (el) el.disabled = false;
    const c = r.corps || {};
    if (c.envoye) {
      ETAT.reglagesEmail = 'configuré';
      if (zone) zone.innerHTML = 'Test envoyé à <b>' + echappe(c.destinataire || '') + '</b> — regardez cette boîte (et les indésirables).';
      dire('E-mail de test envoyé : la chaîne complète fonctionne.', 'ok');
    } else {
      const explication = c.explication || 'L’envoi n’est pas passé.';
      if (zone) zone.innerHTML = '<b style="color:var(--rouge)">Test refusé.</b> ' + echappe(explication);
      dire(explication, 'ko');
    }
    await donnees('reglages', true);
  },
  'enregistrer-reglages': async () => {
    const v = (id) => { const el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; };
    const accuse = document.getElementById('r-accuse');
    const r = await api('reglages', { method: 'POST', body: JSON.stringify({
      nom: v('r-nom'), emailReponse: v('r-email'), signature: v('r-signature'), accuserReception: !!(accuse && accuse.checked),
    }) });
    if (r.statut === 200) {
      ETAT.reglages = r.corps.reglages;
      rendre(true);
      dire('Réglages enregistrés.', 'ok');
    } else dire((r.corps && r.corps.error) || 'Enregistrement impossible.', 'ko');
  },
  'lignes-par-page': (el) => {
    Object.keys(TABLEAUX).forEach((id) => { if (TABLEAUX[id]) TABLEAUX[id].parPage = Number(el.value) || 8; });
    rendre(true);
  }
};

/* ---------- délégation ---------- */
document.addEventListener('click', (e) => {
  const action = e.target.closest('[data-faire]');
  if (action && ACTIONS[action.dataset.faire]) {
    e.preventDefault();
    ACTIONS[action.dataset.faire](action);
    return;
  }
  const tri = e.target.closest('[data-tri]');
  if (tri) {
    const t = TABLEAUX[tri.dataset.tri];
    if (t) { if (t.tri === tri.dataset.cle) t.sens = -t.sens; else { t.tri = tri.dataset.cle; t.sens = -1; } t.page = 1; majTableau(tri.dataset.tri); }
    return;
  }
  const page = e.target.closest('[data-page]');
  if (page && !page.disabled) {
    const t = TABLEAUX[page.dataset.page];
    if (t) { t.page = Math.max(1, Number(page.dataset.valeur)); majTableau(page.dataset.page); }
    return;
  }
  const ongletDemo = e.target.closest('[data-onglet-demo]');
  if (ongletDemo) {
    $$('[data-onglet-demo]').forEach((b) => b.setAttribute('aria-selected', String(b === ongletDemo)));
    $$('[data-panneau]').forEach((p) => { p.hidden = p.dataset.panneau !== ongletDemo.dataset.ongletDemo; });
    return;
  }
  const lien = e.target.closest('a[href^="#/"]');
  if (lien) { fermerTiroirs(); return; }
  if (!e.target.closest('.tiroir') && !e.target.closest('#cloche') && !e.target.closest('#bouton-profil')) fermerTiroirs();
  if (!e.target.closest('.popover-hote') && !e.target.closest('[data-faire="ouvrir-popover"]')) $$('.popover-hote').forEach((p) => p.classList.remove('ouvert'));
  if (!e.target.closest('[data-faire="ouvrir-menu"]') && !e.target.closest('#menu-demo')) { const m = document.getElementById('menu-demo'); if (m) m.hidden = true; }
});
document.addEventListener('input', (e) => {
  const champ = e.target.closest('[data-tbl]');
  if (champ) {
    const t = TABLEAUX[champ.dataset.tbl];
    if (t) { t.q = champ.value; t.page = 1; majTableau(champ.dataset.tbl); const c = document.querySelector('[data-tbl="' + champ.dataset.tbl + '"]'); if (c) { c.focus(); c.setSelectionRange(c.value.length, c.value.length); } }
  }
  if (e.target.id === 'recherche-globale') chercherGlobale(e.target.value);
});
document.addEventListener('change', (e) => {
  const filtre = e.target.closest('[data-tbl-filtre]');
  if (filtre) {
    const t = TABLEAUX[filtre.dataset.tblFiltre];
    if (t) { t.filtre = filtre.value; t.page = 1; majTableau(filtre.dataset.tblFiltre); }
  }
  if (e.target.hasAttribute('data-theme-bascule')) appliquerTheme(e.target.checked ? 'dark' : 'light');
  if (e.target.hasAttribute('data-anim-bascule')) appliquerAnimations(e.target.checked);
});
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    const c = document.getElementById('recherche-globale');
    if (c) c.focus();
  }
  if (e.key === 'Escape') { fermerTiroirs(); }
});

/* ---------- recherche globale ---------- */
function chercherGlobale(q) {
  const hote = document.getElementById('resultats-recherche');
  if (!hote) return;
  const terme = sansAccent(q || '').trim();
  if (!terme) { hote.hidden = true; return; }
  const trouves = [];
  MENU.forEach((g) => g.liens.forEach((l) => {
    if (sansAccent(l.nom).indexOf(terme) !== -1 || sansAccent(g.titre).indexOf(terme) !== -1) trouves.push({ route: l.route, nom: l.nom, groupe: g.titre });
  }));
  (ETAT.leads || []).forEach((p) => {
    if (sansAccent((p.prenom || '') + ' ' + (p.nom || '') + ' ' + (p.email || '')).indexOf(terme) !== -1) {
      trouves.push({ route: 'clients', nom: (p.prenom || '') + ' ' + (p.nom || '') + ' — ' + (p.email || ''), groupe: 'Client' });
    }
  });
  hote.innerHTML = trouves.length
    ? trouves.slice(0, 8).map((t) => '<div class="item" data-route-resultat="' + t.route + '"><span class="point"></span><div><b>' + echappe(t.nom) + '</b><p>' + echappe(t.groupe) + '</p></div></div>').join('')
    : '<div class="item"><div><b>Aucun résultat</b><p>Essayez « prix », « clients », « trafic »…</p></div></div>';
  hote.hidden = false;
  $$('[data-route-resultat]').forEach((el) => el.addEventListener('click', () => {
    location.hash = '#/' + el.dataset.routeResultat;
    hote.hidden = true;
    const c = document.getElementById('recherche-globale');
    if (c) c.value = '';
  }));
}

/* ---------- tiroirs ---------- */
function fermerTiroirs() {
  ['tiroir-notifs', 'tiroir-profil', 'resultats-recherche'].forEach((id) => { const t = document.getElementById(id); if (t) t.hidden = true; });
  const cloche = $('#cloche'); if (cloche) cloche.classList.remove('actif');
  const prof = $('#bouton-profil'); if (prof) prof.classList.remove('actif');
  const rech = $('#resultats-recherche'); if (rech) rech.hidden = true;
}
async function peindreNotifs() {
  const hote = $('#tiroir-notifs');
  if (!hote) return;
  if (hote.hidden === false) { hote.hidden = true; return; }
  hote.innerHTML = '<h4>Activité récente</h4><div id="notifs-corps">' + '<div class="item"><div class="squelette" style="width:100%"></div></div>' + '</div>' +
    '<div class="pied" data-route-aller="journal">Voir le journal</div>';
  hote.hidden = false;
  $('#cloche').classList.add('actif');
  await donnees('journal', true);
  const ev = (ETAT.journal || []).slice(0, 5);
  const corps = document.getElementById('notifs-corps');
  if (corps) {
    corps.innerHTML = ev.length ? ev.map((e) => '<div class="item"><span class="point"></span><div><b>' + echappe(e.texte) + '</b><p>' + dateHeure(e.date) + '</p></div></div>').join('')
      : '<div class="item"><div><b>Rien pour le moment</b><p>Les paniers et ventes s’afficheront ici.</p></div></div>';
  }
  const pied = hote.querySelector('[data-route-aller]');
  if (pied) pied.addEventListener('click', () => { location.hash = '#/' + pied.dataset.routeAller; fermerTiroirs(); });
}
function peindreProfil() {
  const hote = $('#tiroir-profil');
  if (!hote) return;
  if (hote.hidden === false) { hote.hidden = true; return; }
  hote.innerHTML = '<h4>Propriétaire — Kheops Set</h4>' +
    '<div class="item" data-route-aller="profil"><div><b>Mon profil</b><p>Session, coordonnées, sécurité</p></div></div>' +
    '<div class="item" data-route-aller="reglages"><div><b>Réglages</b><p>Réponses, objectif, apparence</p></div></div>' +
    '<div class="item" data-route-aller="integrations"><div><b>Intégrations</b><p>Redis, Chariow, GA4</p></div></div>' +
    '<div class="pied" data-faire="sortir">Se déconnecter</div>';
  hote.hidden = false;
  $('#bouton-profil').classList.add('actif');
  $$('[data-route-aller]', hote).forEach((el) => el.addEventListener('click', () => {
    location.hash = '#/' + el.dataset.routeAller;
    fermerTiroirs();
  }));
}

/* ---------- démarrage ---------- */
async function demarrer() {
  let theme = 'light';
  try { theme = localStorage.getItem('kh_theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } catch (e) {}
  appliquerTheme(theme);
  let anim = 'oui';
  try { anim = localStorage.getItem('kh_anim') || 'oui'; } catch (e) {}
  appliquerAnimations(anim !== 'non');

  /* le routeur écoute dès le départ — sinon, après une connexion, plus aucun
     lien du menu ne répondrait (le défaut trouvé par check-dashboard) */
  window.addEventListener('hashchange', () => { fermerTiroirs(); rendre(); });

  /* les icônes de la coquille */
  $('#burger').innerHTML = ico('burger', 18);
  $('#cloche').innerHTML = ico('cloche', 18);
  $('#bascule-theme').addEventListener('click', () => appliquerTheme(ETAT.theme === 'dark' ? 'light' : 'dark'));
  $('#cloche').addEventListener('click', peindreNotifs);
  $('#bouton-profil').addEventListener('click', peindreProfil);
  $('#burger').addEventListener('click', () => {
    const s = $('#sidebar');
    const ouvert = s.classList.toggle('ouvert');
    $('#burger').setAttribute('aria-expanded', String(ouvert));
    $('#voile').hidden = !ouvert;
    $('#voile').classList.toggle('vu', ouvert);
  });
  $('#voile').addEventListener('click', () => {
    $('#sidebar').classList.remove('ouvert');
    $('#voile').classList.add('vu');
    $('#voile').hidden = true;
    $('#burger').setAttribute('aria-expanded', 'false');
  });

  /* le panneau de recherche */
  const rech = document.createElement('div');
  rech.id = 'resultats-recherche';
  rech.className = 'tiroir';
  rech.hidden = true;
  rech.style.left = '0';
  rech.style.right = 'auto';
  rech.style.width = '380px';
  $('.recherche').appendChild(rech);

  try {
    ETAT.session = await (await fetch('/api/admin/session')).json();
  } catch (e) {
    ETAT.session = { connecte: false, configure: false, stockage: 'memoire' };
  }
  if (!ETAT.session.connecte) { afficherPorte(); return; }
  await chargerCatalogue();
  peindreMenu();
  await rendre();
}
demarrer();
