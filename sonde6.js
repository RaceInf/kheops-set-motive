const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://127.0.0.1:4300/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  const lit = () => p.evaluate(() => {
    const o = document.querySelector('#pourquoi .observation');
    const c = getComputedStyle(o);
    return { op: c.opacity, tr: c.transform, delay: c.getPropertyValue('--observation-delay'),
             reveal: document.querySelectorAll('.reveal').length };
  });
  console.log('avant défilement :', JSON.stringify(await lit()));
  await p.evaluate(() => document.querySelector('#pourquoi').scrollIntoView({ block: 'center' }));
  await p.waitForTimeout(1600);
  console.log('après défilement :', JSON.stringify(await lit()));
  await p.screenshot({ path: 'captures/v201/pourquoi.png' });
  await b.close();
})();
