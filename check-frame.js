// Porte n°6 : la fenêtre est la même partout — en-tête et pied de page ont
// EXACTEMENT la même hauteur et la même position sur toutes les pages, à
// toutes les largeurs. C'est le cadre du site : il ne bouge pas d'une page à
// l'autre, sinon le lecteur voit la page sauter.
const { chromium } = require('playwright');

const ref = '/';
const pages = ['/livre/capital', '/livre/code', '/livre/protocole', '/commande?id=capital', '/legal'];
const widths = [1440, 1024, 768, 560, 390];
const base = 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  let fails = 0;
  const box = (page) => page.evaluate(() => {
    const entete = document.querySelector('.site-header');
    const pied = document.querySelector('.closing');
    const r = (e) => {
      const b = e.getBoundingClientRect();
      return [Math.round(b.top + scrollY), Math.round(b.left + scrollX), Math.round(b.width), Math.round(b.height)];
    };
    return {
      entete: r(entete),
      piedLargeur: Math.round(pied.getBoundingClientRect().width),
      marque: Math.round(document.querySelector('.site-header .wordmark').getBoundingClientRect().height),
      nav: document.querySelectorAll('.site-header nav a').length,
      liensPied: document.querySelectorAll('.closing a').length,
    };
  });

  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('**://*.googletagmanager.com/**', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' })); // GA neutralisé : aucun octet ne part
    await page.route('**://*.google-analytics.com/**', r => r.fulfill({ status: 204, body: '' }));
    await page.goto(base + ref, { waitUntil: 'load' });
    await page.waitForTimeout(250);
    const target = await box(page);
    for (const route of pages) {
      await page.goto(base + route, { waitUntil: 'load' });
      await page.waitForTimeout(250);
      const got = await box(page);
      const same = JSON.stringify(got) === JSON.stringify(target);
      if (!same) fails++;
      console.log(width, route,
        'en-tête ' + got.entete[3] + 'px h=' + got.entete[3],
        'pied ' + got.piedLargeur, 'marque ' + got.marque, 'nav ' + got.nav + '/' + got.liensPied,
        same ? 'ok' : 'PROBLEME (référence ' + JSON.stringify(target) + ', obtenu ' + JSON.stringify(got) + ')');
    }
    await page.close();
  }
  await browser.close();
  console.log(fails ? 'ECHECS: ' + fails : 'TOUT EST OK');
})();
