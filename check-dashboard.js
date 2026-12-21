'use strict';
/* check-dashboard.js — porte n°13 : le tableau de bord, page par page.

   Une fausse base Redis, un serveur local, un vrai navigateur. On se connecte,
   puis on ouvre CHAQUE entrée du menu en vérifiant : la page se peint, elle a
   du contenu, rien ne déborde (1440 px et 390 px), aucune erreur JavaScript.
   Ensuite on se sert vraiment de l'outil : thème, groupes du menu, recherche
   globale, tableau (recherche, tri, filtre, pagination), publication d'un prix
   (et son effet sur /api/config), facture imprimable, export CSV, déconnexion.
   Aucun octet ne sort vers Internet. */

const { spawn } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { chromium } = require('playwright');
const fakeRedis = require('./tools/fake-redis');

const MOT = 'kheops-dashboard-test';
const PORT = 4198;
let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}

/* toutes les routes du menu, écrites à la main : si une entrée disparaît du
   menu sans que ce test change, il échoue — c'est voulu. */
const ROUTES = [
  '', 'ventes', 'trafic', 'marketing', 'clients',
  'guides', 'prix', 'commandes', 'transactions', 'factures', 'calendrier',
  'graphiques/courbe', 'graphiques/barres', 'graphiques/camembert', 'graphiques/radar', 'graphiques/radial',
  'tableau-simple', 'tableau-donnees',
  'form-elements', 'form-layout',
  'profil', 'parametres', 'journal', 'integrations', 'faq', 'etats-vides', 'vide',
  '404', '500', '503', 'bientot', 'maintenance', 'succes',
  'composants/alertes', 'composants/avatars', 'composants/badges', 'composants/fil-ariane',
  'composants/boutons', 'composants/cartes', 'composants/carrousel', 'composants/dialogues',
  'composants/menus', 'composants/images', 'composants/liens', 'composants/listes',
  'composants/notifications', 'composants/pagination', 'composants/popovers',
  'composants/progression', 'composants/rubans', 'composants/spinners', 'composants/onglets',
  'composants/tooltips', 'composants/videos', 'composants/etapes',
  'connexion', 'mot-de-passe', 'double-etape'
];

(async () => {
  const base = fakeRedis();
  await base.ecoute();
  const journal = path.join(os.tmpdir(), 'kheops-dash-' + Date.now());
  const srv = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], {
    env: Object.assign({}, process.env, {
      PORT: String(PORT),
      KV_REST_API_URL: 'http://127.0.0.1:' + base.port(),
      KV_REST_API_TOKEN: 'jeton-de-test',
      ADMIN_PASSWORD: MOT,
      CHARIOW_WEBHOOK_SECRET: 'whsec_dashboard_test',
      CHARIOW_API_KEY: '',
      CHARIOW_LOG_DIR: journal,
    }),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let bruit = '';
  srv.stderr.on('data', (d) => { bruit += d; });
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('serveur : démarrage — ' + bruit)), 15000);
    srv.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) { clearTimeout(t); resolve(); } });
    srv.on('exit', () => { clearTimeout(t); reject(new Error('serveur arrêté — ' + bruit)); });
  });

  const B = 'http://127.0.0.1:' + PORT;
  const post = (c, o) => fetch(B + c, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o || {}) });

  /* ---------- on remplit la boutique comme un vrai mois ---------- */
  const paniers = [
    ['Awa', 'Diallo', 'awa.diallo@exemple.com', '690112233', 'CM', 'capital'],
    ['Serge', 'Mbarga', 'serge.mbarga@exemple.com', '677445566', 'CM', 'code'],
    ['Fatou', 'Ndiaye', 'fatou.ndiaye@exemple.com', '771234567', 'SN', 'capital'],
    ['Koffi', 'Yao', 'koffi.yao@exemple.com', '0712345678', 'CI', 'protocole'],
    ['Léa', 'Tchoumi', 'lea.tchoumi@exemple.com', '655778899', 'CM', 'code'],
    ['Marc', 'Ekwalla', 'marc.ekwalla@exemple.com', '699334455', 'CM', 'capital'],
    ['Aïcha', 'Bello', 'aicha.bello@exemple.com', '655112233', 'CM', 'code'],
    ['Paul', 'Nkodo', 'paul.nkodo@exemple.com', '677889900', 'CM', 'capital'],
    ['Nadia', 'Sow', 'nadia.sow@exemple.com', '781234567', 'SN', 'protocole'],
    ['Eric', 'Fotso', 'eric.fotso@exemple.com', '690556677', 'CM', 'capital'],
  ];
  for (const [prenom, nom, email, telephone, pays, produit] of paniers) {
    await post('/api/checkout', { product: produit, first_name: prenom, last_name: nom, email, phone: telephone, country_code: pays });
  }
  const sources = ['google.com', 'facebook.com', 'direct', 'google.com', 'youtube.com', 'google.com', 'whatsapp'];
  const pages = ['/', '/boutique', '/livre/capital', '/', '/aide', '/livre/code', '/'];
  for (let i = 0; i < 96; i++) {
    await post('/api/hit', { page: pages[i % pages.length], source: sources[i % sources.length], appareil: i % 3 === 0 ? 'mobile' : 'ordinateur', session: 's' + (i % 23) });
  }
  /* une vente payée, pour les écrans qui en ont besoin */
  const cookie = (await post('/api/admin/login', { password: MOT })).headers.get('set-cookie').match(/kh_admin=[^;]+/)[0];
  {
    const crypto = require('crypto');
    const evenement = JSON.stringify({
      id: 'evt_dash_1', type: 'successful.sale',
      data: {
        id: 'pay_test_0001', status: 'paid',
        customer: { email: 'awa.diallo@exemple.com', first_name: 'Awa', last_name: 'Diallo', phone: { number: '690112233' } },
        product: { id: 'prd_09id6x', name: 'Le Capital du Bâtisseur' },
        total: { amount: 7990, currency: 'XAF' },
        paid_at: new Date().toISOString(),
      },
    });
    const signature = 'sha256=' + crypto.createHmac('sha256', 'whsec_dashboard_test').update(evenement).digest('hex');
    const r = await fetch(B + '/api/webhook/chariow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-chariow-signature': signature, 'x-pulse-event': 'successful.sale', 'x-pulse-delivery-id': 'dlv_dash_1' },
      body: evenement,
    });
    ok(r.status === 200, 'la vente de test passe le webhook signé', String(r.status));
  }

  const navigateur = await chromium.launch({ args: ['--no-sandbox'] });
  const erreursGlobales = [];

  async function ouvrir(largeur) {
    const page = await navigateur.newPage({ viewport: { width: largeur, height: 900 } });
    await page.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await page.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
    const erreurs = [];
    page.on('pageerror', (e) => erreurs.push(e.message));
    page.on('console', (m) => {
      /* le navigateur crie aussi « 401 » pour l'essai raté de la porte : normal */
      if (m.type() === 'error' && !/status of 401/.test(m.text())) erreurs.push(m.text());
    });
    page.on('response', (r) => {
      /* le 401 du mauvais mot de passe est voulu : c'est le test de la porte */
      if (r.status() >= 400 && !/\/api\/admin\/login$/.test(r.url())) erreurs.push(r.status() + ' ' + r.url());
    });
    return { page, erreurs };
  }

  try {
    /* ================= 1. la porte ================= */
    const { page, erreurs } = await ouvrir(1440);
    await page.goto(B + '/admin', { waitUntil: 'load' });
    await page.waitForSelector('#porte-mdp', { timeout: 10000 });
    ok(await page.locator('#porte-mdp').isVisible(), 'sans session, la page demande le mot de passe');
    ok(await page.locator('.sidebar').isHidden(), 'la coquille est effacée tant qu’on n’est pas entré');
    ok(await page.locator('#vue').innerHTML().then((h) => /Entrez le mot de passe/.test(h)), 'le texte de la porte est clair');

    await page.fill('#porte-mdp', 'mauvais');
    await page.evaluate(() => document.querySelector('[data-faire="entrer"]').click());
    await page.waitForTimeout(700);
    ok(/incorrect|impossible/i.test(await page.locator('#porte-msg').innerHTML()), 'un mauvais mot de passe est refusé');

    await page.fill('#porte-mdp', MOT);
    await page.evaluate(() => document.querySelector('[data-faire="entrer"]').click());
    await page.waitForSelector('.sidebar .menu .lien', { timeout: 15000 });
    await page.waitForTimeout(600);
    ok(await page.locator('.sidebar').isVisible(), 'le bon mot de passe ouvre le tableau de bord');
    /* sans recharger : un clic dans le menu doit changer la page (le routeur
       doit écouter dès le départ) */
    await page.click('.menu a[data-route="clients"]');
    await page.waitForTimeout(700);
    ok(/Clients/.test(await page.locator('#vue h1').innerText()), 'un lien du menu change la page, sans rechargement', await page.locator('#vue h1').innerText());
    await page.click('.menu a[data-route="prix"]');
    await page.waitForTimeout(700);
    ok(/Prix/.test(await page.locator('#vue h1').innerText()), 'et un second lien aussi');
    await page.goto(B + '/admin#/', { waitUntil: 'load' });
    await page.waitForTimeout(500);

    /* le menu complet */
    const nbLiens = await page.locator('.menu .lien').count();
    ok(nbLiens === ROUTES.length, 'le menu contient toutes les entrées (' + nbLiens + ' attendues : ' + ROUTES.length + ')', String(nbLiens));
    const groupes = await page.locator('.menu .groupe').count();
    ok(groupes === 8, 'huit groupes : Tableau de bord, Boutique, Analyse, Tableaux, Formulaires, Pages, Composants, Authentification', String(groupes));

    /* ================= 2. chaque page, à 1440 px ================= */
    for (const route of ROUTES) {
      await page.goto(B + '/admin#/' + route, { waitUntil: 'load' });
      await page.waitForTimeout(260);
      const info = await page.evaluate(() => ({
        longueur: (document.querySelector('#vue') || {}).textContent.trim().length,
        debordement: document.documentElement.scrollWidth - innerWidth,
        chargement: !!document.querySelector('#vue > div[style*="place-items"] .chargement'),
        titre: !!document.querySelector('#vue h1, #vue .marque-page .gros'),
      }));
      const bon = info.longueur > 60 && (info.titre || route === 'connexion') && info.debordement <= 1 && !info.chargement;
      if (!bon) erreursGlobales.push(route + ' : ' + JSON.stringify(info));
      ok(bon, 'page « ' + (route || 'vue d’ensemble') +' » se peint, sans débordement', JSON.stringify(info));
    }
    ok(erreurs.length === 0, 'aucune erreur JavaScript sur les ' + ROUTES.length + ' pages (1440 px)', erreurs.slice(0, 3).join(' | '));

    /* ================= 3. les chiffres sont les vrais ================= */
    await page.goto(B + '/admin#/', { waitUntil: 'load' });
    await page.waitForTimeout(600);
    const accueil = await page.evaluate(() => document.querySelector('#vue').textContent);
    ok(/96/.test(accueil), 'la vue d’ensemble affiche les 96 visites du jour', accueil.slice(0, 80).replace(/\s+/g, ' '));
    ok(/10/.test(accueil) && /paniers/i.test(accueil), 'elle affiche les 10 paniers');
    ok(/7\s?990/.test(accueil), 'elle affiche l’encaissé réel (7 990 FCFA)');
    ok(await page.locator('.metrique').count() >= 4, 'quatre cartes de chiffres en haut');
    ok(await page.locator('.barres .b').count() === 12, 'douze barres pour les douze mois');
    ok(await page.locator('svg.graphique path.serie').count() >= 1, 'la courbe des visites est dessinée en SVG');

    /* ================= 4. le menu et les tiroirs ================= */
    await page.click('#cloche');
    await page.waitForSelector('#tiroir-notifs #notifs-corps .item', { timeout: 8000 });
    ok(await page.locator('#tiroir-notifs').isVisible(), 'la cloche ouvre les notifications');
    ok(/panier|vente|Prix|Diallo|Mbarga/i.test(await page.locator('#tiroir-notifs').innerText()), 'les notifications reprennent le journal', (await page.locator('#tiroir-notifs').innerText()).slice(0, 80));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    ok(await page.locator('#tiroir-notifs').isHidden(), 'Échap referme la notification');

    await page.click('#bouton-profil');
    await page.waitForTimeout(300);
    ok(await page.locator('#tiroir-profil').isVisible(), 'le profil ouvre son menu');
    await page.click('#tiroir-profil [data-route-aller="parametres"]');
    await page.waitForTimeout(500);
    ok(/#\/parametres/.test(page.url()), 'le menu du profil mène aux paramètres');

    /* recherche globale */
    await page.fill('#recherche-globale', 'trafic');
    await page.waitForTimeout(300);
    ok(await page.locator('#resultats-recherche').isVisible(), 'la recherche globale affiche des résultats');
    await page.click('#resultats-recherche .item');
    await page.waitForTimeout(500);
    ok(/#\/trafic/.test(page.url()), 'cliquer un résultat ouvre la page');
    await page.fill('#recherche-globale', 'Awa');
    await page.waitForTimeout(300);
    ok(/Awa/.test(await page.locator('#resultats-recherche').innerHTML()), 'elle trouve aussi un client par son nom');
    await page.fill('#recherche-globale', '');

    /* groupes du menu */
    await page.click('[data-faire="basculer-groupe"][data-cle="composants"]');
    await page.waitForTimeout(200);
    ok(!(await page.locator('[data-groupe="composants"]').getAttribute('class')).includes('ouvert'), 'un groupe du menu se replie');
    await page.click('[data-faire="basculer-groupe"][data-cle="composants"]');
    await page.waitForTimeout(200);
    ok((await page.locator('[data-groupe="composants"]').getAttribute('class')).includes('ouvert'), 'et se déplie de nouveau');

    /* thème */
    await page.click('#bascule-theme');
    await page.waitForTimeout(300);
    ok((await page.getAttribute('html', 'data-theme')) === 'dark', 'la bascule passe en mode sombre');
    const fond = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    ok(/rgb\(1[0-9], 1[0-9], 2[0-9]\)|rgb\(13, 16, 23\)/.test(fond), 'le fond devient sombre pour de vrai', fond);
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(700);
    ok((await page.getAttribute('html', 'data-theme')) === 'dark', 'le choix est gardé après rechargement');
    await page.click('#bascule-theme');
    await page.waitForTimeout(300);

    /* ================= 5. le tableau de données ================= */
    await page.goto(B + '/admin#/tableau-donnees', { waitUntil: 'load' });
    await page.waitForSelector('#tbl-donnees table tbody tr', { timeout: 10000 });
    const lignesAvant = await page.locator('#tbl-donnees tbody tr').count();
    ok(lignesAvant === 8, 'le tableau affiche huit lignes par page', String(lignesAvant));
    await page.fill('[data-tbl="donnees"]', 'fatou');
    await page.waitForTimeout(300);
    const apresRecherche = await page.locator('#tbl-donnees').innerHTML();
    ok(/Fatou/i.test(apresRecherche) && !/Awa/i.test(apresRecherche), 'la recherche filtre vraiment');
    await page.fill('[data-tbl="donnees"]', '');
    await page.waitForTimeout(300);
    await page.click('#tbl-donnees th[data-cle="prenom"]');
    await page.waitForTimeout(300);
    const premier = await page.locator('#tbl-donnees tbody tr td').first().innerHTML();
    ok(/▲|▼/.test(await page.locator('#tbl-donnees thead').innerHTML()), 'cliquer un en-tête trie la colonne');
    await page.selectOption('[data-tbl-filtre="donnees"]', 'oui');
    await page.waitForTimeout(300);
    ok(/a acheté|Rien ne correspond/.test(await page.locator('#tbl-donnees').innerHTML()), 'le filtre « ont acheté » s’applique');
    await page.selectOption('[data-tbl-filtre="donnees"]', 'tous');
    await page.waitForTimeout(200);
    await page.click('[data-page="donnees"][data-valeur="2"]');
    await page.waitForTimeout(300);
    ok(/9–16|sur 10/.test(await page.locator('.pagination').first().innerHTML()) || (await page.locator('[data-page="donnees"][data-valeur="2"]').getAttribute('class')).includes('actif'),
      'la pagination change de page');

    /* ================= 6. publier un prix, et le voir sur le site ================= */
    await page.goto(B + '/admin#/prix', { waitUntil: 'load' });
    await page.waitForSelector('[data-prod="capital"]', { timeout: 10000 });
    await page.fill('[data-prod="capital"] [data-role="prix"]', '9990');
    await page.fill('[data-prod="capital"] [data-role="prixPromo"]', '5990');
    await page.evaluate(() => {
      const c = document.querySelector('[data-prod="capital"] [data-role="promo"]');
      c.checked = true;
      c.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await page.waitForTimeout(300);
    ok(/−40/.test(await page.locator('[data-prod="capital"] [data-role="apercu"]').innerHTML()), 'l’aperçu calcule la remise (40 %)');
    await page.click('#publier-prix');
    await page.waitForTimeout(1200);
    const vitrine = await (await fetch(B + '/api/config')).json();
    ok(vitrine.produits.capital.prix === 5990 && vitrine.produits.capital.prixNormal === 9990,
      'la publication change les prix servis au site', JSON.stringify(vitrine.produits.capital));
    const pageSite = await navigateur.newPage({ viewport: { width: 1440, height: 900 } });
    await pageSite.goto(B + '/index.html?page=boutique', { waitUntil: 'load' });
    await pageSite.waitForTimeout(700);
    const barre = await pageSite.evaluate(() => Array.from(document.querySelectorAll('.price-strike')).map((n) => n.textContent.trim()));
    ok(barre.some((t) => /9\s?990/.test(t)), 'le site public affiche le prix réel barré', JSON.stringify(barre));
    await pageSite.close();
    /* on remet les prix livrés */
    await fetch(B + '/api/admin/catalogue', {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ produits: { capital: { titre: 'Le Capital du Bâtisseur', prix: 7990, prixPromo: null, promo: false, pages: 49 }, code: { titre: 'Le Code du Bâtisseur', prix: 3995, prixPromo: null, promo: false, pages: 24 }, protocole: { titre: 'Le Protocole d’Isolation', prix: 0, prixPromo: null, promo: false, pages: 6 } } }),
    });
    const apres = await (await fetch(B + '/api/config')).json();
    ok(apres.produits.capital.prix === 7990 && apres.produits.capital.promo === false, 'les prix sont revenus à la normale', JSON.stringify(apres.produits.capital));

    /* objectif */
    await page.goto(B + '/admin#/parametres', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    await page.fill('#p-objectif', '250000');
    await page.evaluate(() => document.querySelector('[data-faire="enregistrer-objectif"]').click());
    await page.waitForTimeout(1200);
    const config = await (await fetch(B + '/api/admin/catalogue', { headers: { Cookie: cookie } })).json();
    ok(config.config.objectif === 250000, 'l’objectif du mois est enregistré', String(config.config.objectif));

    /* ================= 7. facture et export ================= */
    await page.goto(B + '/admin#/factures', { waitUntil: 'load' });
    await page.waitForTimeout(600);
    const boutonFacture = page.locator('[data-faire="facture"]').first();
    if (await boutonFacture.count()) {
      await boutonFacture.click();
      await page.waitForTimeout(400);
      const facture = await page.locator('.dialogue').innerHTML();
      ok(/KS-20/.test(facture) && /7\s?990/.test(facture), 'la facture s’ouvre avec son numéro et le montant', facture.slice(0, 60).replace(/\s+/g, ' '));
      ok(/window.print\(\)/.test(facture), 'elle propose l’impression / PDF');
      await page.click('[data-fermer]');
      await page.waitForTimeout(200);
      ok(await page.locator('.dialogue').count() === 0, 'elle se referme');
    } else {
      ok(false, 'la facture s’ouvre', 'aucun bouton de facture');
    }
    const csv = await fetch(B + '/api/admin/export?type=paniers', { headers: { Cookie: cookie } });
    const octets = Buffer.from(await csv.arrayBuffer());
    const texte = octets.toString('utf8');
    ok(csv.headers.get('content-type').indexOf('text/csv') === 0, 'l’export CSV a le bon type', csv.headers.get('content-type'));
    ok(/"?Prénom"?;"?Nom"?;"?Email"?/.test(texte) && /Awa/.test(texte), 'le CSV contient les bonnes colonnes et les vraies lignes', texte.slice(0, 60));
    ok(octets[0] === 0xef && octets[1] === 0xbb && octets[2] === 0xbf, 'il commence par le BOM (Excel en français l’ouvre d’un coup)', octets.slice(0, 3).toString('hex'));

    /* ================= 8. les composants réagissent ================= */
    await page.goto(B + '/admin#/composants/onglets', { waitUntil: 'load' });
    await page.waitForTimeout(400);
    await page.click('[data-onglet-demo="2"]');
    await page.waitForTimeout(200);
    ok(await page.locator('[data-panneau="2"]').isVisible() && await page.locator('[data-panneau="1"]').isHidden(), 'les onglets changent de panneau');

    await page.goto(B + '/admin#/composants/dialogues', { waitUntil: 'load' });
    await page.waitForTimeout(400);
    await page.click('[data-faire="dialogue-demo"]');
    await page.waitForTimeout(300);
    ok(await page.locator('.dialogue').isVisible(), 'le dialogue s’ouvre');
    await page.click('.dialogue .pied .btn');
    await page.waitForTimeout(300);
    ok(await page.locator('.dialogue').count() === 0, 'il se ferme');

    await page.goto(B + '/admin#/composants/carrousel', { waitUntil: 'load' });
    await page.waitForTimeout(400);
    await page.click('[data-faire="carrousel"][data-sens="1"]');
    await page.waitForTimeout(400);
    const transform = await page.evaluate(() => document.getElementById('piste-carrousel').style.transform);
    ok(/translateX\(-100%\)/.test(transform), 'le carrousel avance d’un panneau', transform);

    await page.goto(B + '/admin#/composants/notifications', { waitUntil: 'load' });
    await page.waitForTimeout(400);
    await page.click('[data-faire="dire-demo"]');
    await page.waitForTimeout(300);
    ok(await page.locator('#toasts .item').count() === 1, 'une notification apparaît');
    await page.waitForTimeout(4200);
    ok(await page.locator('#toasts .item').count() === 0, 'et disparaît toute seule');

    /* ================= 9. le téléphone, page par page ================= */
    const mobile = await navigateur.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const mp = await mobile.newPage();
    const erreursMobile = [];
    mp.on('pageerror', (e) => erreursMobile.push(e.message));
    mp.on('console', (m) => { if (m.type() === 'error') erreursMobile.push(m.text()); });
    await mp.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await mp.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
    await mp.goto(B + '/admin', { waitUntil: 'load' });
    await mp.waitForSelector('#porte-mdp', { timeout: 10000 });
    await mp.fill('#porte-mdp', MOT);
    await mp.evaluate(() => document.querySelector('[data-faire="entrer"]').click());
    await mp.waitForSelector('.sidebar .menu .lien', { timeout: 15000 });
    await mp.waitForTimeout(500);
    const positionMenu = () => mp.evaluate(() => Math.round(document.getElementById('sidebar').getBoundingClientRect().right));
    ok(await positionMenu() <= 0, 'sur téléphone, le menu est rangé hors de l’écran', String(await positionMenu()));
    await mp.click('#burger');
    await mp.waitForTimeout(500);
    ok(await positionMenu() > 100, 'le bouton ouvre le menu', String(await positionMenu()));
    /* on touche la bande visible à droite du menu, comme un doigt le ferait */
    await mp.mouse.click(370, 700);
    await mp.waitForTimeout(600);
    ok(await positionMenu() <= 0, 'et le referme', String(await positionMenu()));

    const routesMobile = ['', 'prix', 'clients', 'trafic', 'tableau-donnees', 'composants/boutons', 'factures', '404'];
    for (const route of routesMobile) {
      await mp.goto(B + '/admin#/' + route, { waitUntil: 'load' });
      await mp.waitForTimeout(320);
      const info = await mp.evaluate(() => ({
        longueur: (document.querySelector('#vue') || {}).textContent.trim().length,
        debordement: document.documentElement.scrollWidth - innerWidth,
        titre: !!document.querySelector('#vue h1, #vue .marque-page .gros'),
      }));
      const bon = info.longueur > 60 && info.titre && info.debordement <= 1;
      ok(bon, 'téléphone : page « ' + (route || 'vue d’ensemble') + ' » tient dans l’écran', JSON.stringify(info));
    }
    ok(erreursMobile.length === 0, 'aucune erreur JavaScript sur téléphone', erreursMobile.slice(0, 2).join(' | '));
    await mobile.close();

    /* ================= 10. sortir ================= */
    await page.goto(B + '/admin#/profil', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    await page.evaluate(() => document.querySelector('[data-faire="sortir"]').click());
    await page.waitForTimeout(300);
    await page.click('.dialogue .pied .btn.rouge');
    await page.waitForTimeout(800);
    ok(await page.locator('#porte-mdp').isVisible(), 'la déconnexion ramène à la porte');
    const apresSortie = await (await fetch(B + '/api/admin/session')).json();
    ok(apresSortie.connecte === false, 'le serveur aussi a fermé la session');
  } catch (e) {
    fails.push('exception : ' + e.message);
    console.log('  ✗ exception : ' + e.message);
    if (erreursGlobales.length) console.log('   pages en défaut : ' + erreursGlobales.slice(0, 5).join(' · '));
  } finally {
    await navigateur.close();
    srv.kill();
    base.ferme();
    try { fs.rmSync(journal, { recursive: true, force: true }); } catch (e) {}
  }

  console.log('');
  if (fails.length) {
    console.log('check-dashboard.js : ' + fails.length + ' échec(s) sur ' + (pass + fails.length));
    fails.slice(0, 25).forEach((f) => console.log('   · ' + f));
    process.exit(1);
  }
  console.log('check-dashboard.js : tableau de bord complet vérifié (' + pass + ' contrôles)');
  process.exit(0);
})();
