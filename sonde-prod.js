const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 100)));
  const lire = async (url, pas) => {
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForTimeout(1800);
    const out = [];
    for (const y of pas) {
      await p.evaluate((y) => window.scrollTo(0, y), y);
      await p.waitForTimeout(400);
      out.push(y + ' → op ' + await p.evaluate(() => +Number(getComputedStyle(document.querySelector('.hero__inner')).opacity).toFixed(2))
        + ' · héros collé à ' + await p.evaluate(() => Math.round(document.querySelector('#top').getBoundingClientRect().top))
        + ' · #roles à ' + await p.evaluate(() => Math.round(document.querySelector('#roles, #work').getBoundingClientRect().top)));
    }
    return out;
  };
  console.log('MODÈLE');
  (await lire('https://application-microsite-template-v1.21st.app/', [0, 300, 600, 900])).forEach(l => console.log('  ' + l));
  console.log('NOUS (production)');
  (await lire('https://kheops-set-seven.vercel.app/', [0, 300, 600, 900])).forEach(l => console.log('  ' + l));
  console.log('erreurs :', errs.slice(0, 2));
  await b.close();
})();
