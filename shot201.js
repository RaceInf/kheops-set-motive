const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 120)); });
  await p.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2200);
  await p.screenshot({ path: 'captures/v201/a0.png' });
  const h = await p.evaluate(() => document.body.scrollHeight);
  console.log('hauteur', h, '· erreurs', errs.slice(0, 4));
  let i = 1;
  for (let y = 860; y < h && i < 16; y += 860, i++) {
    await p.evaluate(v => window.scrollTo(0, v), y);
    await p.waitForTimeout(700);
    await p.screenshot({ path: 'captures/v201/a' + i + '.png' });
  }
  await b.close();
})();
