const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(2000);
  console.log('gsap chargé :', await p.evaluate(() => !!(window.gsap && window.ScrollTrigger)));
  for (const y of [0, 150, 300, 450, 600, 750, 900]) {
    await p.evaluate((y) => window.scrollTo(0, y), y);
    await p.waitForTimeout(450);
    console.log(y, JSON.stringify(await p.evaluate(() => {
      const c = getComputedStyle(document.querySelector('.hero__inner'));
      return { op: +Number(c.opacity).toFixed(2), tr: c.transform };
    })));
  }
  console.log('erreurs :', errs.slice(0, 3));
  await b.close();
})();
