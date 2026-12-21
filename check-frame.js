// Porte n°6 : la fenêtre a EXACTEMENT la taille et la position de celle de Contact.
// C'est le repère du client — 1080 × 484 sur ordinateur, 351 × 320 sur téléphone —
// et il doit valoir pour toutes les pages à scène, à toutes les largeurs.
const { chromium } = require('playwright');

const ref = 'index.html?page=contact';
const pages = ['index.html?page=boutique', 'index.html?page=aide', 'index.html?page=apropos'];
const widths = [1440, 1024, 768, 560, 390];
const base = 'http://localhost:3000/';

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  let fails = 0;
  const box = (page) => page.evaluate(() => {
    const d = document.querySelector('.ct-device');
    const a = document.querySelector('.app-body') || document.querySelector('.ct-app') || document.querySelector('.s2-app');
    const h = document.querySelector('.ct-hero');
    const r = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.top + scrollY), Math.round(b.width), Math.round(b.height)]; };
    return { hero: h ? Math.round(h.getBoundingClientRect().height) : 0, dev: r(d), app: a ? Math.round(a.getBoundingClientRect().height) : 0 };
  });

  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.route('**://*.googletagmanager.com/**', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' })); // GA neutralisé : aucun octet ne part, aucune erreur console
    await page.route('**://*.google-analytics.com/**', r => r.fulfill({ status: 204, body: '' }));
    await page.goto(base + ref, { waitUntil: 'load' });
    await page.waitForTimeout(250);
    const target = await box(page);
    for (const route of pages) {
      await page.goto(base + route, { waitUntil: 'load' });
      await page.waitForTimeout(250);
      const got = await box(page);
      const same = got.hero === target.hero && got.app === target.app &&
        got.dev[0] === target.dev[0] && got.dev[1] === target.dev[1] && got.dev[2] === target.dev[2];
      if (!same) fails++;
      console.log(width, route,
        'fenêtre ' + got.dev.join('×').replace('×' + got.dev[0], '') + ' h=' + got.dev[2],
        'app=' + got.app, 'hero=' + got.hero,
        same ? 'ok' : 'PROBLEME (référence ' + JSON.stringify(target) + ', obtenu ' + JSON.stringify(got) + ')');
    }
    await page.close();
  }
  await browser.close();
  console.log(fails ? 'ECHECS: ' + fails : 'TOUT EST OK');
})();
