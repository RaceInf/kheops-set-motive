const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  console.log('app.js servi contient la ligne :', await p.evaluate(async () => {
    const t = await (await fetch('/assets/js/app.js?v=201')).text();
    const i = t.indexOf('scrollRestoration');
    return i < 0 ? 'ABSENT' : t.slice(i - 60, i + 60).replace(/\s+/g, ' ');
  }));
  console.log('on pose manuellement :', await p.evaluate(() => { history.scrollRestoration = 'manual'; return history.scrollRestoration; }));
  await b.close();
})();
