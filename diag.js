const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://127.0.0.1:4180/commande?id=capital', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  const infos = await p.evaluate(() => Array.from(document.images).map(i => {
    const r = i.getBoundingClientRect();
    return { src: i.currentSrc.split('/').pop(), w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), cls: i.className, parent: i.parentElement.className };
  }));
  console.log(JSON.stringify(infos, null, 1));
  await b.close();
})();
