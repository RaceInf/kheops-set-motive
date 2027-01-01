const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await m.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' });
  await m.waitForTimeout(1200);
  await m.screenshot({ path: 'captures/v201/m1.png' });
  for (const [id, nom] of [['roles','m2'],['work','m3'],['methode','m4'],['questions','m5'],['ecrire','m6']]) {
    await m.evaluate((x) => document.getElementById(x).scrollIntoView(), id);
    await m.waitForTimeout(900);
    await m.screenshot({ path: 'captures/v201/' + nom + '.png' });
  }
  await m.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await m.waitForTimeout(900);
  await m.screenshot({ path: 'captures/v201/m7.png' });
  const deb = await m.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const entete = await m.evaluate(() => { const h = document.querySelector('.site-header').getBoundingClientRect(); return [Math.round(h.height), Math.round(h.bottom)]; });
  console.log('débordement', deb, '· en-tête', entete);
  await b.close();
})();
