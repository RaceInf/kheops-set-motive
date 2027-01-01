const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://application-microsite-v1.21st.app'.replace('v1.21st','microsite-template-v1.21st'), { waitUntil: 'networkidle' }).catch(()=>{});
  await p.goto('https://application-microsite-template-v1.21st.app/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2000);
  const info = await p.evaluate(() => {
    const o = document.querySelector('#why .observation');
    const c = getComputedStyle(o);
    return {
      styleAttr: o.getAttribute('style'),
      transition: c.transitionProperty + ' ' + c.transitionDuration + ' ' + c.transitionTimingFunction,
      willChange: c.willChange,
      animations: o.getAnimations().map(a => a.animationName + '/' + (a.constructor.name)),
      feuilles: [...document.styleSheets].map(s => (s.href || 'inline').slice(-40))
    };
  });
  console.log(JSON.stringify(info, null, 1));

  // on descend par paliers et on regarde ce qui bouge
  const relevés = [];
  for (const y of [0, 2000, 4000, 6000, 8000, 10000, 12000, 14000]) {
    await p.evaluate((y) => window.scrollTo(0, y), y);
    await p.waitForTimeout(700);
    relevés.push(await p.evaluate((y) => {
      const o = document.querySelector('#why .observation');
      const c = o ? getComputedStyle(o) : null;
      const w = document.querySelector('.work-slide');
      const cw = w ? getComputedStyle(w) : null;
      const ch = document.querySelector('.tool-chip');
      const cc = ch ? getComputedStyle(ch) : null;
      return { y, obs: c ? c.opacity + ' ' + c.transform.slice(0, 26) : null,
               slide: cw ? cw.opacity + ' ' + cw.transform.slice(0, 26) : null,
               chip: cc ? cc.transform.slice(0, 34) : null };
    }, y));
  }
  relevés.forEach(r => console.log(JSON.stringify(r)));
  await b.close();
})();
