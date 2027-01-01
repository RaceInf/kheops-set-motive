// Porte n°4 : rendu, débordement, erreurs JS — la page unique et les quatre
// autres sortes de pages, à trois largeurs. Aucun débordement horizontal,
// aucune erreur JavaScript, aucun émoji à la place d'une icône.
const { chromium } = require('playwright');

const routes = [
  '/',
  '/livre/capital',
  '/livre/code',
  '/livre/protocole',
  '/commande?id=code',
  '/legal',
  '/nimportequoi',
];

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  let failures = 0;
  for (const width of [1440, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('**://*.googletagmanager.com/**', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' })); // GA neutralisé : aucun octet ne part, aucune erreur console
    await page.route('**://*.google-analytics.com/**', r => r.fulfill({ status: 204, body: '' }));
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      // la page 404 répond 404 : c'est voulu, ce n'est pas une erreur de script
      if (m.type() === 'error' && !/status of 404/.test(m.text())) errors.push(m.text());
    });
    for (const route of routes) {
      await page.goto('http://localhost:3000' + route, { waitUntil: 'networkidle' });
      await page.waitForTimeout(150);
      const info = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        h1: document.querySelectorAll('h1').length,
        titre: document.title,
        sections: document.querySelectorAll('main section').length,
        vide: document.querySelector('main').innerText.trim().length < 40,
        emoji: [...document.querySelectorAll('body *')]
          .filter((el) => el.children.length === 0 && /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/u.test(el.textContent))
          .map((el) => el.textContent.trim().slice(0, 30)),
      }));
      const bad = info.overflow > 1 || info.emoji.length || info.vide || info.h1 !== 1;
      if (bad) failures++;
      console.log(width, route, JSON.stringify(info), bad ? 'PROBLEME' : 'ok');
    }
    if (errors.length) { failures++; console.log(width, 'ERREURS JS', errors); }
    await page.close();
  }
  await browser.close();
  console.log(failures ? 'ECHECS: ' + failures : 'TOUT EST OK');
})();
