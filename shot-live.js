const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('https://kheops-set-seven.vercel.app/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2200);
  await p.screenshot({ path: 'captures/v201/live-0.png' });
  let i = 1;
  for (const [sel, nom] of [['#roles','live-1'],['#work','live-2'],['#methode','live-3'],['#outils','live-4'],['#parcours','live-5'],['footer','live-6']]) {
    await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'start' }), sel);
    await p.waitForTimeout(1100);
    await p.screenshot({ path: 'captures/v201/' + nom + '.png' });
    i++;
  }
  const pol = await p.evaluate(() => getComputedStyle(document.querySelector('h1')).fontFamily);
  console.log('police du titre :', pol, '· erreurs', errs.slice(0,3));
  await b.close();
})();
