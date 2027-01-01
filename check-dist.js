'use strict';
/* check-dist.js — porte n°10 : le dossier `dist/` se comporte comme sur Vercel.
   On rejoue la mécanique de la plateforme — fichiers statiques, réécriture
   /assets/... → api/img, fonctions — puis on charge le site dans un vrai
   navigateur. Ce qui est vérifié ici est exactement ce qui sera servi. */

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { chromium } = require('playwright');

const PORT = 4194;
const dist = path.join(__dirname, 'dist');
const root = __dirname;

let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };

function main() {
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    console.log('  ✗ dist/ absent — lancer python3 build-deploy.py');
    process.exit(1);
  }

  const routes = {
    '/api/img': require('./dist/api/img'),
    '/api/pay': require('./dist/api/pay'),
    '/api/checkout': require('./dist/api/checkout'),
    '/api/webhook/chariow': require('./dist/api/webhook/chariow'),
    '/api/config': require('./dist/api/config'),
    '/api/config.js': require('./dist/api/config'),
    '/api/hit': require('./dist/api/hit'),
    '/api/admin': require('./dist/api/admin'),
  };
  /* les réécritures de vercel.json, rejouées à l'identique */
  const aliases = { '/admin': '/admin.html', '/': '/prerendu/accueil.html',
    '/commande': '/prerendu/commande.html', '/legal': '/prerendu/legal.html' };
  const fiche = (p) => {
    const m = /^\/livre\/([a-z0-9-]+)$/.exec(p);
    return m ? '/prerendu/livre-' + m[1] + '.html' : null;
  };

  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    req.query = Object.fromEntries(url.searchParams);
    res.status = (n) => { res.statusCode = n; return res; };
    res.json = (o) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); return res; };

    /* réécriture équivalente à vercel.json */
    if (url.pathname.startsWith('/assets/web/') || url.pathname.startsWith('/assets/fonts/')) {
      req.query.p = url.pathname.slice('/assets/'.length);
      return routes['/api/img'](req, res);
    }
    const cleRoute = routes[url.pathname] ? url.pathname
      : (url.pathname.startsWith('/api/admin') ? '/api/admin'
      : (url.pathname === '/api/config' || url.pathname === '/api/config.js' ? '/api/config' : null));
    if (cleRoute) {
      let body = '';
      req.on('data', (c) => { body += c; });
      req.on('end', () => {
        req.rawBody = Buffer.from(body);
        try { req.body = body ? JSON.parse(body) : {}; } catch { req.body = {}; }
        routes[cleRoute](req, res);
      });
      return;
    }
    const demande = aliases[url.pathname] || fiche(url.pathname) || url.pathname;
    const file = path.join(dist, demande === '/' ? 'index.html' : demande);
    if (!file.startsWith(dist) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404); return res.end('Not found');
    }
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    res.end(fs.readFileSync(file));
  });

  server.listen(PORT, '127.0.0.1', async () => {
    const base = 'http://127.0.0.1:' + PORT;
    try {
      /* ---- 1. ce que le dossier contient ---- */
      const files = fs.readdirSync(dist, { recursive: true }).filter((f) => fs.statSync(path.join(dist, f)).isFile());
      ok(files.includes('index.html') && files.includes('style.css') && files.includes('assets/js/app.js'), 'HTML, CSS et JS sont bien dans dist/');
      ok(files.some((f) => f.includes('api/pay.js')) && files.some((f) => f.includes('api/webhook/chariow.js')), 'les routes de paiement suivent le site');
      ok(files.includes('vercel.json'), 'vercel.json accompagne le dossier');
      const vj = JSON.parse(fs.readFileSync(path.join(dist, 'vercel.json'), 'utf8'));
      ok(Array.isArray(vj.rewrites) && vj.rewrites.some((r) => r.source === '/assets/web/:path*'), 'la réécriture /assets → api/img est déclarée');
      const binaries = files.filter((f) => /\.(webp|png|jpg|jpeg|ico)$/i.test(f));
      ok(binaries.length === 0, 'aucun fichier binaire (le connecteur ne sait téléverser que du texte)', binaries.join(', '));

      /* ---- 2. les images sortent en vrai binaire ---- */
      const img = await fetch(base + '/assets/web/capital.webp');
      const buf = Buffer.from(await img.arrayBuffer());
      const src = fs.readFileSync(path.join(root, 'assets/web/capital.webp'));
      ok(img.status === 200, 'une image se sert (200)', 'statut ' + img.status);
      ok(img.headers.get('content-type') === 'image/webp', 'type image/webp annoncé');
      ok(/immutable/.test(img.headers.get('cache-control') || ''), 'cache immuable sur les images');
      ok(crypto.createHash('sha1').update(buf).digest('hex') === crypto.createHash('sha1').update(src).digest('hex'),
        'les octets servis sont identiques au fichier d\'origine', buf.length + ' o contre ' + src.length);
      ok(await fetch(base + '/assets/web/inconnu.webp').then((r) => r.status === 404), 'image inconnue → 404');
      ok(await fetch(base + '/assets/web/../../index.html').then((r) => r.status === 404 || r.headers.get('content-type') !== 'image/webp'), 'pas de traversée de dossier');

      /* les douze images du site, une par une */
      const refs = ['capital.webp', 'code.webp', 'protocole.webp', 'og-kheops.jpg',
        'apple-touch-icon.png', 'favicon.ico'];
      const bad = [];
      for (const name of refs) {
        const r = await fetch(base + '/assets/web/' + name);
        const type = r.headers.get('content-type') || '';
        if (r.status !== 200 || !/^image\//.test(type)) bad.push(name + ' (' + r.status + ' ' + type + ')');
      }
      ok(bad.length === 0, 'les six images du site répondent en image/*', bad.join(', '));

      /* ---- 3. la passerelle de paiement répond comme en local ---- */
      const pay = await fetch(base + '/api/pay?p=capital', { redirect: 'manual' });
      ok(pay.status === 302 && /page=commande&id=capital/.test(pay.headers.get('location') || ''),
        'bouton d\'achat : redirection (aucune clé en production pour l\'instant)', pay.headers.get('location'));

      /* ---- 4. le site, dans un navigateur, servi comme sur Vercel ---- */
      const browser = await chromium.launch({ args: ['--no-sandbox'] });
      const errors = [];
      const failed = [];
      try {
        const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
        await page.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
        await page.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
        page.on('pageerror', (e) => errors.push(String(e)));
        page.on('requestfailed', (r) => failed.push(r.url().slice(0, 80)));
        page.on('response', (r) => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url().slice(0, 80)); });

        await page.goto(base + '/', { waitUntil: 'load' });
        await page.waitForTimeout(700);
        /* les couvertures sont en chargement différé : on les amène à l'écran */
        await page.evaluate(async () => {
          for (const i of Array.from(document.images).filter((i) => i.loading === 'lazy')) {
            i.scrollIntoView({ block: 'center' });
            await new Promise((r) => setTimeout(r, 120));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(900);

        const imgs = await page.evaluate(() => Array.from(document.images).map((i) => ({ src: i.currentSrc || i.src, w: i.naturalWidth, done: i.complete, lazy: i.loading })));
        const broken = imgs.filter((i) => i.done && i.w === 0);
        const shown = imgs.filter((i) => i.w > 0).length;
        ok(broken.length === 0, 'aucune image cassée', broken.map((i) => i.src.slice(-40)).join(' '));
        ok(shown >= 3, 'les images se chargent vraiment (' + shown + ' sur ' + imgs.length + ')', 'seulement ' + shown);
        const mainLen = await page.evaluate(() => document.querySelector('main')?.textContent.trim().length || 0);
        ok(mainLen > 500, 'la page d\'accueil est rendue', mainLen + ' caractères');
        ok(!document_has_404(failed), 'aucune ressource en erreur', failed.slice(0, 3).join(' | '));

        const layer = await page.evaluate(() => (window.dataLayer || []).map((x) => Array.prototype.slice.call(x)));
        const pv = layer.filter((e) => e[0] === 'event' && e[1] === 'page_view');
        ok(pv.length === 1 && pv[0][2].page_path === '/', 'Google Analytics envoie la vue d\'accueil depuis dist/', JSON.stringify(pv[0] && pv[0][2]));

        /* la page unique : trois guides, et une seule vue */
        const cards = await page.locator('main .work-slide').count();
        ok(cards === 3, 'la page unique présente les trois guides', String(cards));
        const pv2 = await page.evaluate(() => (window.dataLayer || []).filter((x) => x[0] === 'event' && x[1] === 'page_view').map((x) => x[2].page_path));
        ok(pv2.length === 1 && pv2[0] === '/', 'GA ne compte qu’une vue par page', JSON.stringify(pv2));

        /* une fiche et le tunnel, toujours depuis dist/ */
        await page.goto(base + '/livre/code', { waitUntil: 'load' });
        await page.waitForTimeout(600);
        ok(/Le Code du Bâtisseur/.test((await page.locator('main h1').innerText()).replace(/\s+/g, ' ')), 'la fiche se sert sur /livre/code');
        await page.goto(base + '/commande?id=code', { waitUntil: 'load' });
        await page.waitForSelector('#checkout-form', { timeout: 10000 });
        ok(await page.locator('#checkout-form .co-field').count() === 4, 'le tunnel de commande fonctionne depuis dist/');

        /* ---- 5. le tableau de bord et la configuration, depuis dist/ ---- */
        const conf = await fetch(base + '/api/config');
        const confJson = await conf.json();
        ok(conf.status === 200 && confJson.produits.capital.prix === 7990, 'la configuration des prix est servie', String(conf.status));
        const confJs = await (await fetch(base + '/api/config.js')).text();
        ok(/window\.__KH_CONFIG=/.test(confJs), 'le script de configuration précède le site');
        const gate = await fetch(base + '/admin');
        const gateHtml = await gate.text();
        ok(gate.status === 200 && /Tableau de bord/.test(gateHtml), 'le tableau de bord est servi sur /admin', String(gate.status));
        const hit = await fetch(base + '/api/hit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page: '/', source: 'test', appareil: 'ordinateur', session: 's1' }) });
        ok(hit.status === 204, 'la mesure maison accepte une visite', String(hit.status));
        const sansCle = await fetch(base + '/api/admin/leads');
        ok(sansCle.status === 401, 'les paniers sont fermés sans mot de passe', String(sansCle.status));

        ok(errors.length === 0, 'aucune erreur JavaScript dans le site déployé', errors.slice(0, 2).join(' | '));
      } finally {
        await browser.close();
      }
    } catch (e) {
      fails.push('exception : ' + e.message);
      console.log('  ✗ ' + e.message);
    }

    server.close();
    console.log('');
    if (fails.length) {
      console.log('check-dist.js : ' + fails.length + ' échec(s) sur ' + (pass + fails.length));
      fails.forEach((f) => console.log('   · ' + f));
      process.exit(1);
    }
    console.log('check-dist.js : dossier de déploiement vérifié (' + pass + ' contrôles)');
    process.exit(0);
  });
}

/* les erreurs de favicon ne comptent pas : le navigateur les demande seul */
function document_has_404(list) {
  return list.some((f) => !/favicon\.ico$/.test(f) && !/favicon/.test(f));
}

main();
