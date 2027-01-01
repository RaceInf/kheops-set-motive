const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.goto('http://127.0.0.1:4180/livre/code', { waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  console.log(await p.locator('main h1').innerText());
  console.log('texte h1 :', JSON.stringify(await p.locator('main h1').textContent()));
  await b.close();
})();
