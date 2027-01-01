const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  for (const t of [0, 100, 300, 800, 1500]) {
    await p.waitForTimeout(t);
    console.log(t, await p.evaluate(() => ({ y: Math.round(scrollY), h: document.documentElement.scrollHeight })));
  }
  console.log('--- après un passage par /legal puis retour à / ---');
  await p.goto('http://localhost:3000/legal', { waitUntil: 'load' });
  await p.waitForTimeout(800);
  console.log('/legal', await p.evaluate(() => Math.round(scrollY)));
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(800);
  console.log('/', await p.evaluate(() => Math.round(scrollY)));
  await b.close();
})();
