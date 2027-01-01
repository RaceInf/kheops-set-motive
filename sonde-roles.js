/* Ce que fait vraiment #roles chez le modèle, au défilement. */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://application-microsite-template-v1.21st.app/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);

  const top = await p.evaluate(() => document.querySelector('#roles').getBoundingClientRect().top + scrollY);
  const hauteur = await p.evaluate(() => document.querySelector('#roles').offsetHeight);
  console.log('section #roles : top=' + Math.round(top) + ' hauteur=' + hauteur);

  const lire = () => {
    const arr = (sel) => [...document.querySelectorAll(sel)].map((e) => {
      const c = getComputedStyle(e), r = e.getBoundingClientRect();
      return {
        cls: (e.className || '').toString().replace('reveal is-visible', 'R').trim().slice(0, 34),
        h: Math.round(r.height), w: Math.round(r.width), y: Math.round(r.top),
        op: +Number(c.opacity).toFixed(2),
        tr: c.transform === 'none' ? '-' : c.transform.replace('matrix(', '').replace(')', '').split(',').slice(4).join(',').trim(),
        sc: c.scale,
        cl: c.clipPath.slice(0, 22),
        z: c.zIndex
      };
    });
    return { role: arr('#roles .role'), media: arr('#roles .role__media img'), body: arr('#roles .role__body'),
             slot: arr('#roles .role-slot'), actifs: [...document.querySelectorAll('#roles .role--active')].length };
  };

  for (const dy of [-400, 0, 200, 400, 700, 1000, 1300]) {
    await p.evaluate((y) => window.scrollTo(0, y), top + dy);
    await p.waitForTimeout(650);
    const r = await p.evaluate(lire);
    console.log('--- top' + (dy >= 0 ? '+' : '') + dy, 'actifs=' + r.actifs);
    r.role.forEach((x, i) => console.log('   role' + i, JSON.stringify(x)));
    r.media.forEach((x, i) => console.log('   img' + i, JSON.stringify(x.tr), 'scale=' + x.sc));
  }
  await b.close();
})();
