const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://application-microsite-template-v1.21st.app/', { waitUntil: 'load' });
  await p.waitForTimeout(2500);
  // on parcourt toute la page pour déclencher les dessins
  for (let y = 0; y < 20000; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
  await p.waitForTimeout(1500);
  const r = await p.evaluate(() => {
    const par = {};
    document.querySelectorAll('section, footer').forEach((sec) => {
      const nom = sec.id || 'pied';
      const paths = [...sec.querySelectorAll('svg path, svg polyline, svg line, svg circle, svg rect')];
      const dessines = paths.filter(x => (x.getAttribute('stroke-dasharray') || '') !== '');
      par[nom] = {
        total: paths.length, dessines: dessines.length,
        ex: dessines.slice(0, 3).map(x => ({
          d: (x.getAttribute('stroke-dasharray') || '').slice(0, 10),
          o: (x.getAttribute('stroke-dashoffset') || '').slice(0, 8),
          tr: (getComputedStyle(x).transitionDelay || '')
        }))
      };
    });
    return { par, attr: [...document.querySelectorAll('[data-draw-icons]')].map(e => e.className || e.tagName).slice(0, 5) };
  });
  console.log(JSON.stringify(r, null, 1).slice(0, 2500));
  await b.close();
})();
