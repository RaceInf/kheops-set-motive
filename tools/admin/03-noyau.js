/* ==========================================================================
   v94 · noyau : état, appels, formatage, icônes, thème, routeur, graphiques
   ========================================================================== */
'use strict';

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
const echappe = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- icônes (aucune police, aucun emoji) ---------- */
const TRACE = {
  grille: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  billet: '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h13A2.5 2.5 0 0 1 21 8.5v7A2.5 2.5 0 0 1 18.5 18h-13A2.5 2.5 0 0 1 3 15.5z"/><circle cx="12" cy="12" r="2.5"/>',
  courbe: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 15 3.5-4 3 2.5L20 7"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l4 3.5V6.5L6 10H4a1 1 0 0 0-1 1Z"/><path d="M14 7.5a5 5 0 0 1 0 9"/><path d="M17 5a8.5 8.5 0 0 1 0 14"/>',
  personnes: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-2.9 2.8-4.5 5.5-4.5S14 16.1 14.6 19"/><path d="M16 5.2a3 3 0 0 1 0 5.6"/><path d="M17.5 14.8c2 .6 3.2 2.2 3.6 4.2"/>',
  livre: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5z"/>',
  etiquettes: '<path d="M3 7a2 2 0 0 1 2-2h6l8 8-7 7-9-9z"/><circle cx="7.5" cy="9.5" r="1.4"/>',
  panier: '<circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/><path d="M3 4h2.2l2.3 10.5h10L20 7H6"/>',
  echange: '<path d="M4 8h13l-3-3"/><path d="M20 16H7l3 3"/>',
  facture: '<path d="M6 3h9l4 4v14l-3-2-2 2-2-2-2 2-2-2-2 2z"/><path d="M9 8h5"/><path d="M9 12h7"/>',
  calendrier: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17"/><path d="M8 3.5v3M16 3.5v3"/>',
  camembert: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12h8.5"/>',
  barres: '<rect x="4" y="12" width="4" height="8" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="16" y="3.5" width="4" height="16.5" rx="1"/>',
  radar: '<path d="m12 3.5 7.5 5.5-2.9 8.8H7.4L4.5 9z"/><path d="M12 8v4l3 2"/>',
  cible: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  tableau: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M9 9.5v10"/>',
  liste: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1.1"/><circle cx="4" cy="12" r="1.1"/><circle cx="4" cy="18" r="1.1"/>',
  formulaire: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  mise: '<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 9h17M10 9v11"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.7-3.4 3.6-5.4 7-5.4s6.3 2 7 5.4"/>',
  reglage: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.5 1.5M16.5 16.5 18 18M18 6l-1.5 1.5M7.5 16.5 6 18"/>',
  journal: '<path d="M6 3.5h12v17H6z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  cle: '<circle cx="8.5" cy="15.5" r="3.5"/><path d="m11 13 8-8 2 2-2 2 2 2-2.5 2.5-2-2-1.5 1.5"/>',
  question: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.4a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1 1-1.1 1.8v.4"/><circle cx="12" cy="17" r=".9"/>',
  vide: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 15h4l1.5 2.5h6L16.5 15h4"/>',
  alerte: '<path d="M12 4 3 20h18z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.4" r=".9"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 17 4.5-4.5 3 2.5 3-3L20 17"/>',
  lien: '<path d="M10 13a4 4 0 0 0 5.7 0l2.3-2.3a4 4 0 0 0-5.7-5.7L11 6.3"/><path d="M14 11a4 4 0 0 0-5.7 0L6 13.3a4 4 0 0 0 5.7 5.7L13 17.7"/>',
  cloche: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2.5h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  page: '<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4"/>',
  groupe: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M13.5 6.5h7M6.5 13.5v7"/>',
  sortie: '<path d="M14 4.5H6.5A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5H14"/><path d="m16 8 4 4-4 4"/><path d="M20 12H9"/>',
  lune: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
  burger: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  fleche: '<path d="m9 6 6 6-6 6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.6 6.4 8.4 6.2 8.4-6.2"/>',
  envoyer: '<path d="M21 3 10.5 13.5"/><path d="M21 3l-6.5 18-3.6-7.4L3.4 10z"/>',
    poubelle: '<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>',
  telecharger: '<path d="M12 4v10"/><path d="m8 11 4 4 4-4"/><path d="M4.5 20h15"/>',
  oeil: '<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  croix: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v6"/><circle cx="12" cy="8" r=".9"/>',
  crayon: '<path d="M4 20h4l11-11-4-4L4 16z"/><path d="m14.5 5.5 4 4"/>'
};
function ico(nom, taille, classe) {
  const t = TRACE[nom] || TRACE.page;
  const s = taille || 18;
  return '<svg class="' + (classe || '') + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + t + '</svg>';
}

/* ---------- formatage ---------- */
const nf = new Intl.NumberFormat('fr-FR');
const nombre = (n) => nf.format(Number(n) || 0);
const fcfa = (n) => (Number(n) ? nombre(n) + ' FCFA' : 'Gratuit');
const pct = (n) => (Math.round((Number(n) || 0) * 10) / 10).toString().replace('.', ',') + ' %';
const dateHeure = (iso) => { try { return new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }); } catch (e) { return iso || '—'; } };
const dateCourt = (iso) => { try { return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }); } catch (e) { return '—'; } };
const dateLongue = (iso) => { try { return new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return '—'; } };
const jour = (iso) => new Date(iso).toISOString().slice(0, 10);
const moisCourt = (n) => ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'][n];
const initiales = (a, b) => ((a || ' ')[0] + (b || ' ')[0] || 'K').trim().toUpperCase();
const sansAccent = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* ---------- état ---------- */
const ETAT = {
  session: null,
  config: null,
  vitrine: null,
  overview: null,
  stats: { 14: null, 30: null, 90: null, 7: null },
  leads: null,
  ventes: null,
  journal: null,
  messages: null,
  messageOuvert: null,
  reglages: null,
  chargement: {},
  theme: 'light',
  menuOuvert: { dashboard: true, boutique: true },
  tableau: { page: 1, tri: 'date', sens: -1, q: '', filtre: 'tous', parPage: 8 },
  periodeTrafic: 14,
  objectif: 200000
};

/* ---------- appels ---------- */
async function api(chemin, options) {
  const reponse = await fetch('/api/admin/' + chemin, Object.assign({ headers: { 'Content-Type': 'application/json' } }, options || {}));
  let corps = {};
  try { corps = await reponse.json(); } catch (e) { corps = {}; }
  return { statut: reponse.status, corps };
}
async function donnees(quoi, force) {
  /* la boîte de réception change sans nous : on la relit à chaque visite
     plutôt que de servir une liste vide gardée en cache. */
  if (quoi === 'messages' || quoi === 'journal') force = true;
  if (!force && ETAT[quoi] && !ETAT.chargement[quoi]) return ETAT[quoi];
  ETAT.chargement[quoi] = true;
  try {
    if (quoi === 'leads') {
      const r = await api('leads?limit=1000');
      ETAT.leads = (r.corps && r.corps.paniers) || [];
      ETAT.journal = null;
    } else if (quoi === 'ventes') {
      const r = await api('orders?limit=500');
      ETAT.ventes = r.corps || { locales: [], chariow: { ok: false } };
    } else if (quoi === 'overview') {
      const r = await api('overview');
      ETAT.overview = r.corps || null;
    } else if (quoi === 'journal') {
      const r = await api('journal?limit=200');
      ETAT.journal = (r.corps && r.corps.evenements) || [];
    }
    else if (quoi === 'messages') {
      const r = await api('messages');
      ETAT.messages = (r.corps && r.corps.messages) || [];
      ETAT.messagesEmail = (r.corps && r.corps.email) || 'absent';
      ETAT.messagesExpediteur = (r.corps && r.corps.expediteur) || '';
      ETAT.messagesFournisseur = (r.corps && r.corps.fournisseur) || '';
      ETAT.messagesPeutEcrire = !!(r.corps && r.corps.peutEcrireAuxVisiteurs);
      ETAT.messagesDomaineVerifie = ETAT.messagesPeutEcrire;
      if (ETAT.session) ETAT.session.nonLus = (r.corps && r.corps.nonLus) || 0;
    } else if (quoi === 'reglages') {
      const r = await api('reglages');
      ETAT.reglages = (r.corps && r.corps.reglages) || null;
      ETAT.reglagesEmail = (r.corps && r.corps.email) || 'absent';
      ETAT.reglagesDestinataire = (r.corps && r.corps.destinataire) || '';
      ETAT.reglagesExpediteur = (r.corps && r.corps.expediteur) || '';
      ETAT.reglagesFournisseur = (r.corps && r.corps.fournisseur) || '';
      ETAT.reglagesPeutEcrire = !!(r.corps && r.corps.peutEcrireAuxVisiteurs);
      ETAT.reglagesDomaineVerifie = ETAT.reglagesPeutEcrire;
      ETAT.reglagesTableau = (r.corps && r.corps.tableau) || '';
    }
  } catch (e) { /* l'écran dira ce qui manque */ }
  ETAT.chargement[quoi] = false;
  return ETAT[quoi];
}
async function chargerCatalogue(force) {
  if (ETAT.config && !force) return ETAT.config;
  const r = await api('catalogue');
  if (r.statut === 200) { ETAT.config = r.corps.config; ETAT.vitrine = r.corps.config; }
  return ETAT.config;
}
const nonLus = () => (ETAT.messages || []).filter((m) => !m.lu).length;
async function chargerStats(jours) {
  const n = Number(jours) || 14;
  if (ETAT.stats[n]) return ETAT.stats[n];
  const r = await api('stats?days=' + n);
  ETAT.stats[n] = r.corps || { serie: [], pages: {}, sources: {}, appareils: {} };
  return ETAT.stats[n];
}
const viderCacheStats = () => { ETAT.stats = {}; };

/* ---------- notifications à l'écran ---------- */
function dire(texte, genre) {
  const hote = $('#toasts');
  const item = document.createElement('div');
  item.className = 'item ' + (genre || '');
  item.textContent = texte;
  hote.appendChild(item);
  setTimeout(() => { item.style.opacity = '0'; item.style.transform = 'translateY(6px)'; }, 3600);
  setTimeout(() => item.remove(), 4100);
}

/* ---------- dialogues ---------- */
function dialogue(titre, texte, actions) {
  const hote = $('#dialogues');
  const voile = document.createElement('div');
  voile.className = 'dialogue-voile';
  voile.innerHTML = '<div class="dialogue" role="dialog" aria-modal="true"><h3>' + echappe(titre) + '</h3><p>' + texte + '</p><div class="pied"></div></div>';
  const pied = voile.querySelector('.pied');
  (actions || [{ texte: 'Fermer' }]).forEach((a) => {
    const b = document.createElement('button');
    b.className = 'btn ' + (a.genre || '');
    b.textContent = a.texte;
    b.addEventListener('click', () => { voile.remove(); if (a.action) a.action(); });
    pied.appendChild(b);
  });
  voile.addEventListener('click', (e) => { if (e.target === voile) voile.remove(); });
  const surTouche = (e) => {
    if (e.key === 'Escape') { voile.remove(); document.removeEventListener('keydown', surTouche); }
  };
  document.addEventListener('keydown', surTouche);
  hote.appendChild(voile);
  const premier = voile.querySelector('.btn');
  if (premier) premier.focus();
  return voile;
}

/* ---------- thème ---------- */
function appliquerTheme(theme) {
  ETAT.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('kh_theme', theme); } catch (e) {}
  const b = $('#bascule-theme');
  if (b) { b.innerHTML = ico(theme === 'dark' ? 'soleil' : 'lune', 18); b.title = theme === 'dark' ? 'Passer en clair' : 'Passer en sombre'; }
}

/* ---------- dire les choses proprement (v97) ---------- */
/* Les données viennent de la boutique : statuts en anglais, téléphones d'un
   seul tenant, montants à zéro pour un panier abandonné. Ici on les rend
   lisibles — jamais de valeur brute posée telle quelle dans une cellule. */
function telephoneDit(t) {
  const brut = String(t == null ? '' : t).trim();
  if (!brut) return '';
  const d = brut.replace(/[^0-9+]/g, '');
  if (d.indexOf('+') === 0) return d;
  if (d.length === 12 && d.slice(0, 3) === '237')                      /* Cameroun : +237 654 17 27 03 */
    return '+237 ' + d.slice(3, 6) + ' ' + d.slice(6, 8) + ' ' + d.slice(8, 10) + ' ' + d.slice(10);
  if (d.length === 9 && d.charAt(0) === '6')
    return '+237 ' + d.slice(0, 3) + ' ' + d.slice(3, 5) + ' ' + d.slice(5, 7) + ' ' + d.slice(7);
  if (d.length === 9)                                                    /* Sénégal, Côte d'Ivoire… : 77 123 45 67 */
    return d.slice(0, 2) + ' ' + d.slice(2, 5) + ' ' + d.slice(5, 7) + ' ' + d.slice(7);
  if (d.length === 10 && d.charAt(0) === '0')                            /* ivoirien, sénégalais… : 07 12 34 56 78 */
    return d.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
  if (d.length > 10) {                                                   /* indicatif sur trois chiffres, puis des paires */
    return '+' + d.slice(0, 3) + ' ' + d.slice(3).replace(/(\d{2})(?=\d)/g, '$1 ').trim();
  }
  return d.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
}
function deviseDit(devise) {
  const d = String(devise || 'XAF').toUpperCase();
  return d === 'XAF' ? 'FCFA' : d;
}
/* un montant, ou un tiret quand il n'y a rien à montrer (panier abandonné) */
function montantDit(montant, devise, rien) {
  const m = Number(montant) || 0;
  if (!m) return '<span class="mini">' + echappe(rien || '—') + '</span>';
  return nombre(m) + ' ' + echappe(deviseDit(devise));
}
/* un montant de carte : compact et jamais arrondi vers le haut
   (1 234 567 → « 1,2 M », pas « 1,3 M »), la valeur exacte reste au survol */
/* un montant court pour un bandeau : 20 000, 1,2 M, 70 000 — sans devise */
function nombreCourt(m) {
  const n = Number(m) || 0;
  if (n >= 1e9) return (Math.floor(n / 1e8) / 10).toFixed(1).replace('.', ',') + ' Md';
  if (n >= 1e6) return (Math.floor(n / 1e5) / 10).toFixed(1).replace('.', ',') + ' M';
  return nombre(n);
}
function montantCourt(montant, devise) {
  const m = Number(montant) || 0;
  const d = echappe(deviseDit(devise));
  const petit = '<small style="font-size:13px;color:var(--mute);letter-spacing:0">';
  const exact = nombre(m) + ' ' + d;
  const enveloppe = (t) => '<span title="' + exact + '" style="cursor:help">' + t + '</span>';
  if (m >= 1e9) return enveloppe((Math.floor(m / 1e8) / 10).toFixed(1).replace('.', ',') + ' Md') + ' ' + petit + d + '</small>';
  if (m >= 1e6) return enveloppe((Math.floor(m / 1e5) / 10).toFixed(1).replace('.', ',') + ' M') + ' ' + petit + d + '</small>';
  return nombre(m) + ' ' + petit + d + '</small>';
}
/* le statut d'une vente, tel que Chariow l'écrit, tel que vous le lisez */
function etatDeVente(statut, paye) {
  const s = String(statut || '').toLowerCase();
  if (s === 'paid' || s === 'completed' || s === 'complete' || s === 'success' || s === 'successful') return { texte: 'Payée', ton: 'vert' };
  if (s === 'abandoned' || s === 'abandonne' || s === 'abandonnée' || s === 'expired') return { texte: 'Abandonnée', ton: 'orange' };
  if (s === 'pending' || s === 'processing' || s === 'awaiting_payment') return { texte: 'En attente', ton: 'orange' };
  if (s === 'refunded' || s === 'refund') return { texte: 'Remboursée', ton: 'bleu' };
  if (s === 'failed' || s === 'declined' || s === 'cancelled' || s === 'canceled') return { texte: 'Échouée', ton: 'rouge' };
  if (paye) return { texte: 'Payée', ton: 'vert' };
  return { texte: statut ? String(statut) : 'En attente', ton: '' };
}
function pastilleStatut(statut, paye) {
  const e = etatDeVente(statut, paye);
  return '<span class="pastille ' + e.ton + '">' + echappe(e.texte) + '</span>';
}
/* trois paniers abandonnés du même visiteur, c'est un seul visiteur qui hésite :
   on garde la dernière tentative et on dit combien de fois. */
function regroupeVentes(liste) {
  const vus = {};
  const sortie = [];
  (liste || []).forEach((v) => {
    const cle = [v.nom || v.email, v.produit, v.statut, v.montant].join('|');
    if (vus[cle]) { vus[cle].fois++; if (String(v.date) > String(vus[cle].date)) vus[cle].date = v.date; return; }
    const copie = Object.assign({}, v, { fois: 1 });
    vus[cle] = copie;
    sortie.push(copie);
  });
  return sortie;
}
function foisDit(n) {
  return n > 1 ? ' · ' + n + ' fois' : '';
}

/* ---------- animations (v96) ---------- */
/* Une seule préférence, gardée dans ce navigateur. Les animations sont en CSS :
   elles rejouent d'elles-mêmes à chaque rendu. Ici, on ne fait que deux choses
   que le CSS ne sait pas faire — compter les grands chiffres, et mesurer la
   longueur réelle d'une courbe pour que le tracé parte bien du début. */
function animationsActives() {
  return document.documentElement.getAttribute('data-anim') !== 'non';
}
function appliquerAnimations(actif) {
  ETAT.anim = !!actif;
  document.documentElement.setAttribute('data-anim', actif ? 'oui' : 'non');
  try { localStorage.setItem('kh_anim', actif ? 'oui' : 'non'); } catch (e) {}
  $$('[data-anim-bascule]').forEach((c) => { c.checked = !!actif; });
  if (actif) anime($('#vue'));
}
function mesureCourbes(racine) {
  if (!racine) return;
  racine.querySelectorAll('.graphique .serie').forEach((trace) => {
    try {
      const long = Math.ceil(trace.getTotalLength());
      if (long > 0) trace.style.setProperty('--long', String(long));
    } catch (e) {}
  });
}
function animeNombres(racine) {
  if (!racine) return;
  const cibles = racine.querySelectorAll('.metrique .valeur, .carte .valeur, .ta-valeur, .ta-pourcent');
  cibles.forEach((el) => {
    if (el.dataset.compteFait === '1') return;
    const brut = (el.textContent || '').trim();
    const m = brut.match(/^([0-9][0-9\u00a0\u202f .,]*)\s*(%|FCFA)?$/);
    if (!m) return;
    const fin = Number(m[1].replace(/[^0-9]/g, ''));
    if (!isFinite(fin) || fin < 1 || fin > 99999999) return;
    el.dataset.compteFait = '1';
    const suite = m[2] ? ' ' + m[2] : '';
    const debut = performance.now();
    const duree = 520;
    el.textContent = nombre(0) + suite;
    const pas = (t) => {
      if (!el.isConnected) return;
      const k = Math.min(1, (t - debut) / duree);
      if (k >= 1) { el.textContent = nombre(fin) + suite; return; }
      el.textContent = nombre(Math.round(fin * (1 - Math.pow(1 - k, 3)))) + suite;
      requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  });
}
function anime(racine) {
  if (!animationsActives()) return;
  let reduit = false;
  try { reduit = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (reduit) return;
  mesureCourbes(racine);
  animeNombres(racine);
}

/* ==========================================================================
   v98 · les briques du démo TailAdmin
   Tuiles avec pastille de variation, barres « pilule », courbe d'aire à deux
   séries, jauge en demi-cercle, pays avec drapeau.
   ========================================================================== */

/* le nom français des pays qui nous écrivent ; le drapeau vient du code ISO,
   sans table à maintenir (indicateurs régionaux Unicode). */
const PAYS_NOMS = {
  CM: 'Cameroun', CI: "Côte d'Ivoire", SN: 'Sénégal', GA: 'Gabon', CG: 'Congo',
  CD: 'RD Congo', TD: 'Tchad', CF: 'Centrafrique', ML: 'Mali', BF: 'Burkina Faso',
  TG: 'Togo', BJ: 'Bénin', NE: 'Niger', GN: 'Guinée', MR: 'Mauritanie', MA: 'Maroc',
  DZ: 'Algérie', TN: 'Tunisie', NG: 'Nigéria', GH: 'Ghana', KE: 'Kenya', ZA: 'Afrique du Sud',
  FR: 'France', BE: 'Belgique', CH: 'Suisse', CA: 'Canada', US: 'États-Unis',
  GB: 'Royaume-Uni', DE: 'Allemagne', ES: 'Espagne', IT: 'Italie', PT: 'Portugal',
  NL: 'Pays-Bas', LU: 'Luxembourg', HT: 'Haïti', BR: 'Brésil', IN: 'Inde',
  AE: 'Émirats arabes unis', SA: 'Arabie saoudite', TR: 'Turquie', CN: 'Chine',
};
function drapeauPays(code) {
  const c = String(code || '').toUpperCase();
  if (!/^[A-Z]{2}$/.test(c)) return '🌍';
  return String.fromCodePoint.apply(null, c.split('').map((l) => 127397 + l.charCodeAt(0)));
}
function paysDit(code) {
  const c = String(code || '').toUpperCase();
  return { nom: PAYS_NOMS[c] || (c || 'Inconnu'), drapeau: drapeauPays(c), code: c };
}

/* une pastille de variation, comme « ↑ 11.01% » du démo */
function variationPilule(pourcent, sensInverse) {
  if (pourcent == null || !isFinite(pourcent)) return '<span class="ta-variation plat">nouveau</span>';
  const v = Math.round(pourcent * 10) / 10;
  const bon = sensInverse ? v < 0 : v > 0;
  const ton = v === 0 ? 'plat' : (bon ? 'haut' : 'bas');
  const fleche = v === 0
    ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
    : (v > 0
      ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5V2.5M6 2.5L2.6 5.9M6 2.5l3.4 3.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2.5v7M6 9.5l3.4-3.4M6 9.5L2.6 6.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  return '<span class="ta-variation ' + ton + '">' + fleche + (v > 0 ? '+' : '') +
    String(v).replace('.', ',') + '%</span>';
}

/* la tuile : icône, étiquette, chiffre, variation */
function tuileKpi(o) {
  return '<section class="ta ta-tuile">' +
    '<div class="ta-icone">' + ico(o.icone, 22) + '</div>' +
    '<div class="ta-ligne"><div style="min-width:0">' +
    '<div class="ta-libelle">' + echappe(o.libelle) + '</div>' +
    '<div class="ta-valeur">' + o.valeur + '</div>' +
    '</div>' + (o.variation || '') + '</div>' +
    (o.note ? '<div class="mini" style="margin-top:10px">' + o.note + '</div>' : '') +
    '</section>';
}

/* les barres « pilule » : étiquette de part au-dessus, mois en dessous */
function barresPilule(serie, options) {
  const o = Object.assign({ hauteur: 210 }, options || {});
  const v = serie || [];
  const max = Math.max(1, Math.max.apply(null, v.map((p) => p.v)));
  const total = v.reduce((a, p) => a + p.v, 0) || 1;
  let lignes = '';
  for (let i = 1; i <= 4; i++) {
    lignes += '<div class="ta-grille-ligne" style="bottom:' + ((o.hauteur - 8) / 4 * i) + 'px"></div>';
  }
  const colonnes = v.map((p, i) => {
    const part = total ? (p.v / total) * 100 : 0;
    const h = p.v ? Math.max(6, (p.v / max) * (o.hauteur - 34)) : 0;
    return '<div class="ta-colonne' + (p.v ? '' : ' zero') + '" style="--d:' + (i * 55) + 'ms" ' +
      'title="' + echappe(p.libelle) + ' : ' + nombre(p.v) + ' (' + pct(part) + ')">' +
      '<span class="ta-pct">' + (p.v ? pct(part) : '') + '</span>' +
      '<div class="ta-barre" style="height:' + h.toFixed(0) + 'px"></div></div>';
  }).join('');
  const mois = v.map((p) => '<span>' + echappe(p.court || p.libelle) + '</span>').join('');
  return '<div class="ta-barres"><div class="ta-piste" style="height:' + o.hauteur + 'px">' + lignes + colonnes + '</div>' +
    '<div class="ta-mois">' + mois + '</div></div>';
}

/* une courbe d'aire à deux séries : la première pleine, la seconde en trait */
/* un pas de graduation « rond » : 1, 2, 5, 10, 20, 25, 50, 100, 200… */
function pasArrondi(brut) {
  const n = Math.max(1, brut);
  const echelle = Math.pow(10, Math.floor(Math.log10(n)));
  const choix = [1, 2, 2.5, 5, 10];
  for (const c of choix) if (n <= c * echelle) return Math.max(1, Math.round(c * echelle));
  return Math.round(10 * echelle);
}
function aireDouble(o) {
  const w = 640, h = o.hauteur || 260, m = { l: 40, r: 12, t: 12, b: 26 };
  const labels = o.labels || [];
  const series = o.series || [];
  const zoneH = h - m.t - m.b, zoneL = w - m.l - m.r;
  const maxBrut = Math.max(1, ...series.map((s) => Math.max.apply(null, s.valeurs.length ? s.valeurs : [0])));
  const arrondi = (x) => { const p = Math.pow(10, Math.floor(Math.log10(x || 1))); return Math.ceil(x / (p / 2)) * (p / 2) || 1; };
  const max = arrondi(maxBrut);
  const n = Math.max(2, labels.length);
  const xDe = (i) => m.l + (i / (n - 1)) * zoneL;
  const yDe = (v) => m.t + zoneH - (v / (pas * 4 || 1)) * zoneH;
  /* des graduations entières et distinctes : 0, 1, 2, 3 même quand le
     maximum vaut 1 — sinon l'axe affiche « 1 1 1 0 0 ». */
  const pas = pasArrondi(maxBrut / 4);
  const haut = pas * 4;
  let grilles = '';
  for (let i = 0; i <= 4; i++) {
    const y = m.t + (zoneH / 4) * i;
    const val = haut - pas * i;
    grilles += '<line x1="' + m.l + '" y1="' + y.toFixed(1) + '" x2="' + (w - m.r) + '" y2="' + y.toFixed(1) + '" stroke="var(--ta-filets)" stroke-dasharray="4 4"/>' +
      '<text x="' + (m.l - 8) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="var(--ta-gris-2)">' + nombre(val) + '</text>';
  }
  let traits = '', aires = '', points = '';
  series.forEach((s, k) => {
    const xy = (s.valeurs || []).map((v, i) => ({ x: xDe(i), y: yDe(v), v }));
    if (!xy.length) return;
    const d = cheminLisse(xy, m.t, m.t + zoneH);
    if (k === 0) {
      aires += '<path d="' + d + ' L' + xy[xy.length - 1].x.toFixed(1) + ' ' + (m.t + zoneH) + ' L' + xy[0].x.toFixed(1) + ' ' + (m.t + zoneH) + ' Z" fill="url(#degradeAire)" opacity=".9"/>';
    }
    traits += '<path d="' + d + '" fill="none" stroke="' + s.couleur + '" stroke-width="' + (k === 0 ? 2.4 : 1.8) +
      '" stroke-linecap="round" stroke-linejoin="round"' + (k === 0 ? ' class="ta-trace"' : '') + '/>';
    xy.forEach((p) => { points += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="3" fill="' + s.couleur + '" opacity="0"/>'; });
  });
  const mois = labels.map((l, i) => '<text x="' + xDe(i).toFixed(1) + '" y="' + (h - 6) + '" text-anchor="middle" font-size="10.5" fill="var(--ta-gris-2)">' + echappe(l) + '</text>').join('');
  const donnees = echappe(JSON.stringify({ labels: labels, series: series.map((s) => ({ nom: s.nom, valeurs: s.valeurs })) }));
  const legende = '<div class="ta-legende">' + series.map((s) => '<span><i style="background:' + s.couleur + '"></i>' + echappe(s.nom) + '</span>').join('') + '</div>';
  return '<div class="ta-aire" data-aire="' + donnees + '" data-largeur="' + w + '" data-marges="' + m.l + ',' + m.r + '">' +
    '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + echappe(o.titre || 'courbe') + '">' +
    '<defs><linearGradient id="degradeAire" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="' + (series[0] ? series[0].couleur : 'var(--brand)') + '" stop-opacity=".32"/>' +
    '<stop offset="100%" stop-color="' + (series[0] ? series[0].couleur : 'var(--brand)') + '" stop-opacity="0"/>' +
    '</linearGradient></defs>' + grilles + aires + traits + points +
    '<line class="ta-reticule" x1="0" y1="' + m.t + '" x2="0" y2="' + (m.t + zoneH) + '"/>' +
    '<rect class="ta-capture" x="' + m.l + '" y="' + m.t + '" width="' + zoneL + '" height="' + zoneH + '" fill="transparent" style="cursor:crosshair"/>' +
    mois + '</svg><div class="ta-infobulle"></div>' + legende + '</div>';
}

/* la jauge en demi-cercle du démo : dégradé, bouts arrondis, valeur au centre */
function jaugeDemi(part, options) {
  const o = Object.assign({ largeur: 300, epaisseur: 18 }, options || {});
  const w = o.largeur, h = Math.round(w * 0.56), e = o.epaisseur;
  const cx = w / 2, cy = h - 8, r = (w - e) / 2 - 4;
  const p = Math.max(0, Math.min(1, Number(part) || 0));
  const a0 = Math.PI, a1 = Math.PI * (1 - p);
  const pt = (a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  const [x0, y0] = pt(a0), [x1, y1] = pt(a1);
  const grand = 0;
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="progression ' + Math.round(p * 100) + ' %">' +
    '<defs><linearGradient id="degradeJauge" x1="0" y1="1" x2="1" y2="0">' +
    '<stop offset="0%" stop-color="#a8b6ff"/><stop offset="55%" stop-color="#6f81ff"/><stop offset="100%" stop-color="#465fff"/>' +
    '</linearGradient></defs>' +
    '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r).toFixed(1) + ' ' + cy.toFixed(1) +
    '" fill="none" stroke="var(--ta-doux)" stroke-width="' + e + '" stroke-linecap="round"/>' +
    (p > 0.004 ? '<path class="ta-arc" d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + grand + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      '" fill="none" stroke="url(#degradeJauge)" stroke-width="' + e + '" stroke-linecap="round"/>' : '') +
    '</svg>';
}

/* ---------- graphiques (SVG à la main, aucune bibliothèque) ---------- */
function sparkline(valeurs, couleur) {
  const v = valeurs && valeurs.length ? valeurs : [0, 0];
  const max = Math.max.apply(null, v);
  /* une série toute à zéro ne se dessine pas : un trait plat au bas d'une carte
     ressemble à une donnée, alors qu'il n'y a rien à dire. */
  if (!(max > 0)) return '';
  const w = 92, h = 32;
  const points = v.map((x, i) => (i / Math.max(1, v.length - 1) * w) + ',' + (h - (x / max) * (h - 4) - 2));
  return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' +
    '<polyline points="' + points.join(' ') + '" fill="none" stroke="' + (couleur || 'var(--brand)') + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
let COURBE_N = 0;
/* une courbe lissée, comme celle du démo : les angles sont adoucis par des
   courbes de Bézier, et l'aire prend un dégradé qui s'efface vers le bas. */
function cheminLisse(xy, haut, bas) {
  if (!xy.length) return '';
  if (xy.length === 1) return 'M' + xy[0].x.toFixed(1) + ' ' + xy[0].y.toFixed(1);
  /* les points de contrôle sont bornés au cadre : sans cela, un pic en fin de
     série fait plonger la courbe sous l'axe du zéro. */
  const borne = (y) => Math.max(haut, Math.min(bas, y));
  let d = 'M' + xy[0].x.toFixed(1) + ' ' + xy[0].y.toFixed(1);
  for (let i = 0; i < xy.length - 1; i++) {
    const p0 = xy[i - 1] || xy[i], p1 = xy[i], p2 = xy[i + 1], p3 = xy[i + 2] || p2;
    const t = 0.18;
    const c1x = p1.x + (p2.x - p0.x) * t, c1y = borne(p1.y + (p2.y - p0.y) * t);
    const c2x = p2.x - (p3.x - p1.x) * t, c2y = borne(p2.y - (p3.y - p1.y) * t);
    d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) +
      ' ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
  }
  return d;
}
function graphiqueLigne(serie, options) {
  const o = Object.assign({ hauteur: 220, couleur: 'var(--brand)', aire: true, points: true, format: nombre }, options || {});
  const v = serie || [];
  const w = 620, h = o.hauteur, marge = { b: 26, l: 44, t: 14, r: 10 };
  const max = Math.max(1, Math.max.apply(null, v.map((p) => p.v)));
  const zoneH = h - marge.b - marge.t;
  const zoneL = w - marge.l - marge.r;
  const xy = v.map((p, i) => ({
    x: marge.l + (v.length > 1 ? (i / (v.length - 1)) * zoneL : zoneL / 2),
    y: marge.t + zoneH - (p.v / max) * zoneH,
    p
  }));
  const bas = marge.t + zoneH;
  const ligne = cheminLisse(xy, marge.t, bas);
  const aire = ligne + ' L' + (xy.length ? xy[xy.length - 1].x.toFixed(1) : marge.l + zoneL) + ' ' + bas +
    ' L' + (xy.length ? xy[0].x.toFixed(1) : marge.l) + ' ' + bas + ' Z';
  let grilles = '';
  for (let i = 0; i <= 4; i++) {
    const y = marge.t + (zoneH / 4) * i;
    grilles += '<line class="grille-ligne" x1="' + marge.l + '" y1="' + y.toFixed(1) + '" x2="' + w + '" y2="' + y.toFixed(1) + '"/>' +
      '<text class="axe" x="' + (marge.l - 9) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end">' + o.format(Math.round(max - (max / 4) * i)) + '</text>';
  }
  const pas = Math.max(1, Math.ceil(xy.length / 7));
  const etiquettes = xy.filter((q, i) => i % pas === 0).map((q) =>
    '<text class="axe" x="' + q.x.toFixed(1) + '" y="' + (h - 7) + '" text-anchor="middle">' + echappe(q.p.jour || q.p.x || '') + '</text>').join('');
  const points = o.points ? xy.map((q) => '<circle class="point" cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) +
    '" r="3.4" fill="' + o.couleur + '"><title>' + echappe((q.p.jour || '') + ' : ' + o.format(q.p.v)) + '</title></circle>').join('') : '';
  const id = 'degrade-courbe-' + (++COURBE_N);
  const aireSvg = o.aire
    ? '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + o.couleur + '" stop-opacity=".30"/>' +
      '<stop offset="100%" stop-color="' + o.couleur + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path class="zone" d="' + aire + '" fill="url(#' + id + ')"/>'
    : '';
  return '<svg class="graphique" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" role="img" aria-label="graphique">' +
    grilles + aireSvg + '<path class="serie" d="' + ligne + '" stroke="' + o.couleur + '"/>' + points + etiquettes + '</svg>';
}
function graphiqueDonut(parts, taille, epaisseur) {
  const t = taille || 170, e = epaisseur || 18, r = (t - e) / 2, c = t / 2;
  const total = parts.reduce((s, p) => s + Math.max(0, p.v), 0) || 1;
  let angle = -Math.PI / 2, sortie = '';
  parts.forEach((p) => {
    const part = Math.max(0, p.v) / total;
    const fin = angle + part * Math.PI * 2;
    const grand = part > 0.5 ? 1 : 0;
    const x1 = c + r * Math.cos(angle), y1 = c + r * Math.sin(angle);
    const x2 = c + r * Math.cos(fin), y2 = c + r * Math.sin(fin);
    if (part > 0) {
      sortie += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + grand + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="' + p.c + '" stroke-width="' + e + '" stroke-linecap="butt"><title>' + echappe(p.nom + ' : ' + nombre(p.v)) + '</title></path>';
    }
    angle = fin;
  });
  return '<svg width="' + t + '" height="' + t + '" viewBox="0 0 ' + t + ' ' + t + '" role="img" aria-label="répartition">' + sortie + '</svg>';
}
function graphiqueRadial(valeur, options) {
  const o = Object.assign({ taille: 170, epaisseur: 16, couleur: 'var(--brand)' }, options || {});
  const t = o.taille, e = o.epaisseur, r = (t - e) / 2, c = t / 2;
  const tour = Math.max(0, Math.min(1, valeur)) * Math.PI * 2;
  const x = c + r * Math.sin(tour), y = c - r * Math.cos(tour);
  const grand = tour > Math.PI ? 1 : 0;
  return '<svg width="' + t + '" height="' + t + '" viewBox="0 0 ' + t + ' ' + t + '" role="img" aria-label="progression">' +
    '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="var(--line)" stroke-width="' + e + '"/>' +
    /* à zéro, aucun arc : un point au sommet du cercle ressemblerait à un début
       de progression alors qu'il n'y en a pas. */
    (tour > 0.001 ? '<path d="M' + c + ' ' + (c - r) + ' A' + r + ' ' + r + ' 0 ' + grand + ' 1 ' + x.toFixed(1) + ' ' + y.toFixed(1) + '" fill="none" stroke="' + o.couleur + '" stroke-width="' + e + '" stroke-linecap="round"/>' : '') + '</svg>';
}
function graphiqueRadar(axes, series, taille) {
  const t = taille || 240, c = t / 2, r = c - 34;
  const n = axes.length || 1;
  const pt = (i, v) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v];
  };
  let toile = '';
  for (let g = 1; g <= 4; g++) {
    const pts = axes.map((_, i) => pt(i, g / 4).map((x) => x.toFixed(1)).join(',')).join(' ');
    toile += '<polygon points="' + pts + '" fill="none" stroke="var(--line)" stroke-width="1"/>';
  }
  axes.forEach((a, i) => {
    const p = pt(i, 1);
    toile += '<line x1="' + c + '" y1="' + c + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="var(--line)" stroke-width="1"/>';
    const lab = pt(i, 1.16);
    toile += '<text class="axe" x="' + lab[0].toFixed(1) + '" y="' + lab[1].toFixed(1) + '" text-anchor="middle" dominant-baseline="middle">' + echappe(a) + '</text>';
  });
  series.forEach((s) => {
    const pts = s.valeurs.map((v, i) => pt(i, Math.max(0, Math.min(1, v))).map((x) => x.toFixed(1)).join(',')).join(' ');
    toile += '<polygon points="' + pts + '" fill="' + s.c + '" fill-opacity=".18" stroke="' + s.c + '" stroke-width="2"/>';
  });
  return '<svg width="100%" height="' + t + '" viewBox="0 0 ' + t + ' ' + t + '" role="img" aria-label="radar">' + toile + '</svg>';
}
function barresHtml(serie, options) {
  const o = Object.assign({ hauteur: 170, format: nombre, etiquettes: true }, options || {});
  const v = serie || [];
  const max = Math.max(1, Math.max.apply(null, v.map((p) => p.v)));
  return '<div class="barres" style="height:' + o.hauteur + 'px">' + v.map((p) =>
    '<div class="b" style="height:' + Math.max(3, Math.round((p.v / max) * 100)) + '%" title="' + echappe(p.jour + ' : ' + o.format(p.v)) + '">' +
    '<span class="bulle">' + echappe(p.jour + ' · ' + o.format(p.v)) + '</span></div>').join('') + '</div>' +
    (o.etiquettes ? '<div class="axe-bas">' + v.map((p) => '<span>' + echappe(p.court || p.jour) + '</span>').join('') + '</div>' : '');
}
function vide(texte, sous) {
  return '<div class="vide">' + ico('vide', 34) + '<b>' + echappe(texte) + '</b>' + (sous ? '<span class="mini">' + echappe(sous) + '</span>' : '') + '</div>';
}
