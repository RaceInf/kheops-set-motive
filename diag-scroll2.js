const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(600);
  await p.evaluate(() => window.scrollTo(0, 2200));
  await p.waitForTimeout(300);
  console.log('avant rechargement', await p.evaluate(() => ({ y: Math.round(scrollY), rest: history.scrollRestoration })));
  await p.reload({ waitUntil: 'load' });
  for (const t of [0, 150, 500, 1200]) { await p.waitForTimeout(t); console.log('après ' + t, await p.evaluate(() => Math.round(scrollY))); }
  await b.close();
})();
