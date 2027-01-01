const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  for (const w of [1440, 1920]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto('http://127.0.0.1:4300/', { waitUntil: 'networkidle' });
    await p.waitForTimeout(1200);
    const m = await p.evaluate(() => ({
      vw: innerWidth,
      doc: document.documentElement.scrollWidth,
      body: document.body.clientWidth,
      h1: document.querySelector('h1') ? getComputedStyle(document.querySelector('h1')).fontSize : null,
      hero: document.querySelector('.hero') ? Math.round(document.querySelector('.hero').getBoundingClientRect().width) : null
    }));
    console.log(w, JSON.stringify(m));
    await p.screenshot({ path: 'captures/v201/plein-' + w + '.png' });
    await p.close();
  }
  await b.close();
})();
