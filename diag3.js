const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  for (const u of ['/', '/commande?id=capital', '/livre/capital', '/legal']) {
    await p.goto('http://127.0.0.1:4180' + u, { waitUntil: 'networkidle' });
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => {
      const f = document.getElementById('pied');
      const s = getComputedStyle(f);
      return { len: f.innerHTML.length, h: Math.round(f.getBoundingClientRect().height), bg: s.backgroundColor, pos: s.position, bottom: Math.round(f.getBoundingClientRect().bottom), body: document.body.scrollHeight };
    });
    console.log(u, JSON.stringify(r));
  }
  await b.close();
})();
