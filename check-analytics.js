'use strict';
/* check-analytics.js — porte n°8 : Google Analytics 4 (G-TNY1XY2XXW).
   Aucune requête ne part vers Google : le script gtag est bloqué, on inspecte
   la file `dataLayer` que la page a réellement remplie. C'est exactement ce que
   GA enverrait s'il était joignable. */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

const ID = 'G-TNY1XY2XXW';
const PORT = 4193;
const root = __dirname;
const prerendues = ['accueil', 'livre-capital', 'livre-code', 'livre-protocole', 'commande', 'legal']
  .map((n) => path.join(__dirname, 'prerendu', n + '.html'));

let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}

/* la file dataLayer remise en tableaux simples */
const readLayer = () => (window.dataLayer || []).map((x) => {
  try { return Array.prototype.slice.call(x).map((v) => (typeof v === 'object' && v ? JSON.parse(JSON.stringify(v)) : v)); }
  catch { return ['(illisible)']; }
});

async function main() {
  /* ---------- 1. la balise est dans le HTML ---------- */
  /* v99 : le code de mesure vit dans assets/js/ga.js (plus un seul script en
     ligne dans la page, condition d'une politique de sécurité stricte).
     On lit donc les deux fichiers comme un seul document. */
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8') + '\n' +
    fs.readFileSync(path.join(root, 'assets/js/ga.js'), 'utf8');
  ok(html.includes('https://www.googletagmanager.com/gtag/js?id=' + ID), 'gtag.js demandé à Google avec le bon identifiant');
  ok(/s\.async=true/.test(html), 'gtag.js chargé en asynchrone (le site n\'attend pas Google)');
  ok(!/<script async src="https:\/\/www\.googletagmanager/.test(html), 'le script est injecté par le site : ?ga=0 peut l\'empêcher complètement');
  ok((html.match(new RegExp(ID, 'g')) || []).length >= 2, 'identifiant présent dans le script ET dans la configuration');
  ok(html.includes("gtag('config','" + ID + "'"), 'configuration du flux de données');
  ok(html.includes('send_page_view:false'), 'pageview automatique désactivé (une seule vue par page)');
  ok(html.includes('allow_ad_personalization_signals:false'), 'aucune personnalisation publicitaire');
  ok(!/googletagmanager[^"]*G-/.test(html.replace(/G-TNY1XY2XXW/g, 'X')), 'aucun autre identifiant de mesure');

  /* ---------- 2. les pages pré-rendues ---------- */
  /* le pré-rendu ne fige pas le script de Google (sinon ?ga=0 ne marcherait
     plus) : il porte le fichier ga.js, qui décide au chargement. */
  const sansGaJs = prerendues.filter((f) => !fs.existsSync(f) || !fs.readFileSync(f, 'utf8').includes('/assets/js/ga.js'));
  ok(sansGaJs.length === 0, 'les ' + prerendues.length + ' pages pré-rendues chargent ga.js', sansGaJs.map((f) => path.basename(f)).join(', '));
  const gelees = prerendues.filter((f) => fs.existsSync(f) && /googletagmanager\.com\/gtag/.test(fs.readFileSync(f, 'utf8')));
  ok(gelees.length === 0, 'aucune page pré-rendue ne fige le script de Google', gelees.map((f) => path.basename(f)).join(', '));

  /* ---------- 3. ce que la page envoie vraiment ---------- */
  const logDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kheops-ga-'));
  const srv = spawn(process.execPath, [path.join(root, 'tools/server.js')], {
    env: Object.assign({}, process.env, { PORT: String(PORT), CHARIOW_LOG_DIR: logDir }),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('le serveur ne démarre pas')), 10000);
    srv.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) { clearTimeout(t); resolve(); } });
  });

  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    /* aucun octet ne part vers Google : la mesure est vérifiée hors ligne */
    await page.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await page.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
    page.on('pageerror', (e) => errors.push(String(e)));

    async function visit(q) {
      await page.goto('http://127.0.0.1:' + PORT + q, { waitUntil: 'load' });
      await page.waitForTimeout(450);
      return page.evaluate(readLayer);
    }

    let layer = await visit('/?v=200');
    const events = (l) => l.filter((e) => e[0] === 'event' && e[1] === 'page_view');
    const cfg = layer.find((e) => e[0] === 'config');
    ok(!!layer.find((e) => e[0] === 'js'), 'gtag initialisé (js)');
    ok(!!cfg && cfg[1] === ID, 'flux configuré sur ' + ID);
    ok(!!cfg && cfg[2] && cfg[2].debug_mode === true, 'mode debug actif en local (DebugView)');
    const first = events(layer)[0];
    ok(events(layer).length === 1, 'exactement une vue d\'accueil (pas de double comptage)', String(events(layer).length));
    ok(!!first && first[2].page_path === '/' && /Kheops Set/.test(first[2].page_title), 'accueil : chemin / et titre de la marque',
      first ? JSON.stringify(first[2]) : 'aucun événement');
    ok(!!first && /^http:\/\/127\.0\.0\.1:4193\//.test(first[2].page_location), 'page_location absolue');

    layer = await visit('/livre/capital?ga=0&v=200');
    let ev = events(layer);
    ok(ev.length === 0, '?ga=0 coupe la mesure');
    layer = await visit('/livre/capital?v=200');
    ev = events(layer);
    ok(ev.length === 1 && ev[0][2].page_path === '/livre/capital', 'fiche : /livre/capital',
      ev[0] ? JSON.stringify(ev[0][2]) : 'aucun');
    ok(ev.length === 1 && /Capital/.test(ev[0][2].page_title || ''), 'fiche : titre du guide dans le rapport');

    layer = await visit('/commande?id=code&v=200&etat=retour');
    ev = events(layer);
    ok(ev.length === 1 && ev[0][2].page_path === '/commande', 'commande : /commande (les paramètres techniques ne polluent pas les rapports)',
      ev[0] ? JSON.stringify(ev[0][2]) : 'aucun');
    ok(ev.length === 1 && /Commande/.test(ev[0][2].page_title || ''), 'commande : la page est nommée dans le rapport');

    layer = await visit('/legal?v=200');
    ev = events(layer);
    ok(ev.length === 1 && ev[0][2].page_path === '/legal', 'mentions : /legal');

    /* opt-out : rien n'est configuré du tout */
    layer = await visit('/?ga=0');
    ok(events(layer).length === 0, '?ga=0 coupe la mesure (accueil)');
    ok(!layer.find((e) => e[0] === 'config'), '?ga=0 ne configure même pas le flux');

    /* rien de nominatif dans ce qui part */
    await visit('/commande?id=capital&v=200');
    const all = JSON.stringify(await page.evaluate(readLayer));
    ok(!/@/.test(all) && !/mail/i.test(all) && !/first_name|last_name/i.test(all),
      'aucun email, aucun nom dans les données envoyées à Google');

    /* le site fonctionne même si Google est injoignable */
    const bodyOk = await page.evaluate(() => !!(document.querySelector('main') && document.querySelector('main').textContent.trim().length > 200));
    ok(bodyOk, 'la page s\'affiche entièrement quand gtag est bloqué');
    ok(errors.length === 0, 'aucune erreur JavaScript', errors.slice(0, 2).join(' | '));
  } finally {
    await browser.close();
    srv.kill();
    fs.rmSync(logDir, { recursive: true, force: true });
  }

  console.log('');
  if (fails.length) {
    console.log('check-analytics.js : ' + fails.length + ' échec(s) sur ' + (pass + fails.length));
    fails.forEach((f) => console.log('   · ' + f));
    process.exit(1);
  }
  console.log('check-analytics.js : Google Analytics vérifié (' + pass + ' contrôles)');
  process.exit(0);
}

main().catch((e) => { console.error('check-analytics.js : ' + e.message); process.exit(1); });
