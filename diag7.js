const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  await p.goto('file:///home/user/kheops-v201/apercu-site.html', { waitUntil: 'load' });
  await p.waitForTimeout(1500);

  // les animations se déclenchent-elles ?
  await p.evaluate(() => window.scrollTo(0, 900));
  await p.waitForTimeout(1400);
  const vis = await p.evaluate(() => {
    const els = [...document.querySelectorAll('.reveal')];
    const vus = els.filter(e => Number(getComputedStyle(e).opacity) > 0.9).length;
    return { reveal: els.length, opaques: vus };
  });
  console.log('révélations :', JSON.stringify(vis));

  // navigation interne
  for (const [sel, nom] of [['a[href="/livre/capital"]', 'fiche capital'], ['a[href="/legal"]', 'mentions']]) {
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(300);
    await p.click(sel);
    await p.waitForTimeout(900);
    const t = await p.evaluate(() => document.querySelector('main h1')?.innerText.replace(/\s+/g, ' '));
    console.log(nom, '→', JSON.stringify(t?.slice(0, 50)), '| chemin', await p.evaluate(() => window.__CHEMIN.pathname));
    await p.screenshot({ path: 'captures/v201/fichier-' + (nom === 'mentions' ? '3' : '2') + '.png' });
  }
  console.log('erreurs :', errs.slice(0, 3));
  await b.close();
})();
