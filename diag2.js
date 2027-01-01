const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.goto('http://127.0.0.1:4180/commande?id=capital', { waitUntil: 'networkidle' });
  await p.waitForTimeout(900);
  await p.screenshot({ path: 'captures/v201/diag-co.png', fullPage: true });
  const h = await p.evaluate(() => [document.body.scrollHeight, document.querySelector('.co-panneau').getBoundingClientRect().width]);
  console.log(h);
  await b.close();
})();
