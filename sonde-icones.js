const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  for (const [nom, url] of [['MODÈLE', 'https://application-microsite-template-v1.21st.app/'], ['NOUS', 'http://localhost:3000/']]) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(url, { waitUntil: 'domcontentloaded' });
    /* on arrive juste avant la section, puis on la fait entrer */
    await p.evaluate(() => { const r = document.querySelector('#roles'); window.scrollTo(0, r.getBoundingClientRect().top + scrollY - 700); });
    await p.waitForTimeout(300);
    const mesures = [];
    await p.evaluate(() => document.querySelector('#roles').scrollIntoView({ block: 'center' }));
    for (const t of [0, 120, 400, 1000]) {
      await p.waitForTimeout(t);
      mesures.push(await p.evaluate(() => {
        const svgs = [...document.querySelectorAll('#roles svg path')].slice(0, 4);
        return svgs.map(x => ({ d: x.getAttribute('stroke-dasharray'), o: x.getAttribute('stroke-dashoffset'), tr: (getComputedStyle(x).transition || '').slice(0, 34) }));
      }));
    }
    console.log('###', nom);
    mesures.forEach((m, i) => console.log('  t' + i, JSON.stringify(m)));
    await p.close();
  }
  await b.close();
})();
