const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  for (const [nom, url] of [['MODÈLE', 'https://application-microsite-template-v1.21st.app/'], ['NOUS', 'http://localhost:3000/']]) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForTimeout(1800);
    console.log('###', nom);
    console.log('  intro :', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('#roles .section-intro .reveal, #roles .kicker, #roles h2')]
      .map(e => ({ cls: (e.className || '').toString().slice(0, 26), delay: getComputedStyle(e).transitionDelay })))));
    for (const w of [1080, 820, 390]) {
      await p.setViewportSize({ width: w, height: 900 });
      await p.waitForTimeout(600);
      console.log('  ' + w + 'px :', JSON.stringify(await p.evaluate(() => {
        const r = document.querySelector('#roles');
        const cartes = [...document.querySelectorAll('#roles .role')];
        return {
          direction: getComputedStyle(document.querySelector('#roles .roles')).flexDirection,
          cartes: cartes.map(c => Math.round(c.getBoundingClientRect().width) + 'x' + Math.round(c.getBoundingClientRect().height)),
          media: cartes.map(c => getComputedStyle(c.querySelector('.role__media')).opacity),
          debord: document.documentElement.scrollWidth - innerWidth
        };
      })));
    }
    await p.close();
  }
  await b.close();
})();
