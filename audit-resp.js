'use strict';
/* audit-resp.js — photographie le tableau de bord à quatre largeurs et signale
   ce qui ne tient pas : débordement horizontal, tableaux trop larges, cartes
   écrasées, menu hors écran. Sert à corriger le responsive pour de vrai. */

const { spawn } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { chromium } = require('playwright');
const fakeRedis = require('./tools/fake-redis');

const MOT = 'audit-resp';
const PORT = 4377;
const SORTIE = path.join(__dirname, 'captures-resp');
const LARGEURS = [1440, 1280, 1024, 834, 768, 390];
const PAGES = ['', 'messages', 'clients', 'prix', 'ventes', 'tableau-donnees', 'factures', 'reglages', 'integrations', 'graphiques/barres'];

(async () => {
  fs.mkdirSync(SORTIE, { recursive: true });
  const base = fakeRedis();
  await base.ecoute();
  const journal = path.join(os.tmpdir(), 'audit-resp-' + Date.now());
  const srv = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], {
    env: Object.assign({}, process.env, {
      PORT: String(PORT),
      KV_REST_API_URL: 'http://127.0.0.1:' + base.port(),
      KV_REST_API_TOKEN: 't',
      ADMIN_PASSWORD: MOT,
      CHARIOW_LOG_DIR: journal,
    }),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((r, j) => {
    srv.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) r(); });
    setTimeout(() => j(new Error('démarrage')), 15000);
  });
  const B = 'http://127.0.0.1:' + PORT;

  const personnes = [
    ['Awa', 'Diallo', 'awa.diallo@exemple.com', '690112233', 'CM', 'capital'],
    ['Serge', 'Mbarga', 'serge.mbarga@exemple.com', '677445566', 'CM', 'code'],
    ['Fatou', 'Ndiaye', 'fatou.ndiaye@exemple.com', '771234567', 'SN', 'capital'],
    ['Koffi', 'Yao', 'koffi.yao@exemple.com', '0712345678', 'CI', 'protocole'],
    ['Léa', 'Tchoumi', 'lea.tchoumi@exemple.com', '655778899', 'CM', 'code'],
    ['Marc', 'Ekwalla', 'marc.ekwalla@exemple.com', '699334455', 'CM', 'capital'],
    ['Aïcha', 'Bello', 'aicha.bello@exemple.com', '655112233', 'CM', 'code'],
    ['Paul', 'Nkodo', 'paul.nkodo@exemple.com', '677889900', 'CM', 'capital'],
    ['Nadia', 'Sow', 'nadia.sow@exemple.com', '781234567', 'SN', 'protocole'],
    ['Eric', 'Fotso', 'eric.fotso@exemple.com', '690556677', 'CM', 'capital'],
    ['Chantal', 'Manga', 'chantal.manga@exemple.com', '691223344', 'CM', 'capital']
  ];
  for (const [prenom, nom, email, tel, pays, produit] of personnes) {
    await fetch(B + '/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ product: produit, first_name: prenom, last_name: nom, email, phone: tel, country_code: pays }) });
  }
  const pages = ['/', '/boutique', '/livre/capital', '/aide'];
  for (let i = 0; i < 40; i++) {
    await fetch(B + '/api/hit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page: pages[i % 4], source: i % 2 ? 'google.com' : 'direct', appareil: 'mobile', session: 's' + (i % 12) }) });
  }
  await fetch(B + '/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nom: 'Awa Diallo', mail: 'awa.diallo@exemple.com', sujet: 'Avant d’acheter', msg: 'Est-ce que le guide se lit bien sur un téléphone ?' }) });

  const navigateur = await chromium.launch({ args: ['--no-sandbox'] });
  const soucis = [];

  for (const largeur of LARGEURS) {
    const ctx = await navigateur.newContext({
      viewport: { width: largeur, height: largeur < 700 ? 844 : 900 },
      deviceScaleFactor: 1,
      isMobile: largeur < 700,
      hasTouch: largeur < 700,
    });
    const page = await ctx.newPage();
    await page.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await page.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
    await page.goto(B + '/admin', { waitUntil: 'load' });
    await page.waitForSelector('#porte-mdp');
    await page.fill('#porte-mdp', MOT);
    await page.evaluate(() => document.querySelector('[data-faire="entrer"]').click());
    await page.waitForSelector('.menu .lien');
    await page.waitForTimeout(900);

    for (const route of PAGES) {
      await page.goto(B + '/admin#/' + route, { waitUntil: 'load' });
      await page.reload({ waitUntil: 'load' });
      await page.waitForTimeout(700);
      const info = await page.evaluate(() => {
        const vw = innerWidth;
        const debord = document.documentElement.scrollWidth - vw;
        const trop = [];
        document.querySelectorAll('#vue *, .entete *').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width > 0 && (r.right > vw + 2 || r.left < -2)) {
            const cls = (el.className && String(el.className).split(' ').slice(0, 2).join('.')) || el.tagName.toLowerCase();
            trop.push(cls + ' ' + Math.round(r.left) + '→' + Math.round(r.right));
          }
        });
        const tableaux = Array.from(document.querySelectorAll('table')).map((t) => Math.round(t.getBoundingClientRect().width));
        return { debord, trop: trop.slice(0, 6), tableaux, h: document.documentElement.scrollHeight };
      });
      const nom = (route || 'ensemble').replace(/\//g, '-');
      await page.screenshot({ path: path.join(SORTIE, largeur + '-' + nom + '.png'), fullPage: false });
      if (info.debord > 1 || info.trop.length) {
        soucis.push(largeur + ' ' + (route || 'ensemble') + ' : débord ' + info.debord + ' | ' + info.trop.join(' · '));
      }
      if (largeur <= 834 && info.tableaux.some((w) => w > largeur)) soucis.push(largeur + ' ' + (route || 'ensemble') + ' : tableau trop large ' + info.tableaux.join(','));
    }
    await ctx.close();
  }

  await navigateur.close();
  srv.kill(); base.ferme();
  try { fs.rmSync(journal, { recursive: true, force: true }); } catch (e) {}
  console.log('\n' + (soucis.length ? soucis.length + ' souci(s) :' : 'aucun débordement détecté'));
  soucis.forEach((s) => console.log(' · ' + s));
  console.log('captures-resp/ : ' + fs.readdirSync(SORTIE).length + ' images');
  process.exit(0);
})().catch((e) => { console.error('audit : ' + e.message); process.exit(1); });
