const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(1200);
  const top = await p.evaluate(() => document.querySelector('#roles').getBoundingClientRect().top + scrollY);
  console.log('#roles : top=' + Math.round(top) + ' hauteur=' + await p.evaluate(() => document.querySelector('#roles').offsetHeight));
  for (const dy of [-300, 0, 300, 600]) {
    await p.evaluate((y) => window.scrollTo(0, y), top + dy);
    await p.waitForTimeout(500);
    console.log('top' + (dy >= 0 ? '+' : '') + dy, JSON.stringify(await p.evaluate(() => {
      const h = document.querySelector('#top');
      return { heroY: Math.round(h.getBoundingClientRect().top), heroOp: +Number(getComputedStyle(document.querySelector('.hero__inner')).opacity).toFixed(2),
               rolesY: Math.round(document.querySelector('#roles').getBoundingClientRect().top) };
    })));
  }
  await p.screenshot({ path: 'captures/v201/roles-recouvre.png' });
  await b.close();
})();
