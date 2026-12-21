'use strict';
/* ==========================================================================
   api/_store.js — le stockage du tableau de bord.

   Un seul service : Redis (Upstash), branché depuis le marketplace Vercel.
   On lit les variables sous leurs deux noms possibles :
     KV_REST_API_URL / KV_REST_API_TOKEN            (intégration « Vercel KV »)
     UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN

   Si Redis n'est pas encore branché, le site continue de fonctionner :
     • la configuration retombe sur data/config.json (livrée avec le site) ;
     • les paniers, ventes et visites vont dans une mémoire de secours qui ne
       survit pas à un redémarrage — pratique pour les tests, jamais pour la
       production. Le tableau de bord affiche alors un avertissement clair.
   ========================================================================== */

const DEFAULTS = require('../data/config.json');

const url = () => String(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/+$/, '');
const jeton = () => String(process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '');

function disponible() {
  return !!(url() && jeton());
}

/* ---------- secours en mémoire (même instance seulement) ---------- */
const memoire = new Map();
const listesMemoire = new Map();

function secours(args) {
  const [cmd, cle, ...reste] = args;
  const c = String(cmd || '').toUpperCase();
  if (c === 'GET') return memoire.has(cle) ? memoire.get(cle) : null;
  if (c === 'SET') { memoire.set(cle, String(reste[0])); return 'OK'; }
  if (c === 'DEL') { memoire.delete(cle); return 1; }
  if (c === 'INCR') { const n = Number(memoire.get(cle) || 0) + 1; memoire.set(cle, String(n)); return n; }
  if (c === 'EXPIRE') return 1;
  if (c === 'HINCRBY') {
    const h = memoire.has(cle) ? memoire.get(cle) : {};
    h[reste[0]] = Number(h[reste[0]] || 0) + Number(reste[1] || 0);
    memoire.set(cle, h);
    return h[reste[0]];
  }
  if (c === 'HGETALL') {
    const h = memoire.get(cle) || {};
    const out = [];
    for (const k of Object.keys(h)) out.push(k, String(h[k]));
    return out;
  }
  if (c === 'LPUSH') {
    const l = listesMemoire.get(cle) || [];
    l.unshift(String(reste[0]));
    listesMemoire.set(cle, l);
    return l.length;
  }
  if (c === 'LTRIM') {
    const l = listesMemoire.get(cle) || [];
    listesMemoire.set(cle, l.slice(Number(reste[0]), Number(reste[1]) + 1));
    return 'OK';
  }
  if (c === 'LRANGE') {
    const l = listesMemoire.get(cle) || [];
    const fin = Number(reste[1]) < 0 ? l.length : Number(reste[1]) + 1;
    return l.slice(Number(reste[0]), fin);
  }
  if (c === 'TTL') return -1;
  return null;
}

/* ---------- appels Redis ---------- */
async function cmd(...args) {
  if (!disponible()) return secours(args);
  const r = await fetch(url(), {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + jeton(), 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(6000),
  });
  const texte = await r.text();
  let j = null;
  try { j = texte ? JSON.parse(texte) : null; } catch { j = null; }
  if (!r.ok || (j && j.error)) {
    throw Object.assign(new Error('redis: ' + ((j && j.error) || r.status)), { status: 502 });
  }
  return j ? j.result : null;
}

async function pipe(commandes) {
  if (!commandes.length) return [];
  if (!disponible()) {
    const out = [];
    for (const c of commandes) out.push({ result: secours(c) });
    return out;
  }
  const r = await fetch(url() + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + jeton(), 'Content-Type': 'application/json' },
    body: JSON.stringify(commandes),
    signal: AbortSignal.timeout(8000),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || !Array.isArray(j)) throw Object.assign(new Error('redis pipeline'), { status: 502 });
  return j;
}

/* ---------- configuration de la boutique ---------- */

function entier(v, defaut) {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : defaut;
}

function normalise(brut) {
  const base = JSON.parse(JSON.stringify(DEFAULTS));
  const src = brut && typeof brut === 'object' ? brut : {};
  const produits = Object.assign({}, base.produits);
  const entree = src.produits && typeof src.produits === 'object' ? src.produits : {};
  for (const id of Object.keys(produits)) {
    const p = entree[id];
    if (!p) continue;
    produits[id] = {
      titre: String(p.titre || produits[id].titre).slice(0, 80),
      prix: entier(p.prix, produits[id].prix),
      prixPromo: p.prixPromo == null || p.prixPromo === '' ? null : entier(p.prixPromo, null),
      promo: !!p.promo,
      actif: p.actif !== false,
      pages: entier(p.pages, produits[id].pages),
    };
    /* une promotion ne peut pas être plus chère que le prix normal */
    const q = produits[id];
    if (q.prixPromo != null && (q.prixPromo >= q.prix || q.prix === 0)) { q.prixPromo = null; q.promo = false; }
    if (q.prixPromo == null) q.promo = false;
  }
  /* L'objectif du mois sert à la jauge du tableau de bord. */
  const objectif = entier(src.objectif, base.objectif || 0);
  return { devise: String(src.devise || base.devise).slice(0, 8), objectif, misAJour: src.misAJour || base.misAJour, produits };
}

/* le site n'a besoin que de ça : le prix à payer et, s'il y a lieu, l'ancien */
function vitrine(config) {
  const out = { devise: config.devise, misAJour: config.misAJour, produits: {} };
  for (const id of Object.keys(config.produits)) {
    const p = config.produits[id];
    const enPromo = !!(p.promo && p.prixPromo != null && p.prixPromo < p.prix);
    out.produits[id] = {
      titre: p.titre,
      actif: p.actif,
      prix: enPromo ? p.prixPromo : p.prix,
      prixNormal: p.prix,
      promo: enPromo,
      remise: enPromo && p.prix > 0 ? Math.round((1 - p.prixPromo / p.prix) * 100) : 0,
      pages: p.pages,
    };
  }
  return out;
}

async function lireConfig() {
  let brut = null;
  try { brut = await cmd('GET', 'kh:config'); } catch (e) { brut = null; }
  if (!brut) return normalise(null);
  try { return normalise(JSON.parse(brut)); } catch { return normalise(null); }
}

async function ecrireConfig(config) {
  const propre = normalise(config);
  propre.misAJour = new Date().toISOString();
  await cmd('SET', 'kh:config', JSON.stringify(propre));
  return propre;
}

async function lireVitrine() {
  return vitrine(await lireConfig());
}

/* ---------- paniers, ventes ---------- */
/* ---- le journal : ce qui vient de se passer, en clair ------------------- */
async function ajouteEvenement(type, texte, extra) {
  const ligne = JSON.stringify(Object.assign({ date: new Date().toISOString(), type: String(type).slice(0, 24), texte: String(texte).slice(0, 200) }, extra || {}));
  try {
    await pipe([['LPUSH', 'kh:journal', ligne], ['LTRIM', 'kh:journal', 0, 499]]);
  } catch (e) { /* un journal qui tombe ne doit rien casser */ }
}

async function lireJournal(limite) {
  const brut = await cmd('LRANGE', 'kh:journal', 0, Math.max(0, Math.min(500, limite || 100)) - 1);
  const lignes = Array.isArray(brut) ? brut : [];
  return lignes.map((l) => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean);
}

async function ajouteLead(lead) {
  const ligne = JSON.stringify(lead);
  await pipe([
    ['LPUSH', 'kh:leads', ligne],
    ['LTRIM', 'kh:leads', 0, 1999],
    ['INCR', 'kh:compteur:paniers'],
  ]);
  await ajouteEvenement('panier', (lead.prenom || '') + ' ' + (lead.nom || '') + ' — ' + (lead.email || '') + ' (' + (lead.produit || '') + ')');
}

async function ajouteVente(vente) {
  const ligne = JSON.stringify(vente);
  await pipe([
    ['LPUSH', 'kh:ventes', ligne],
    ['LTRIM', 'kh:ventes', 0, 1999],
    ['INCR', 'kh:compteur:ventes'],
  ]);
  await ajouteEvenement('vente', (vente.nom || vente.email || '—') + ' — ' + (vente.montant ? vente.montant + ' ' + (vente.devise || '') : 'passerelle ouverte') + (vente.paye ? ' (payée)' : ''));
}


async function lireListe(cle, limite) {
  const l = await cmd('LRANGE', cle, 0, Math.max(0, limite - 1));
  return (Array.isArray(l) ? l : []).map((x) => { try { return JSON.parse(x); } catch { return null; } }).filter(Boolean);
}

const lireLeads = (n) => lireListe('kh:leads', n || 100);
const lireVentes = (n) => lireListe('kh:ventes', n || 100);

/* ---------- visites ---------- */

/* Les petits nombres sont ce qui coûte le moins cher à écrire et le plus
   facile à lire : un hachage par jour, champ par page. */
async function enregistreHit(hit) {
  const jour = hit.jour;
  const cmds = [
    ['HINCRBY', 'kh:hit:' + jour, '_vues', 1],
    ['HINCRBY', 'kh:hit:' + jour, '_sessions:' + (hit.session || '-'), 1],
    ['HINCRBY', 'kh:page:' + jour, String(hit.page || '/').slice(0, 60), 1],
  ];
  if (hit.source) cmds.push(['HINCRBY', 'kh:source:' + jour, String(hit.source).slice(0, 40), 1]);
  if (hit.appareil) cmds.push(['HINCRBY', 'kh:appareil:' + jour, String(hit.appareil).slice(0, 20), 1]);
  await pipe(cmds);
}

function joursAvant(n) {
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

function objetDepuisHgetall(reponse) {
  const out = {};
  if (!Array.isArray(reponse)) return out;
  for (let i = 0; i < reponse.length; i += 2) out[reponse[i]] = Number(reponse[i + 1]) || 0;
  return out;
}

async function lireStats(nombreDeJours) {
  const jours = joursAvant(nombreDeJours || 14);
  const cmds = [];
  for (const j of jours) {
    cmds.push(['HGETALL', 'kh:hit:' + j]);
    cmds.push(['HGETALL', 'kh:page:' + j]);
    cmds.push(['HGETALL', 'kh:source:' + j]);
    cmds.push(['HGETALL', 'kh:appareil:' + j]);
  }
  const res = await pipe(cmds);
  const serie = [];
  const pages = {};
  const sources = {};
  const appareils = {};
  jours.forEach((jour, i) => {
    const vues = objetDepuisHgetall(res[i * 4] && res[i * 4].result);
    const p = objetDepuisHgetall(res[i * 4 + 1] && res[i * 4 + 1].result);
    const s = objetDepuisHgetall(res[i * 4 + 2] && res[i * 4 + 2].result);
    const a = objetDepuisHgetall(res[i * 4 + 3] && res[i * 4 + 3].result);
    let sessions = 0;
    for (const k of Object.keys(vues)) if (k.indexOf('_sessions:') === 0) sessions++;
    serie.push({ jour, vues: vues._vues || 0, sessions });
    for (const k of Object.keys(p)) pages[k] = (pages[k] || 0) + p[k];
    for (const k of Object.keys(s)) sources[k] = (sources[k] || 0) + s[k];
    for (const k of Object.keys(a)) appareils[k] = (appareils[k] || 0) + a[k];
  });
  return { serie, pages, sources, appareils, jours };
}

async function compteur(cle) {
  const v = await cmd('GET', cle);
  return Number(v || 0);
}

module.exports = {
  disponible,
  cmd,
  pipe,
  normalise,
  vitrine,
  lireConfig,
  ecrireConfig,
  lireVitrine,
  ajouteLead,
  ajouteVente,
  lireLeads,
  lireVentes,
  enregistreHit,
  lireStats,
  ajouteEvenement,
  lireJournal,
  joursAvant,
  compteur,
};
