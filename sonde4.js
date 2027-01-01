const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://127.0.0.1:4300/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2000);
  const r = await p.evaluate(() => {
    const par = {};
    document.querySelectorAll('main section, footer').forEach((sec) => {
      const nom = sec.id || 'pied';
      par[nom] = [...sec.querySelectorAll('.reveal')].map(e =>
        (e.className || '').toString().replace('reveal', '').trim() || e.tagName.toLowerCase());
    });
    return {
      par,
      chips: [...document.querySelectorAll('.tool-chip__inner')].map(e => {
        const c = getComputedStyle(e);
        return c.animationName + ' ' + c.animationDuration;
      }),
      dots: [...document.querySelectorAll('.chrono-stop__dot')].map(e => getComputedStyle(e).transform),
      figures: [...document.querySelectorAll('.work-slide')].map(e => getComputedStyle(e).transform)
    };
  });
  for (const [k, v] of Object.entries(r.par)) console.log(k.padEnd(10), v.length, v.join(' · ').slice(0, 110));
  console.log('chips :', r.chips.slice(0, 3));
  console.log('points frise :', r.dots.slice(0, 3));
  console.log('lames :', r.figures);
  await b.close();
})();
