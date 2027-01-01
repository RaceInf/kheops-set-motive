const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(500);
  await p.evaluate(() => window.scrollTo(0, 2200));
  await p.waitForTimeout(300);
  await p.reload({ waitUntil: 'commit' });
  for (let i = 0; i < 10; i++) {
    await p.waitForTimeout(200);
    console.log(i * 200, await p.evaluate(() => ({ y: Math.round(scrollY), rest: history.scrollRestoration, h: document.documentElement.scrollHeight })));
  }
  await b.close();
})();
