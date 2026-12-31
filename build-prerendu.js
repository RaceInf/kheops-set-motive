'use strict';
/* build-prerendu.js — le pré-rendu des pages.

   Pourquoi : le contenu du site est fabriqué par JavaScript. Googlebot sait
   l'exécuter, mais les robots des modèles de langage (GPTBot, ClaudeBot,
   PerplexityBot…) NON : ils reçoivent une page presque vide. On fabrique donc,
   à la construction, le HTML complet de chaque page — puis le JavaScript prend
   le relais dans le navigateur (mêmes interactions qu'avant).

   Sortie : prerendu/<page>.html
     accueil.html · boutique.html · livre-capital.html · livre-code.html
     livre-protocole.html · aide.html · communaute.html · apropos.html
     contact.html · legal.html

   Usage : node build-prerendu.js
*/

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const net = require('net');
const { chromium } = require('playwright');

const root = __dirname;
const SORTIE = path.join(root, 'prerendu');

const PAGES = [
  ['accueil', '/'],
  ['boutique', '/boutique'],
  ['livre-capital', '/livre/capital'],
  ['livre-code', '/livre/code'],
  ['livre-protocole', '/livre/protocole'],
  ['aide', '/aide'],
  ['communaute', '/communaute'],
  ['apropos', '/apropos'],
  ['contact', '/contact'],
  ['legal', '/legal'],
];

function portLibre(depart) {
  return new Promise((resoudre) => {
    const essai = (p) => {
      const s = net.createServer();
      s.once('error', () => essai(p + 1));
      s.once('listening', () => s.close(() => resoudre(p)));
      s.listen(p, '127.0.0.1');
    };
    essai(depart);
  });
}

(async () => {
  fs.mkdirSync(SORTIE, { recursive: true });
  const PORT = await portLibre(4271);
  const srv = spawn(process.execPath, [path.join(root, 'tools/server.js')], {
    env: { ...process.env, PORT: String(PORT), ADMIN_PASSWORD: 'prerendu' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const base = 'http://127.0.0.1:' + PORT;

  const pret = async () => {
    for (let i = 0; i < 120; i++) {
      try { const r = await fetch(base + '/'); if (r.status < 500) return true; } catch { /* pas encore */ }
      await new Promise((r) => setTimeout(r, 250));
    }
    return false;
  };
  if (!(await pret())) { srv.kill(); throw new Error('le serveur n’a pas répondu'); }

  const nav = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await nav.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();

  let total = 0;
  for (const [nom, chemin] of PAGES) {
    await page.goto(base + chemin, { waitUntil: 'networkidle' });
    /* les polices, les images et les animations d'entrée doivent être posées :
       un HTML pré-rendu à moitié animé afficherait des blocs invisibles */
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);

    let html = await page.evaluate(() => '<!doctype html>' + document.documentElement.outerHTML);

    /* les adresses locales deviennent absolues : la page pré-rendue vit dans
       /prerendu/, elle doit retrouver /assets/… et /style.css */
    html = html
      .replace(/(src|href)="\.?\/?assets\//g, '$1="/assets/')
      .replace(/(src|href)="style\.css/g, '$1="/style.css')
      .replace(/(src|href)="covers\.js/g, '$1="/assets/js/covers.js')
      .replace(/(src|href)="app\.js/g, '$1="/assets/js/app.js')
      .replace(/(src|href)="ga\.js/g, '$1="/assets/js/ga.js');

    /* le script de Google a été ajouté au document par la visite de contrôle :
       il ne doit PAS figer dans le HTML, sinon le refus de mesure ne marcherait
       plus et chaque page compterait deux fois */
    html = html
      .replace(/<script[^>]*googletagmanager\.com[^>]*><\/script>/g, '')
      .replace(/<div id="kh-bandeau"[\s\S]*?<\/div><\/div>/g, '')
      .replace(/<style>#kh-bandeau[\s\S]*?<\/style>/g, '');

    /* l'état d'interface laissé par la visite de contrôle ne doit pas être figé */
    html = html
      .replace(/\sdata-open="[^"]*"/g, '')
      .replace(/class="([^"]*)\bmenu-open\b([^"]*)"/g, (m, a, b) => 'class="' + (a + b).trim() + '"')
      .replace(/<html([^>]*)\bclass="([^"]*)"/g, (m, attrs, cl) => {
        const propre = cl.split(/\s+/).filter((c) => c && c !== 'menu-locked').join(' ');
        return '<html' + attrs + (propre ? 'class="' + propre + '"' : '');
      });

    const fichier = path.join(SORTIE, nom + '.html');
    fs.writeFileSync(fichier, html);
    total += 1;
    console.log('  · ' + nom.padEnd(16) + (html.length / 1024).toFixed(0).padStart(4) + ' Ko  ' + chemin);
  }

  await nav.close();
  srv.kill();
  console.log('pré-rendu : ' + total + ' pages écrites dans prerendu/');
})().catch((e) => { console.error('build-prerendu.js : ' + e.message); process.exit(1); });
