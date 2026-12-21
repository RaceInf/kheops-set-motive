'use strict';
/* check-admin.js — porte n°12 : le tableau de bord, de bout en bout et hors ligne.

   Une fausse base Redis (REST Upstash) tourne sur une boucle locale, le site
   démarre branché dessus, puis on vérifie : la porte (mot de passe, essais,
   cookie), la publication d'un prix et d'une promotion (et son effet réel sur
   /api/config), l'enregistrement des paniers et des visites.
   Aucune requête ne sort vers Internet. */

const http = require('http');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

const MOT_DE_PASSE = 'kheops-secret-de-test';
let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}

/* ---------- fausse base Redis (API REST d'Upstash) ---------- */
function fausseBase() {
  const kv = new Map();
  const listes = new Map();
  const haches = new Map();

  const executer = (args) => {
    const cmd = String(args[0] || '').toUpperCase();
    const cle = args[1];
    const reste = args.slice(2);
    if (cmd === 'GET') return kv.has(cle) ? kv.get(cle) : null;
    if (cmd === 'SET') { kv.set(cle, String(reste[0])); return 'OK'; }
    if (cmd === 'DEL') { kv.delete(cle); listes.delete(cle); haches.delete(cle); return 1; }
    if (cmd === 'INCR') { const n = Number(kv.get(cle) || 0) + 1; kv.set(cle, String(n)); return n; }
    if (cmd === 'EXPIRE') return 1;
    if (cmd === 'HINCRBY') {
      const h = haches.get(cle) || new Map();
      h.set(reste[0], Number(h.get(reste[0]) || 0) + Number(reste[1] || 0));
      haches.set(cle, h);
      return h.get(reste[0]);
    }
    if (cmd === 'HGETALL') {
      const h = haches.get(cle) || new Map();
      const out = [];
      for (const [k, v] of h) out.push(k, String(v));
      return out;
    }
    if (cmd === 'LPUSH') {
      const l = listes.get(cle) || [];
      l.unshift(String(reste[0]));
      listes.set(cle, l);
      return l.length;
    }
    if (cmd === 'LTRIM') {
      const l = listes.get(cle) || [];
      listes.set(cle, l.slice(Number(reste[0]), Number(reste[1]) + 1));
      return 'OK';
    }
    if (cmd === 'LRANGE') {
      const l = listes.get(cle) || [];
      const fin = Number(reste[1]) < 0 ? l.length : Number(reste[1]) + 1;
      return l.slice(Number(reste[0]), fin);
    }
    return null;
  };

  return {
    serveur: http.createServer((req, res) => {
      let corps = '';
      req.on('data', (c) => { corps += c; });
      req.on('end', () => {
        let donnees = null;
        try { donnees = JSON.parse(corps || '[]'); } catch (e) { donnees = []; }
        res.setHeader('Content-Type', 'application/json');
        if ((req.url || '').indexOf('/pipeline') === 0) {
          const sortie = (Array.isArray(donnees) ? donnees : []).map((c) => {
            try { return { result: executer(c) }; } catch (e) { return { error: String(e.message) }; }
          });
          res.end(JSON.stringify(sortie));
          return;
        }
        try { res.end(JSON.stringify({ result: executer(donnees) })); }
        catch (e) { res.writeHead(500); res.end(JSON.stringify({ error: String(e.message) })); }
      });
    }),
    contenu: () => ({ kv, listes, haches }),
  };
}

const lireCookie = (entetes) => {
  const brut = entetes.get('set-cookie') || '';
  const m = brut.match(/kh_admin=[^;]+/);
  return m ? m[0] : '';
};

async function main() {
  const base = fausseBase();
  await new Promise((r) => base.serveur.listen(0, '127.0.0.1', r));
  const portBase = base.serveur.address().port;

  const port = 4197;
  const journal = path.join(os.tmpdir(), 'kheops-admin-' + Date.now());
  const srv = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], {
    env: Object.assign({}, process.env, {
      PORT: String(port),
      KV_REST_API_URL: 'http://127.0.0.1:' + portBase,
      KV_REST_API_TOKEN: 'jeton-de-test',
      ADMIN_PASSWORD: MOT_DE_PASSE,
      CHARIOW_API_KEY: '',
      CHARIOW_LOG_DIR: journal,
      PUBLIC_BASE_URL: 'https://kheops-set.test',
    }),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let bruit = '';
  srv.stderr.on('data', (d) => { bruit += d; });
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('serveur : démarrage — ' + bruit)), 15000);
    srv.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) { clearTimeout(t); resolve(); } });
    srv.on('exit', () => { clearTimeout(t); reject(new Error('serveur arrêté — ' + bruit)); });
  });

  const B = 'http://127.0.0.1:' + port;
  const appel = (chemin, opt) => fetch(B + chemin, Object.assign({ redirect: 'manual' }, opt || {}));
  const post = (chemin, corps, cookie) => appel(chemin, {
    method: 'POST',
    headers: Object.assign({ 'Content-Type': 'application/json' }, cookie ? { Cookie: cookie } : {}),
    body: JSON.stringify(corps || {}),
  });
  const avecCookie = (chemin, cookie, methode) => appel(chemin, {
    method: methode || 'GET',
    headers: cookie ? { Cookie: cookie } : {},
  });

  try {
    /* ---- 1. la boutique livrée avant toute publication ---- */
    let r = await appel('/api/config');
    let corps = await r.json();
    ok(r.status === 200 && corps.produits.capital.prix === 7990,
      '/api/config sert les prix livrés avec le site', JSON.stringify(corps.produits.capital));
    r = await appel('/api/config.js');
    const js = await r.text();
    ok(/window\.__KH_CONFIG=/.test(js) && /"capital"/.test(js),
      '/api/config.js donne les prix avant le premier rendu');

    /* ---- 2. la porte ---- */
    r = await avecCookie('/api/admin/session');
    corps = await r.json();
    ok(corps.connecte === false && corps.configure === true && corps.stockage === 'redis',
      'session : déconnecté, mot de passe configuré, stockage Redis vu',
      JSON.stringify(corps));

    r = await post('/api/admin/login', { password: 'mauvais' });
    ok(r.status === 401, 'mauvais mot de passe refusé (401)', 'statut ' + r.status);

    r = await post('/api/admin/login', { password: MOT_DE_PASSE });
    let cookie = lireCookie(r.headers);
    ok(r.status === 200 && /kh_admin=/.test(cookie), 'bon mot de passe : session ouverte');
    ok(/HttpOnly/i.test(r.headers.get('set-cookie') || ''), 'le cookie est HttpOnly');

    r = await avecCookie('/api/admin/session', cookie);
    corps = await r.json();
    ok(corps.connecte === true, 'la session est reconnue');

    r = await avecCookie('/api/admin/catalogue');
    ok(r.status === 401, 'sans cookie, le catalogue est fermé (401)', 'statut ' + r.status);
    r = await avecCookie('/api/admin/leads');
    ok(r.status === 401, 'sans cookie, les paniers sont fermés (401)', 'statut ' + r.status);

    /* ---- 3. publier un prix et une promotion ---- */
    r = await avecCookie('/api/admin/catalogue', cookie);
    corps = await r.json();
    const config = corps.config;
    config.produits.capital.prix = 9990;
    config.produits.capital.prixPromo = 5990;
    config.produits.capital.promo = true;
    config.produits.code.prixPromo = 12000;
    config.produits.code.promo = true;
    r = await appel('/api/admin/catalogue', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ produits: config.produits }),
    });
    corps = await r.json();
    ok(r.status === 200 && corps.vitrine.produits.capital.prix === 5990,
      'promotion publiée : le prix à payer devient le prix promo', JSON.stringify(corps.vitrine.produits.capital));
    ok(corps.vitrine.produits.capital.remise === 40, 'la remise est calculée (40 %)', String(corps.vitrine.produits.capital.remise));
    ok(corps.vitrine.produits.code.promo === false && corps.vitrine.produits.code.prix === 3995,
      'une promo plus chère que le prix normal est refusée', JSON.stringify(corps.vitrine.produits.code));

    r = await appel('/api/config');
    corps = await r.json();
    ok(corps.produits.capital.prix === 5990 && corps.produits.capital.prixNormal === 9990 && corps.produits.capital.promo === true,
      'le site reçoit le nouveau prix et l’ancien (pour le barré)', JSON.stringify(corps.produits.capital));

    /* ---- 4. les paniers ---- */
    r = await post('/api/checkout', {
      product: 'capital', first_name: 'Awa', last_name: 'Diallo',
      email: 'awa.panier@exemple.com', phone: '654172703', country_code: 'CM',
    });
    ok(r.status === 503 || r.status === 200, 'un panier passe par le formulaire', 'statut ' + r.status);

    r = await avecCookie('/api/admin/leads', cookie);
    corps = await r.json();
    const panier = (corps.paniers || [])[0] || {};
    ok(panier.email === 'awa.panier@exemple.com' && panier.prenom === 'Awa' && panier.telephone === '654172703',
      'le panier est enregistré avec les mêmes informations que Chariow', JSON.stringify(panier));
    ok(!('ip' in panier) && !/\bip\b|card|cvv|expiry|iban/i.test(Object.keys(panier).join(' ')),
      'on ne stocke ni carte ni adresse IP (seulement ce que Chariow demande)', Object.keys(panier).join(', '));

    /* ---- 5. les visites ---- */
    for (const page of ['/', '/boutique', '/livre/capital']) {
      r = await post('/api/hit', { page, source: 'google.com', appareil: 'mobile', session: 'abc123' });
      ok(r.status === 204, 'une visite est acceptée (' + page + ')', 'statut ' + r.status);
    }
    r = await post('/api/hit', { page: '<script>alert(1)</script>' });
    ok(r.status === 204 || r.status === 400, 'une page invalide n’est pas comptée', 'statut ' + r.status);

    r = await avecCookie('/api/admin/stats?days=7', cookie);
    corps = await r.json();
    const aujourdhui = corps.serie[corps.serie.length - 1];
    ok(aujourdhui.vues === 3, 'les trois visites sont comptées pour aujourd’hui', String(aujourdhui.vues));
    ok(corps.pages['/boutique'] === 1 && corps.sources['google.com'] === 3 && corps.appareils.mobile === 3,
      'pages, provenance et appareils sont séparés', JSON.stringify({ p: corps.pages, s: corps.sources, a: corps.appareils }));

    r = await avecCookie('/api/admin/overview', cookie);
    corps = await r.json();
    ok(corps.aujourdhui.vues === 3 && Array.isArray(corps.serie) && corps.serie.length === 14,
      'la vue d’ensemble renvoie 14 jours et les chiffres du jour', String(corps.aujourdhui.vues));
    ok(corps.paniers14 >= 1, 'la vue d’ensemble compte les paniers', String(corps.paniers14));

    /* ---- 6. les ventes (Pulse) ---- */
    const secret = 'whsec_admin_test';
    r = await avecCookie('/api/admin/orders?limit=10', cookie);
    corps = await r.json();
    ok(corps.locales && Array.isArray(corps.locales), 'les ventes sont listées');
    ok(corps.chariow && corps.chariow.ok === false, 'sans clé Chariow, la liste Chariow le dit', JSON.stringify(corps.chariow));

    /* ---- 7. verrouillage après cinq essais ---- */
    let dernier = 0;
    for (let i = 0; i < 6; i++) {
      const rep = await post('/api/admin/login', { password: 'faux-' + i });
      dernier = rep.status;
    }
    ok(dernier === 429, 'après cinq essais, la porte se ferme (429)', 'statut ' + dernier);

    /* ---- 8. la promotion se voit sur le site ---- */
    const navigateur = await chromium.launch({ args: ['--no-sandbox'] });
    try {
      for (const largeur of [1440, 390]) {
        const page = await navigateur.newPage({ viewport: { width: largeur, height: 900 } });
        const erreurs = [];
        page.on('pageerror', (e) => erreurs.push(e.message));
        page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
        await page.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
        await page.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
        await page.goto(B + '/index.html?page=boutique', { waitUntil: 'load' });
        await page.waitForTimeout(600);
        const vue = await page.evaluate(() => ({
          barres: Array.from(document.querySelectorAll('.price-strike')).map((n) => n.textContent.trim()),
          prix: Array.from(document.querySelectorAll('[data-xaf]')).map((n) => n.textContent.trim()),
          xaf: Array.from(document.querySelectorAll('[data-xaf]')).map((n) => n.dataset.xaf),
          badges: Array.from(document.querySelectorAll('.promo-badge')).map((n) => n.textContent.trim()),
          debordement: document.documentElement.scrollWidth - innerWidth,
        }));
        ok(vue.barres.some((t) => /9\s?990/.test(t)), 'le prix réel est barré (' + largeur + ' px)', JSON.stringify(vue.barres));
        ok(vue.xaf.filter((x) => x === '5990').length === 1 && vue.prix.some((t) => /5\s?990/.test(t)),
          'le prix promo est celui qui s’affiche (' + largeur + ' px)', JSON.stringify({ prix: vue.prix, xaf: vue.xaf }));
        ok(vue.badges.some((t) => /40/.test(t)), 'la remise est annoncée (' + largeur + ' px)', JSON.stringify(vue.badges));
        ok(vue.barres.length === 1 && vue.badges.length === 1,
          'un seul guide en promotion, les autres gardent leur prix (' + largeur + ' px)',
          vue.barres.length + ' barré(s), ' + vue.badges.length + ' badge(s)');
        ok(vue.debordement <= 1, 'rien ne déborde (' + largeur + ' px)', vue.debordement + ' px');
        ok(erreurs.length === 0, 'aucune erreur JavaScript (' + largeur + ' px)', erreurs.slice(0, 2).join(' | '));
        await page.close();
      }

      /* la page de commande applique le prix promo, elle aussi */
      const page = await navigateur.newPage({ viewport: { width: 1440, height: 900 } });
      await page.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
      await page.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
      await page.goto(B + '/index.html?page=commande&id=capital', { waitUntil: 'load' });
      await page.waitForTimeout(500);
      const texte = await page.evaluate(() => document.querySelector('main').textContent.replace(/\s+/g, ' '));
      ok(/5\s?990/.test(texte), 'la page de commande annonce le prix promo', texte.slice(0, 120));
      await page.close();
    } finally {
      await navigateur.close();
    }

    /* ---- 9. sortie ---- */
    r = await post('/api/admin/logout', {}, cookie);
    ok(r.status === 200 && /Max-Age=0/.test(r.headers.get('set-cookie') || ''),
      'la déconnexion efface le cookie', r.headers.get('set-cookie') || '');
    /* ---- 10. sans base, on refuse de publier au lieu de mentir ---- */
    const envMemoire = Object.assign({}, process.env, {
      PORT: String(port + 1), ADMIN_PASSWORD: MOT_DE_PASSE, CHARIOW_API_KEY: '',
      CHARIOW_LOG_DIR: journal,
    });
    delete envMemoire.KV_REST_API_URL; delete envMemoire.KV_REST_API_TOKEN;
    delete envMemoire.UPSTASH_REDIS_REST_URL; delete envMemoire.UPSTASH_REDIS_REST_TOKEN;
    const nu = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], {
      env: envMemoire, stdio: ['ignore', 'pipe', 'pipe'],
    });
    await new Promise((res, rej) => {
      nu.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) res(); });
      setTimeout(() => rej(new Error('serveur sans base : démarrage')), 15000);
    });
    try {
      const N = 'http://127.0.0.1:' + (port + 1);
      const ses = await (await fetch(N + '/api/admin/session')).json();
      ok(ses.stockage === 'memoire', 'sans Redis, le tableau de bord l’annonce', JSON.stringify(ses));
      const rep = await fetch(N + '/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: MOT_DE_PASSE }) });
      const ckNu = (rep.headers.get('set-cookie') || '').match(/kh_admin=[^;]+/)[0];
      const essai = await fetch(N + '/api/admin/catalogue', {
        method: 'PUT', headers: { 'Content-Type': 'application/json', Cookie: ckNu },
        body: JSON.stringify({ produits: { capital: { prix: 1000 } } }),
      });
      const corpsEssai = await essai.json();
      ok(essai.status === 409 && /Upstash/.test(corpsEssai.error || ''),
        'sans Redis, publier un prix est refusé avec le mode d’emploi', essai.status + ' ' + (corpsEssai.error || '').slice(0, 60));
      const lecture = await (await fetch(N + '/api/config')).json();
      ok(lecture.produits.capital.prix === 7990, 'les prix livrés restent affichés quand la base manque', String(lecture.produits.capital.prix));
    } finally {
      nu.kill();
    }
  } finally {
    srv.kill();
    base.serveur.close();
    try { fs.rmSync(journal, { recursive: true, force: true }); } catch (e) {}
  }

  console.log('');
  if (fails.length) {
    console.log('check-admin.js : ' + fails.length + ' échec(s) sur ' + (pass + fails.length));
    fails.forEach((f) => console.log('   · ' + f));
    process.exit(1);
  }
  console.log('check-admin.js : tableau de bord vérifié (' + pass + ' contrôles)');
  process.exit(0);
}

main().catch((e) => { console.error('check-admin.js : ' + e.message); process.exit(1); });
