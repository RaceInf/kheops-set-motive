const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://application-microsite-template-v1.21st.app/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  const r = await p.evaluate(() => {
    const q = (s) => !!document.querySelector(s);
    const detail = (s) => {
      const e = document.querySelector(s);
      if (!e) return null;
      const c = getComputedStyle(e);
      return { op: c.opacity, tr: c.transform, tl: c.translate, fl: c.filter,
               cls: e.className, parent: e.parentElement.className,
               anim: c.animationName, variable: c.getPropertyValue('--reveal-y') };
    };
    return {
      ids: [...document.querySelectorAll('section')].map(s => s.id),
      why: q('#why'), pourquoi: q('#pourquoi'),
      obsWhy: detail('#why .observation'),
      obsPourquoi: detail('#pourquoi .observation'),
      reveal90: [...document.querySelectorAll('.reveal')].map(e => {
        const c = getComputedStyle(e);
        return { cls: e.className.slice(0, 40), tr: c.transform.slice(0, 30), op: c.opacity };
      }).slice(0, 40)
    };
  });
  console.log(JSON.stringify(r, null, 1).slice(0, 3000));
  await b.close();
})();
