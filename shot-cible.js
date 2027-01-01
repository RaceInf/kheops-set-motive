const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  const cibles = [['/#questions','q-faq'],['/#ecrire','q-ecrire'],['/','q-pied'],['/livre/capital','q-fiche'],['/commande?id=capital','q-co'],['/legal','q-legal']];
  for (const [url, nom] of cibles) {
    await p.goto('http://127.0.0.1:4180' + url, { waitUntil: 'networkidle' });
    await p.waitForTimeout(900);
    if (nom === 'q-pied') { await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(1200); }
    if (nom === 'q-faq') { await p.evaluate(() => document.getElementById('questions').scrollIntoView()); await p.waitForTimeout(900); }
    if (nom === 'q-ecrire') { await p.evaluate(() => document.getElementById('ecrire').scrollIntoView()); await p.waitForTimeout(900); }
    await p.screenshot({ path: 'captures/v201/' + nom + '.png' });
    console.log(nom, 'ok');
  }
  console.log('erreurs', errs.slice(0, 5));
  await b.close();
})();
