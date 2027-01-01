const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(500);
  console.log(await p.evaluate(() => ({
    haut: typeof window.haut,
    animer: typeof window.animer,
    restauration: history.scrollRestoration,
    gsap: typeof window.gsap
  })));
  await b.close();
})();
