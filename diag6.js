const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [], bad = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  p.on('requestfailed', r => bad.push(r.url().slice(0, 90)));
  await p.goto('file:///home/user/kheops-v201/apercu-site.html', { waitUntil: 'load' });
  await p.waitForTimeout(2500);
  const m = await p.evaluate(() => ({
    h1: !!document.querySelector('h1'),
    h1txt: document.querySelector('h1')?.textContent.slice(0, 60),
    police: document.querySelector('h1') ? getComputedStyle(document.querySelector('h1')).fontFamily.split(',')[0] : null,
    main: !!document.querySelector('main'),
    mainEnfants: document.querySelector('main')?.children.length,
    hauteur: document.documentElement.scrollHeight,
    debord: document.documentElement.scrollWidth - innerWidth,
    sections: document.querySelectorAll('section').length
  }));
  console.log(JSON.stringify(m));
  console.log('erreurs JS :', errs.slice(0, 5));
  console.log('requêtes ratées :', bad.slice(0, 5));
  await p.screenshot({ path: 'captures/v201/fichier-0.png' });
  await b.close();
})();
