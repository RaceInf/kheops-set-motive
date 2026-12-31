// Porte n°5 : une page s'ouvre TOUJOURS en haut.
// Trois cas vécus par le client, trois vérifications :
//   a) rechargement alors qu'on était au milieu de la page ;
//   b) retour arrière vers une page qu'on avait fait défiler ;
//   c) clic sur le lien de la page où l'on est déjà (le navigateur ne recharge rien).
const { chromium } = require('playwright');

const routes = [
  'index.html', 'index.html?page=boutique', 'index.html?page=livre&id=capital',
  'index.html?page=communaute', 'index.html?page=apropos', 'index.html?page=contact',
  'index.html?page=commande&id=code', 'index.html?page=legal', 'index.html?page=aide',
];
const base = 'http://localhost:3000/';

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
  for (const [from, to] of [['apropos', 'contact'], ['legal', 'boutique'], ['aide', 'communaute']]) {
    await page.goto(base + 'index.html?page=' + from, { waitUntil: 'load' });
    await page.evaluate(() => window.scrollTo(0, 1400));
    await page.waitForTimeout(120);
    await page.goto(base + 'index.html?page=' + to, { waitUntil: 'load' });
    await page.waitForTimeout(150);
    await page.goBack({ waitUntil: 'load' });
    await page.waitForTimeout(400);
    check('retour arrière ' + from + ' → ' + to, await page.evaluate(() => Math.round(scrollY)));
  }

  // c) clic sur le lien de la page courante, depuis le milieu de la page
  for (const [route, label] of [['boutique', 'Les livres'], ['apropos', 'Notre histoire'], ['contact', 'Contact']]) {
    await page.goto(base + 'index.html?page=' + route, { waitUntil: 'load' });
    await page.evaluate(() => window.scrollTo(0, 2200));
    await page.waitForTimeout(150);
    const before = await page.evaluate(() => Math.round(scrollY));
    /* v100 : les liens du menu sont des adresses propres (/boutique, /contact).
       On accepte aussi les anciennes écritures au cas où. */
    await page.click('.sh-nav a[href="/' + route + '"], .sh-nav a[href="?page=' + route + '"], .sh-nav a[href="index.html?page=' + route + '"]');
    await page.waitForTimeout(900);
    check('clic sur « ' + label + ' » (défilé à ' + before + ')', await page.evaluate(() => Math.round(scrollY)));
  }

  await browser.close();
  console.log(fails ? 'ECHECS: ' + fails : 'TOUT EST OK');
})();
