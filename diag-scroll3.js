const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('console', m => { if (m.type() === 'error') console.log('console:', m.text().slice(0, 100)); });
  p.on('pageerror', e => console.log('pageerror:', String(e).slice(0, 120)));
  const r = await p.goto('http://localhost:3000/');
  console.log('statut', r.status());
  await p.waitForTimeout(800);
  console.log('restauration :', await p.evaluate(() => history.scrollRestoration));
  console.log('scripts dans le head :', await p.evaluate(() => [...document.head.querySelectorAll('script')].map(s => (s.textContent || s.src).slice(0, 40))));
  await b.close();
})();
