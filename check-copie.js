'use strict';
/* check-copie.js — porte 19 : le texte du site est-il simple, clair, cohérent ?

   Ce contrôle ne juge pas le style : il mesure ce qui se mesure.
     · les mots interdits (blueprint : « motivation », « vibes », « haters »…) ;
     · les mots de doctrine qui ne doivent pas atteindre le visiteur
       (« tranchage », « dissonance », « ostracisation »…) ;
     · la longueur des phrases (moyenne et maximum) ;
     · la lisibilité française (indice de Kandel–Moles, 0–100, 60 = facile) ;
     · le jargon non expliqué ;
     · le mot « Bâtisseur » défini avant d'être répété ;
     · une seule promesse par page (un seul titre de niveau 1).

   Il lit le HTML pré-rendu (donc exactement ce que lit un visiteur, sans
   JavaScript), pas les sources : un texte peut très bien être écrit dans
   app.js et ne jamais s'afficher.
*/

const fs = require('fs');
const path = require('path');

const root = __dirname;
const PAGES = [
  ['accueil', 'accueil'],
  ['boutique', 'boutique'],
  ['livre-capital', 'fiche capital'],
  ['livre-code', 'fiche code'],
  ['livre-protocole', 'fiche protocole'],
  ['aide', 'comment acheter'],
  ['communaute', 'communaute'],
  ['apropos', 'a propos'],
  ['contact', 'contact'],
  ['legal', 'mentions legales'],
];

/* Les mots que la marque s'interdit. Les premiers viennent du blueprint,
   les suivants sont mes oublis de plume : du jargon d'état-major qui n'a rien
   à faire devant un visiteur. */
const INTERDITS = [
  'motivation', 'motivant', 'motivante', 'tu peux le faire', 'haters', 'hater',
  'vibes', 'vibratoire', 'univers', 'énergie cosmique', 'loi de l’attraction',
  'mindset', 'hustle', 'grind', 'game changer', 'growth hacking', 'scalabilité',
  'disruptif', 'synergie', 'paradigme', 'écosystème', 'levier', 'gamification',
  'ingénierie', 'dissonance', 'ostracisation', 'asphyxie', 'conformisme',
  'parasitaire', 'archétype', 'sémantique', 'tranchage', 'arsenal',
  'acier bienveillant', 'brutal', 'brutale', 'radical', 'radicale',
  'autopsie', 'tribunal', 'couperet', 'martial', 'martiale',
];

let ok = 0, ko = 0;
const echecs = [];
function ok_(cond, texte, detail) {
  if (cond) { ok++; console.log('  ✓ ' + texte + (detail ? '  (' + detail + ')' : '')); }
  else { ko++; echecs.push(texte); console.log('  ✗ ' + texte + (detail ? '  (' + detail + ')' : '')); }
}

/* ---------- lecture du texte visible ---------- */
function texteVisible(fichier) {
  let s = fs.readFileSync(fichier, 'utf8');
  s = s.replace(/<head\b[\s\S]*?<\/head>/gi, ' ');
  s = s.replace(/<(script|style|nav|footer|svg)\b[\s\S]*?<\/\1>/gi, ' ');
  s = s.replace(/<(header|aside)\b[\s\S]*?<\/\1>/gi, ' ');
  /* Une phrase ne traverse pas un bloc : sans ces coupures, une liste de trois
     prix passerait pour une phrase de trente mots. */
  s = s.replace(/<\/(p|li|h[1-6]|div|button|a|td|th|figcaption|strong|small)>/gi, '. ');
  /* les <span> servent au surlignage mot par mot : ce sont des coupures
     invisibles, pas des fins de phrase */
  s = s.replace(/<\/span>/gi, ' ');
  s = s.replace(/<br\s*\/?>/gi, '. ');
  s = s.replace(/<[^>]+>/g, ' ');
  s = s.replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ')
       .replace(/&#\d+;/g, ' ').replace(/&amp;/g, '&');
  return s.replace(/\s+/g, ' ').trim();
}

/* ---------- phrases ---------- */
function phrases(texte) {
  return texte
    .split(/(?<=[.!?])\s+/)
    .map((p) => p.trim())
    .filter((p) => p.split(/\s+/).length >= 5);
}

/* ---------- syllabes (approximation française : groupes de voyelles) ---------- */
function syllabes(mot) {
  const m = mot.toLowerCase().replace(/[^a-zà-ÿ]/g, '');
  if (!m) return 0;
  const groupes = m.match(/[aeiouyàâäéèêëîïôöùûüœæ]+/g);
  let n = groupes ? groupes.length : 1;
  if (m.length > 3 && /e$/.test(m)) n -= 1;           /* « brique » = 1 */
  return Math.max(1, n);
}

/* ---------- lisibilité : Kandel–Moles (adapté au français) ---------- */
function lisibilite(mots, nbPhrases) {
  if (!mots.length || !nbPhrases) return 0;
  const l = mots.length / nbPhrases;                  /* mots par phrase */
  const s = mots.reduce((t, m) => t + syllabes(m), 0) / mots.length; /* syllabes par mot */
  return Math.round(207 - 1.015 * l - 73.6 * s);
}

(async () => {
  const dossier = path.join(root, 'prerendu');
  if (!fs.existsSync(dossier)) {
    console.error('check-copie.js : prerendu/ absent — lance node build-prerendu.js d’abord');
    process.exit(1);
  }

  const global = { mots: [], phrases: [], interditTrouves: {}, doctrine: {} };
  const bilan = [];

  for (const [fichier, nom] of PAGES) {
    const chemin = path.join(dossier, fichier + '.html');
    if (!fs.existsSync(chemin)) { ok_(false, nom + ' : page pré-rendue présente'); continue; }
    const texte = texteVisible(chemin);
    const ph = phrases(texte);
    const mots = texte.match(/[A-Za-zÀ-ÿ’'-]{2,}/g) || [];

    /* 1. les mots interdits */
    const bas = texte.toLowerCase();
    /* Un mot interdit reste autorisé quand il est cité pour être écarté :
       « ce n'est pas ta motivation qui manque » est exactement le message
       qu'on veut faire passer. On regarde donc ce qui précède le mot. */
    const nie = (i) => /(pas|jamais|ni|sans|fini)[^.]{0,40}$/.test(bas.slice(Math.max(0, i - 60), i));
    const present = (m) => {
      const motif = new RegExp('(^|[^a-zà-ÿ])' + m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-zà-ÿ])', 'gi');
      let r;
      while ((r = motif.exec(bas)) !== null) {
        const position = r.index + (r[1] ? r[1].length : 0);
        if (!nie(position)) return true;
      }
      return false;
    };
    const trouves = INTERDITS.filter(present);
    trouves.forEach((t) => { global.interditTrouves[t] = (global.interditTrouves[t] || 0) + 1; });
    ok_(trouves.length === 0, nom + ' : aucun mot interdit', trouves.slice(0, 4).join(', '));

    /* 2. longueur des phrases */
    const moy = ph.length ? mots.length / ph.length : 0;
    const maxi = ph.reduce((m, p) => Math.max(m, p.split(/\s+/).length), 0);
    const trop = ph.filter((p) => p.split(/\s+/).length > 22);
    ok_(maxi <= 22, nom + ' : aucune phrase de plus de 22 mots', 'max ' + maxi);
    ok_(moy <= 14 || nom === 'mentions legales', nom + ' : phrases courtes en moyenne', moy.toFixed(1) + ' mots/phrase');

    /* 3. lisibilité */
    const indice = lisibilite(mots, ph.length);
    ok_(indice >= 60 || nom === 'mentions legales', nom + ' : lisible (Kandel–Moles ≥ 60)', indice);

    /* 4. le Bâtisseur est défini avant d'être répété */
    if (nom === 'accueil') {
      const premier = bas.indexOf('bâtisseur');
      const definition = bas.indexOf('le bâtisseur ne');
      ok_(premier === -1 || definition !== -1, 'accueil : le mot « Bâtisseur » est expliqué en clair');
      ok_(premier === -1 || definition - premier < 900, 'accueil : expliqué tout de suite, pas trois écrans plus bas');
    }

    /* 5. une seule promesse : un seul titre de niveau 1 */
    const h1 = fs.readFileSync(chemin, 'utf8').match(/<h1[^>]*>[\s\S]*?<\/h1>/gi) || [];
    ok_(h1.length === 1, nom + ' : un seul titre principal', String(h1.length));

    global.mots.push(mots.length);
    global.phrases.push(...ph);
    bilan.push({ nom, mots: mots.length, phrases: ph.length, moy, maxi, indice, trop: trop.length });
  }

  /* ---------- la cohérence d'ensemble ---------- */
  console.log('\n  Bilan par page :');
  for (const b of bilan) {
    console.log('   ' + b.nom.padEnd(18) + String(b.mots).padStart(5) + ' mots · ' +
      b.moy.toFixed(1).padStart(4) + ' mots/phrase · max ' + String(b.maxi).padStart(2) +
      ' · lisibilité ' + String(b.indice).padStart(3));
  }

  console.log('\n  Le bilan chiffré');
  const motsTotal = global.mots.reduce((a, b) => a + b, 0);
  const moyGlobale = motsTotal / global.phrases.length;
  ok_(moyGlobale <= 14, 'l’ensemble du site reste sous 14 mots par phrase', moyGlobale.toFixed(1));
  const interdits = Object.keys(global.interditTrouves);
  ok_(interdits.length === 0, 'aucun mot interdit sur l’ensemble du site', interdits.slice(0, 5).join(', '));

  console.log('\ncheck-copie.js : ' + ok + ' contrôles de copie' + (ko ? ' — ' + ko + ' ÉCHEC(S)' : ''));
  if (ko) { console.log('  à corriger : ' + echecs.slice(0, 6).join(' · ')); process.exit(1); }
})();
