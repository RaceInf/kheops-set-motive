const { chromium } = require('playwright');

const routes = ['index.html', 'index.html?page=boutique', 'index.html?page=livre&id=capital', 'index.html?page=livre&id=protocole', 'index.html?page=communaute', 'index.html?page=apropos', 'index.html?page=contact', 'index.html?page=commande&id=code', 'index.html?page=legal'];

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  let failures = 0;
  for (const width of [1440, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('**://*.googletagmanager.com/**', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' })); // GA neutralisé : aucun octet ne part, aucune erreur console
    await page.route('**://*.google-analytics.com/**', r => r.fulfill({ status: 204, body: '' }));
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    for (const route of routes) {
      await page.goto('http://localhost:3000/' + route, { waitUntil: 'networkidle' });
      const info = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        svgs: document.querySelectorAll('svg.ic').length,
        emoji: [...document.querySelectorAll('body *')]
          .filter((el) => el.children.length === 0 && /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/u.test(el.textContent))
          .map((el) => el.textContent.trim().slice(0, 30)),
      }));
      const bad = info.overflow > 1 || info.emoji.length;
      if (bad) failures++;
      console.log(width, route, JSON.stringify(info), bad ? 'PROBLEME' : 'ok');
    }
    if (errors.length) { failures++; console.log(width, 'ERREURS JS', errors); }
    await page.close();
  }
  console.log(failures ? 'ECHECS: ' + failures : 'TOUT EST OK');
  await browser.close();
})();
