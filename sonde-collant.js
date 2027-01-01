const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  for (const y of [0, 300, 600, 900, 1200]) {
    await p.evaluate((y) => window.scrollTo(0, y), y);
    await p.waitForTimeout(400);
    console.log(y, JSON.stringify(await p.evaluate(() => {
      const h = document.querySelector('#top'), r = document.querySelector('#roles');
      return {
        heroPos: getComputedStyle(h).position,
        heroTop: Math.round(h.getBoundingClientRect().top),
        rolesTop: Math.round(r.getBoundingClientRect().top),
        rolesZ: getComputedStyle(r).zIndex,
        debord: document.documentElement.scrollWidth - innerWidth
      };
    })));
  }
  await p.screenshot({ path: 'captures/v201/collant-600.png' });
  await b.close();
})();
