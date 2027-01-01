const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.addInitScript(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.__trace = [];
    document.addEventListener('DOMContentLoaded', () => window.__trace.push('DCL ' + history.scrollRestoration));
    addEventListener('load', () => window.__trace.push('load ' + history.scrollRestoration));
  });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(800);
  console.log(await p.evaluate(() => ({ trace: window.__trace, fin: history.scrollRestoration })));
  await b.close();
})();
