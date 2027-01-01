// Porte n°5 : une page s'ouvre TOUJOURS en haut.
// Trois cas vécus par le client, trois vérifications :
//   a) rechargement alors qu'on était au milieu de la page ;
//   b) retour arrière vers une page qu'on avait fait défiler ;
//   c) clic sur la marque (ou sur « Revenir à l'accueil ») depuis le milieu.
const { chromium } = require('playwright');

const routes = ['/', '/livre/capital', '/livre/code', '/livre/protocole', '/commande?id=code', '/legal'];
const base = 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route('**://*.googletagmanager.com/**', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' })); // GA neutralisé : aucun octet ne part, aucune erreur console
  await page.route('**://*.google-analytics.com/**', r => r.fulfill({ status: 204, body: '' }));
  let fails = 0;
  const check = (label, y) => {
    const bad = y > 2;
    if (bad) fails++;
    console.log(label, 'scrollY=' + y, bad ? 'PROBLEME' : 'ok');
  };

  // a) rechargement depuis le bas de la page
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: 'load' });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(120);
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(300);
    check('rechargement ' + route, await page.evaluate(() => Math.round(scrollY)));
  }

  // b) retour arrière vers une page défilée
  for (const [from, to] of [['/', '/livre/capital'], ['/legal', '/'], ['/livre/code', '/legal']]) {
    await page.goto(base + from, { waitUntil: 'load' });
    await page.evaluate(() => window.scrollTo(0, 1400));
    await page.waitForTimeout(120);
    await page.goto(base + to, { waitUntil: 'load' });
    await page.waitForTimeout(150);
    await page.goBack({ waitUntil: 'load' });
    await page.waitForTimeout(400);
    check('retour arrière ' + from + ' → ' + to, await page.evaluate(() => Math.round(scrollY)));
  }

  // c) clic sur la marque, depuis le milieu de la page
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: 'load' });
    await page.evaluate(() => window.scrollTo(0, 2200));
    await page.waitForTimeout(150);
    const before = await page.evaluate(() => Math.round(scrollY));
    if (before < 100) { console.log('clic marque depuis ' + route, 'page trop courte pour défiler, contrôle sauté'); continue; }
    await page.click('.site-header .wordmark');
    await page.waitForTimeout(900);
    check('clic sur la marque depuis ' + route + ' (défilé à ' + before + ')', await page.evaluate(() => Math.round(scrollY)));
  }

  await browser.close();
  console.log(fails ? 'ECHECS: ' + fails : 'TOUT EST OK');
})();
