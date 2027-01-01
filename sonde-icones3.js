const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  for (const [nom, url] of [['MODÈLE', 'https://application-microsite-template-v1.21st.app/'], ['NOUS', 'http://localhost:3000/']]) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(url, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(1200);
    await p.evaluate(() => { const r = document.querySelector('#roles'); scrollTo(0, r.getBoundingClientRect().top + scrollY - 850); });
    await p.waitForTimeout(600);
    const avant = await p.evaluate(() => {
      const x = document.querySelector('#roles svg path');
      const c = getComputedStyle(x);
      return { offset: c.strokeDashoffset, array: c.strokeDasharray, delay: c.transitionDelay, dur: c.transitionDuration };
    });
    await p.evaluate(() => document.querySelector('#roles').scrollIntoView({ block: 'center' }));
    const suite = [];
    for (let i = 0; i < 8; i++) {
      await p.waitForTimeout(130);
      suite.push(await p.evaluate(() => {
        const x = document.querySelector('#roles svg path');
        const c = getComputedStyle(x);
        return c.strokeDashoffset + '/' + c.strokeDasharray;
      }));
    }
    console.log('###', nom);
    console.log('  avant   :', JSON.stringify(avant));
    console.log('  pendant :', suite.join('  '));
    await p.close();
  }
  await b.close();
})();
