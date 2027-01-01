const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://127.0.0.1:4300/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  console.log(await p.evaluate(() => [...document.querySelectorAll('#questions .reveal')]
    .map(e => e.tagName.toLowerCase() + '.' + (e.className || '').replace('reveal', '').trim() + ' « ' + (e.textContent || '').trim().slice(0, 28))
    .join('\n')));
  await b.close();
})();
