'use strict';
/* check-live.js — vérification du site réellement déployé.
   Usage : node check-live.js https://mon-site.vercel.app

   Contrairement aux autres portes, celle-ci parle à Internet : c'est la preuve
   que la production sert le bon site et que Google Analytics reçoit la visite.
   On n'y touche pas en local ; on la lance après chaque déploiement. */

const { chromium } = require('playwright');

const base = (process.argv[2] || 'https://kheops-set-seven.vercel.app').replace(/\/+$/, '');
const ID = 'G-TNY1XY2XXW';

let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}

async function main() {
  console.log('  site : ' + base + '\n');

  /* ---- 1. le HTML servi ---- */
  const html = await fetch(base + '/').then((r) => r.text());
  const ga = await fetch(base + '/assets/js/ga.js').then((r) => r.text()).catch(() => '');
  ok(/assets\/js\/ga\.js/.test(html) && /G-TNY1XY2XXW/.test(ga), 'la balise Google Analytics est dans la page servie');
  const versionSite = (html.match(/assets.js.app[.]js[?]v=([0-9]+)/) || [])[1] || '';
  ok(Number(versionSite) >= 201, 'la page charge bien la v' + versionSite + ' du script', versionSite || 'absente');
  ok(/style[.]css[?]v=/.test(html), 'la feuille de style est versionnée');
  ok(!/404|Not Found/i.test(html.slice(0, 400)), 'ce n\'est pas une page d\'erreur Vercel');

  /* ---- 2. les fichiers statiques ---- */
  const js = await fetch(base + '/assets/js/app.js');
  const css = await fetch(base + '/style.css');
  ok(js.status === 200 && /gtag\('event',\s*'page_view'/.test(await js.text()), 'le script du site est servi (et contient l\'envoi GA)');
  ok(css.status === 200 && /text\/css/.test(css.headers.get('content-type') || ''), 'la feuille de style est servie');

  const img = await fetch(base + '/assets/web/capital.webp');
  const buf = Buffer.from(await img.arrayBuffer());
  ok(img.status === 200 && img.headers.get('content-type') === 'image/webp' && buf.length > 12000,
    'les images sont servies en vrai webp (' + Math.round(buf.length / 1024) + ' Ko)');
  ok(buf.slice(8, 12).toString() === 'WEBP', 'ce sont de vrais octets webp, pas du HTML');

  /* ---- 3. les fonctions de paiement ---- */
  const pay = await fetch(base + '/api/pay?p=capital', { redirect: 'manual' });
  ok(pay.status === 302 && /page=commande&id=capital/.test(pay.headers.get('location') || ''),
    '/api/pay redirige correctement', 'statut ' + pay.status + ' vers ' + pay.headers.get('location'));
  const payKo = await fetch(base + '/api/pay?p=inconnu', { redirect: 'manual' });
  ok(payKo.status === 302 && /page=commande|\/$/.test(payKo.headers.get('location') || ''), '/api/pay refuse un guide inconnu');
  const hook = await fetch(base + '/api/webhook/chariow', { method: 'POST', body: '{}' });
  ok([401, 503].includes(hook.status), 'le webhook refuse un appel non signé (' + hook.status + ')');

  /* ---- 4. la page, dans un vrai navigateur, avec le vrai Google ---- */
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const errors = [];
  const hits = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('response', (r) => {
      const u = r.url();
      if (u.includes('google-analytics.com/g/collect') || u.includes('googletagmanager.com/gtag/js')) {
        hits.push({ status: r.status(), url: u });
      }
    });

    await page.goto(base + '/', { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    const main = await page.evaluate(() => document.querySelector('main')?.textContent.trim().length || 0);
    ok(main > 500, 'la page d\'accueil est rendue en production', main + ' caractères');
    const title = await page.title();
    ok(/Kheops/i.test(title), 'le titre de la page est le bon', title);

    for (const q of ['/livre/capital', '/livre/code', '/livre/protocole', '/legal', '/commande?id=capital']) {
      await page.goto(base + q, { waitUntil: 'load' });
      await page.waitForTimeout(600);
      const len = await page.evaluate(() => document.querySelector('main')?.textContent.trim().length || 0);
      ok(len > 400, q + ' s\'affiche', len + ' caractères');
    }

    /* les images de la page unique */
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.waitForTimeout(800);
    const imgs = await page.evaluate(() => Array.from(document.images).map((i) => ({ src: i.src, w: i.naturalWidth, done: i.complete })));
    const broken = imgs.filter((i) => i.done && i.w === 0);
    ok(broken.length === 0, 'aucune image cassée en production', broken.map((i) => i.src).join(' '));

    /* le bouton d'achat, depuis la fiche */
    await page.goto(base + '/livre/capital', { waitUntil: 'load' });
    await page.waitForTimeout(600);
    const href = await page.evaluate(() => {
      const a = document.querySelector('main a[href^="/api/pay"], main a[href^="/commande"]');
      return a ? a.getAttribute('href') : null;
    });
    ok(/^\/api\/pay\?p=capital$|^\/commande\?id=capital$/.test(String(href)), 'le bouton d\'achat mène au paiement', String(href));

    /* les pages supprimées redirigent (301) */
    for (const [vieux, cible] of [['/boutique', '/'], ['/aide', '/'], ['/contact', '/']]) {
      const r = await fetch(base + vieux, { redirect: 'manual' });
      ok([301, 308].includes(r.status), vieux + ' redirige vers la page unique (' + r.status + ')');
    }

    /* le vrai Google Analytics : ce que la page a mis dans la file, page par page */
    await page.waitForTimeout(2000);
    const accepted = hits.filter((h) => h.status === 204 || h.status === 200);
    ok(accepted.length >= 1, 'les envois atteignent Google et sont acceptés (' + accepted.length + ' réponses 2xx)');
    ok(hits.some((h) => h.url.includes('gtag/js?id=' + ID)), 'le script gtag du bon flux a été chargé');
    ok(hits.every((h) => h.status < 400), 'aucun envoi rejeté', JSON.stringify(hits.filter((h) => h.status >= 400)));

    const seen = [];
    for (const q of ['/', '/livre/capital', '/commande?id=code', '/legal']) {
      await page.goto(base + q, { waitUntil: 'load' });
      await page.waitForTimeout(700);
      const v = await page.evaluate(() => {
        const l = (window.dataLayer || []).map((x) => Array.prototype.slice.call(x));
        const e = l.filter((x) => x[0] === 'event' && x[1] === 'page_view').pop();
        return e ? { path: e[2].page_path, title: e[2].page_title, tid: l.filter((x) => x[0] === 'config').pop()?.[1] } : null;
      });
      seen.push(v);
    }
    ok(seen.every((v) => v && v.tid === ID), 'chaque page envoie sa vue sur ' + ID, JSON.stringify(seen));
    ok(JSON.stringify(seen.map((v) => v && v.path)) === JSON.stringify(['/', '/livre/capital', '/commande', '/legal']),
      'les chemins envoyés sont lisibles', JSON.stringify(seen.map((v) => v && v.path)));
    ok(seen[1] && /Capital/.test(seen[1].title) && seen[2] && /Commande/.test(seen[2].title),
      'les titres portent le nom du guide', JSON.stringify(seen.map((v) => v && v.title)));

    ok(errors.length === 0, 'aucune erreur JavaScript en production', errors.slice(0, 2).join(' | '));
  } finally {
    await browser.close();
  }

  console.log('');
  if (fails.length) {
    console.log('check-live.js : ' + fails.length + ' échec(s) sur ' + (pass + fails.length));
    fails.forEach((f) => console.log('   · ' + f));
    process.exit(1);
  }
  console.log('check-live.js : production vérifiée (' + pass + ' contrôles)');
  process.exit(0);
}

main().catch((e) => { console.error('check-live.js : ' + e.message); process.exit(1); });
