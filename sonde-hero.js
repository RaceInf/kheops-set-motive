const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://application-microsite-template-v1.21st.app/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(3000);
  const info = await p.evaluate(() => {
    const s = document.querySelector('#top');
    const c = getComputedStyle(s);
    return { hauteur: s.offsetHeight, sticky: c.position, top: s.getBoundingClientRect().top + scrollY,
             hero: document.querySelector('.hero') ? getComputedStyle(document.querySelector('.hero')).position : null,
             html: s.className };
  });
  console.log('section #top :', JSON.stringify(info));

  const lire = () => {
    const g = (sel) => {
      const e = document.querySelector(sel);
      if (!e) return null;
      const c = getComputedStyle(e);
      return { op: +Number(c.opacity).toFixed(2), tr: c.transform === 'none' ? '-' : c.transform,
               sc: c.scale, tl: c.translate, fl: c.filter, pos: c.position, y: Math.round(e.getBoundingClientRect().top) };
    };
    return { inner: g('.hero__inner'), stmt: g('.intro-statement'), eyebrow: g('.eyebrow'),
             facts: g('.hero__facts'), h1: g('.intro-statement h1, .hero h1') };
  };
  for (const y of [0, 150, 300, 450, 600, 750, 900]) {
    await p.evaluate((y) => window.scrollTo(0, y), y);
    await p.waitForTimeout(500);
    const r = await p.evaluate(lire);
    console.log(y, JSON.stringify(r));
  }
  await b.close();
})();
