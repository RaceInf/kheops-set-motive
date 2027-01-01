const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  for (const [nom, url] of [['MODÈLE', 'https://application-microsite-template-v1.21st.app/'], ['NOUS', 'http://localhost:3000/']]) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForTimeout(1800);
    console.log('###', nom, JSON.stringify(await p.evaluate(() => {
      const info = (sel) => [...document.querySelectorAll(sel)].map(e => {
        const c = getComputedStyle(e);
        return { delay: c.transitionDelay, dur: c.transitionDuration, style: e.getAttribute('style') };
      });
      return { slots: info('#roles .role-slot'), close: info('#roles .combination__close') };
    })));
    await p.close();
  }
  await b.close();
})();
