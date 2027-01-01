const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const errs = [];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => errs.push(String(e)));
  const vues = [
    ['/', 'r-heros', null],
    ['/livre/capital', 'r-fiche', null],
    ['/commande?id=capital', 'r-co', '.co-panneau'],
    ['/legal', 'r-legal', null],
    ['/', 'r-pied', 'footer'],
  ];
  for (const [url, nom, sel] of vues) {
    await p.goto('http://127.0.0.1:4180' + url, { waitUntil: 'networkidle' });
    await p.waitForTimeout(700);
    if (sel) { await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'start' }), sel); await p.waitForTimeout(1000); }
    await p.screenshot({ path: 'captures/v201/' + nom + '.png' });
  }
  // mobile
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  m.on('pageerror', e => errs.push('mobile: ' + String(e)));
  await m.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' });
  await m.waitForTimeout(1200);
  await m.screenshot({ path: 'captures/v201/r-m-heros.png' });
  await m.evaluate(() => document.getElementById('work').scrollIntoView());
  await m.waitForTimeout(900);
  await m.screenshot({ path: 'captures/v201/r-m-guides.png' });
  const debord = await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log('débordement mobile :', debord, '· erreurs', errs.slice(0, 4));
  await b.close();
})();
