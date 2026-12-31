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
const fakeChariow = require('./tools/fake-chariow');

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
  '', 'messages', 'ventes', 'trafic', 'marketing', 'clients', 'contact-ajout',
  'guides', 'prix', 'commandes', 'transactions', 'factures', 'calendrier',
  'graphiques/courbe', 'graphiques/barres', 'graphiques/camembert', 'graphiques/radar', 'graphiques/radial',
  'tableau-simple', 'tableau-donnees',
  'journal', 'integrations', 'reglages', 'profil', 'faq'
];

(async () => {
  const base = fakeRedis();
  await base.ecoute();
  /* une fausse boutique : des titres longs, des statuts en anglais, des
     téléphones d'un seul tenant, des paniers à zéro — exactement ce qui
     débordait des cadres avant la refonte. */
  const boutique = fakeChariow();
  await boutique.ecoute();
  const journal = path.join(os.tmpdir(), 'kheops-dash-' + Date.now());
  const srv = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], {
    env: Object.assign({}, process.env, {
      PORT: String(PORT),
      KV_REST_API_URL: 'http://127.0.0.1:' + base.port(),
      KV_REST_API_TOKEN: 'jeton-de-test',
      ADMIN_PASSWORD: MOT,
      CHARIOW_WEBHOOK_SECRET: 'whsec_dashboard_test',
      CHARIOW_API_KEY: 'cle_de_controle',
      CHARIOW_API_BASE: boutique.url(),
      CHARIOW_PRODUCT_CAPITAL: 'prd_09id6x',
      CHARIOW_PRODUCT_CODE: 'prd_9d45hw',
      CHARIOW_PRODUCT_PROTOCOLE: 'prd_9ss1pe',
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
    ok(groupes === 6, 'six groupes : Tableau de bord, Clients, Boutique, Analyse, Tableaux, Outils', String(groupes));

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
    const sousStats = await page.evaluate(() => {
      const t = [].slice.call(document.querySelectorAll('.ta-tete .ta-sous')).filter((e) => /visite/i.test(e.textContent))[0];
      return t ? t.textContent.replace(/\s+/g, ' ') : '';
    });
    ok(/96/.test(sousStats), 'la vue d’ensemble affiche les 96 visites du jour', sousStats);
    ok(/10/.test(accueil) && /paniers/i.test(accueil), 'elle affiche les 10 paniers');
    ok(/7\s?990/.test(accueil), 'elle affiche l’encaissé réel (7 990 FCFA)');
    ok(await page.locator('.ta-tuile').count() === 2 && await page.locator('.ta-jauge-carte').count() === 1,
      'deux tuiles de chiffres et la jauge de l’objectif en haut');
    ok(await page.locator('.ta-colonne').count() === 12, 'douze barres pilule pour les douze mois');
    ok(await page.locator('.ta-aire svg path').count() >= 2, 'la courbe des statistiques est dessinée en SVG');
    ok(await page.locator('.ta-arc').count() === 1, 'la jauge de l’objectif est dessinée');
    ok(await page.locator('.ta-pays .ta-drapeau').count() >= 1, 'la démographie liste les pays avec leur drapeau');
    ok(await page.locator('.ta-table tbody tr .ta-vignette img').count() >= 1,
      'les commandes récentes montrent la couverture du guide');
    /* le survol de la courbe : réticule et bulle */
    const zone = await page.$('.ta-capture');
    let bulle = { visible: false };
    if (zone) {
      await page.locator('.ta-aire').scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      const b = await zone.boundingBox();
      await page.mouse.move(b.x + b.width * 0.5, b.y + b.height * 0.5);
      await page.waitForTimeout(250);
      bulle = await page.evaluate(() => {
        const t = document.querySelector('.ta-infobulle');
        const r = document.querySelector('.ta-reticule');
        return { visible: !!t && t.classList.contains('on') && !!r && r.classList.contains('on'), texte: t ? t.textContent.slice(0, 40) : '' };
      });
      await page.mouse.move(0, 0);
    }
    ok(bulle.visible && /Visites/.test(bulle.texte || ''), 'au survol, la courbe montre son réticule et ses valeurs', JSON.stringify(bulle));
    /* les onglets 7 / 14 / 30 jours */
    await page.click('[data-faire="periode-stats"][data-jours="30"]');
    await page.waitForTimeout(1200);
    const onglet = await page.evaluate(() => ({
      actif: (document.querySelector('[data-faire="periode-stats"][data-jours="30"]') || {}).className,
      points: ETAT && ETAT.periodeStats,
      sous: /sur 30 jours/.test(document.body.textContent) ? true : false,
    }));
    ok(onglet.actif === 'actif' && onglet.points === 30, 'les onglets 7 / 14 / 30 jours changent la période', JSON.stringify(onglet));
    await page.click('[data-faire="periode-stats"][data-jours="14"]');
    await page.waitForTimeout(900);

    /* ================= 4. le menu et les tiroirs ================= */
    await page.click('#cloche');
    /* le tiroir peint d'abord un squelette : on attend une vraie ligne */
    await page.waitForSelector('#tiroir-notifs #notifs-corps b', { timeout: 10000 });
    ok(await page.locator('#tiroir-notifs').isVisible(), 'la cloche ouvre les notifications');
    const texteNotifs = await page.locator('#tiroir-notifs').innerText();
    ok(/panier|vente|Prix|Diallo|Mbarga/i.test(texteNotifs), 'les notifications reprennent le journal', texteNotifs.slice(0, 80).replace(/\n/g, ' '));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    ok(await page.locator('#tiroir-notifs').isHidden(), 'Échap referme la notification');

    await page.click('#bouton-profil');
    await page.waitForTimeout(300);
    ok(await page.locator('#tiroir-profil').isVisible(), 'le profil ouvre son menu');
    await page.click('#tiroir-profil [data-route-aller="reglages"]');
    await page.waitForTimeout(500);
    ok(/#\/reglages/.test(page.url()), 'le menu du profil mène aux réglages');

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
    await page.click('[data-faire="basculer-groupe"][data-cle="analyse"]');
    await page.waitForTimeout(200);
    ok(!(await page.locator('[data-groupe="analyse"]').getAttribute('class')).includes('ouvert'), 'un groupe du menu se replie');
    await page.click('[data-faire="basculer-groupe"][data-cle="analyse"]');
    await page.waitForTimeout(200);
    ok((await page.locator('[data-groupe="analyse"]').getAttribute('class')).includes('ouvert'), 'et se déplie de nouveau');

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
    await page.goto(B + '/admin#/reglages', { waitUntil: 'load' });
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

    /* ================= 8. le formulaire de contact remplit la boîte ================= */
    /* 8a. le site envoie vraiment : on se sert de la route publique */
    const mauvais = await post('/api/contact', { nom: 'A', mail: 'x', msg: 'court' });
    ok(mauvais.status === 400, 'un message incomplet est refusé (400)', String(mauvais.status));
    const piege = await post('/api/contact', { nom: 'Robot', mail: 'robot@exemple.com', msg: 'achetez chez moi vite', site: 'spam.example' });
    ok(piege.status === 200 && (await piege.json()).discret === true, 'le champ piège écarte le robot sans rien stocker');
    /* le vrai formulaire du site, rempli par un vrai visiteur */
    const site = await navigateur.newPage({ viewport: { width: 1440, height: 900 } });
    await site.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await site.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
    let reponseContact = null;
    site.on('response', async (r) => {
      if (/\/api\/contact$/.test(r.url())) { try { reponseContact = { statut: r.status(), corps: await r.json() }; } catch (e) { reponseContact = { statut: r.status(), corps: {} }; } }
    });
    await site.goto(B + '/index.html?page=contact', { waitUntil: 'load' });
    await site.waitForSelector('.ct-f [name="nom"]', { timeout: 15000 });
    ok(await site.locator('.ct-f [name="site"]').count() === 1, 'le formulaire du site a son champ piège, invisible pour un humain');
    await site.fill('.ct-f [name="nom"]', 'A');
    await site.fill('.ct-f [name="mail"]', 'awa.diallo@exemple.com');
    await site.fill('.ct-f [name="msg"]', 'Bonjour, le guide est-il utilisable depuis un téléphone ? Merci.');
    await site.click('.ct-f button[type="submit"]');
    await site.waitForTimeout(500);
    ok(/nom/.test(await site.locator('.ct-f-ko').innerText()) && await site.locator('.ct-f-ko').isVisible(), 'une saisie incomplète est refusée sur place, avec la raison');
    await site.fill('.ct-f [name="nom"]', 'Awa Diallo');
    await site.selectOption('.ct-f [name="sujet"]', 'Avant d’acheter');
    await site.click('.ct-f button[type="submit"]');
    await site.waitForSelector('.ct-f-ok:not([hidden])', { timeout: 15000 });
    ok(/Message reçu/.test(await site.locator('.ct-f-ok').innerText()), 'le visiteur voit « Message reçu » — le message est parti du site');
    ok(await site.inputValue('.ct-f [name="nom"]') === '', 'le formulaire se vide après l’envoi');
    await site.close();
    const corpsEnvoi = (reponseContact && reponseContact.corps) || {};
    ok(reponseContact && reponseContact.statut === 200 && corpsEnvoi.ok === true && /^msg_/.test(corpsEnvoi.id || ''), 'le formulaire du site est reçu (200 + identifiant)', JSON.stringify(reponseContact).slice(0, 90));
    ok(corpsEnvoi.email && corpsEnvoi.email.envoye === false && corpsEnvoi.email.raison === 'cle_absente', 'sans clé Resend, l’envoi d’e-mail est signalé, pas simulé', JSON.stringify(corpsEnvoi.email));
    const boite = await (await fetch(B + '/api/admin/messages', { headers: { Cookie: cookie } })).json();
    ok(boite.messages.length === 1 && boite.nonLus === 1, 'le message est dans la boîte du tableau de bord, non lu', JSON.stringify({ n: boite.messages.length, nonLus: boite.nonLus }));
    ok(boite.messages[0].nom === 'Awa Diallo' && boite.messages[0].texte.indexOf('téléphone') > 0 && boite.messages[0].sujet === 'Avant d’acheter', 'le contenu reçu est intact (nom, sujet, texte)');
    ok(boite.destinataire === 'kheopset@gmail.com', 'le tableau de bord connaît l’adresse de réception', boite.destinataire);

    /* 8b. on la voit, on la lit, on y répond depuis le navigateur */
    await page.goto(B + '/admin#/', { waitUntil: 'load' });
    await page.waitForTimeout(700);
    ok(await page.locator('.menu a[data-route="messages"] .pastille').count() === 1, 'le menu affiche le compteur de messages non lus');
    await page.goto(B + '/admin#/messages', { waitUntil: 'load' });
    await page.waitForSelector('.message-ligne', { timeout: 10000 });
    ok(await page.locator('.message-ligne').count() === 1, 'la boîte de réception liste le message');
    ok(/Avant d’acheter/.test(await page.locator('.liste-messages').innerText()), 'le sujet choisi dans le formulaire s’affiche');
    ok(await page.locator('.message-ligne.non-lu').count() === 1, 'il est marqué non lu (point bleu)');
    await page.click('.message-ligne');
    await page.waitForTimeout(700);
    ok(await page.locator('#reponse-texte').isVisible(), 'le panneau de lecture s’ouvre avec le champ de réponse');
    ok(/utilisable depuis un téléphone/.test(await page.locator('.message-panneau').innerText()), 'le texte complet du visiteur est lisible');
    ok(await page.locator('.message-ligne.non-lu').count() === 0, 'l’ouvrir le marque lu');
    const apresLecture = await (await fetch(B + '/api/admin/messages', { headers: { Cookie: cookie } })).json();
    ok(apresLecture.nonLus === 0, 'le serveur a bien enregistré la lecture');

    /* répondre sans texte : refusé, avec un message clair */
    await page.click('[data-faire="repondre-message"]');
    await page.waitForTimeout(500);
    ok(/Écrivez votre réponse/.test(await page.locator('#toasts').innerText()), 'une réponse vide est refusée avec un message clair');
    await page.fill('#reponse-texte', 'Bonjour Awa, oui : les trois guides se lisent très bien sur téléphone.');
    await page.click('[data-faire="repondre-message"]');
    await page.waitForTimeout(1200);
    ok(/messagerie s’ouvre|Réponse envoyée/.test(await page.locator('#toasts').innerText()), 'la réponse est acceptée et l’envoi est expliqué', (await page.locator('#toasts').innerText()).slice(0, 80));
    ok(/envoyé par e-mail|non envoyé/.test(await page.locator('.message-panneau').innerText()), 'la réponse est conservée dans la conversation');
    const apresReponse = await (await fetch(B + '/api/admin/messages', { headers: { Cookie: cookie } })).json();
    ok(apresReponse.messages[0].reponses.length === 1 && apresReponse.messages[0].statut === 'a_envoyer', 'le serveur garde la réponse, avec son état d’envoi', JSON.stringify({ r: apresReponse.messages[0].reponses.length, s: apresReponse.messages[0].statut }));

    /* marquer non lu / lu */
    await page.click('[data-faire="marquer-message"]');
    await page.waitForTimeout(900);
    ok(await page.locator('.message-ligne.non-lu').count() === 1, 'on peut remettre un message en non lu');
    await page.click('[data-faire="marquer-message"]');
    await page.waitForTimeout(900);
    ok(await page.locator('.message-ligne.non-lu').count() === 0, 'et le remettre en lu');

    /* un second message, puis suppression du premier */
    await post('/api/contact', { nom: 'Serge Mbarga', mail: 'serge.mbarga@exemple.com', sujet: 'Facture', msg: 'Puis-je recevoir une facture au nom de ma société ? Merci.' });
    await page.goto(B + '/admin#/messages', { waitUntil: 'load' });
    await page.reload({ waitUntil: 'load' }); /* même adresse : on force la relecture */
    await page.waitForTimeout(500);
    await page.waitForFunction(() => document.querySelectorAll('.message-ligne').length === 2, { timeout: 8000 }).catch(() => {});
    ok(await page.locator('.message-ligne').count() === 2, 'un deuxième message arrive dans la même boîte', 'lignes : ' + await page.locator('.message-ligne').count());
    await page.click('.message-ligne');
    await page.waitForTimeout(600);
    await page.click('[data-faire="supprimer-message"]');
    await page.waitForTimeout(400);
    ok(await page.locator('.dialogue').isVisible(), 'supprimer demande confirmation');
    await page.click('.dialogue .pied .btn.rouge');
    await page.waitForTimeout(1000);
    ok(await page.locator('.message-ligne').count() === 1, 'le message supprimé quitte la liste');
    const boiteFin = await (await fetch(B + '/api/admin/messages', { headers: { Cookie: cookie } })).json();
    ok(boiteFin.messages.length === 1, 'et il a bien disparu du stockage', String(boiteFin.messages.length));

    /* 8c. les réglages de réponse servent vraiment */
    await page.goto(B + '/admin#/reglages', { waitUntil: 'load' });
    await page.waitForSelector('#r-email', { timeout: 10000 });
    await page.fill('#r-nom', 'Kheops Set');
    await page.fill('#r-email', 'reponse@kheops-set.com');
    await page.fill('#r-signature', 'Kheops Set · WhatsApp +237 654 172 703');
    await page.evaluate(() => { const c = document.getElementById('r-accuse'); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); });
    await page.click('[data-faire="enregistrer-reglages"]');
    await page.waitForTimeout(1100);
    const reg = await (await fetch(B + '/api/admin/reglages', { headers: { Cookie: cookie } })).json();
    ok(reg.reglages.emailReponse === 'reponse@kheops-set.com' && reg.reglages.accuserReception === true, 'les réglages de réponse sont enregistrés', JSON.stringify(reg.reglages));
    ok(/Pas encore branchée|non branchée/.test(await page.locator('#vue').innerText()), 'la page dit franchement que l’alerte e-mail n’est pas branchée');
    /* le bouton de test : sans clé, il doit le dire, pas échouer en silence */
    ok(await page.locator('[data-faire="tester-mail"]').count() === 1, 'la page Réglages propose « Envoyer un e-mail de test »');
    await page.click('[data-faire="tester-mail"]');
    await page.waitForTimeout(1500);
    const resultatMail = await page.locator('#resultat-mail').innerText();
    ok(/Aucune clé Resend|RESEND_API_KEY/i.test(resultatMail), 'sans clé, le test explique quoi faire au lieu d’échouer en silence', resultatMail.slice(0, 90).replace(/\n/g, ' '));
    const journalReg = await (await fetch(B + '/api/admin/journal?limit=20', { headers: { Cookie: cookie } })).json();
    ok(journalReg.evenements.some((e) => /Réglages de réponse/.test(e.texte || '')), 'l’enregistrement laisse une trace dans le journal');

    /* 8d. ajouter un contact à la main */
    await page.goto(B + '/admin#/contact-ajout', { waitUntil: 'load' });
    await page.waitForSelector('#c-prenom', { timeout: 10000 });
    await page.fill('#c-prenom', 'Nadia');
    await page.fill('#c-nom', 'Sow');
    await page.fill('#c-email', 'pas-une-adresse');
    await page.click('[data-faire="ajouter-contact"]');
    await page.waitForTimeout(700);
    ok(/adresse e-mail ne semble pas valide/.test(await page.locator('#toasts').innerText()), 'une adresse fausse est refusée, sans être enregistrée');
    await page.fill('#c-email', 'nadia.sow@exemple.com');
    await page.fill('#c-tel', '781234567');
    await page.fill('#c-note', 'Rencontrée sur WhatsApp, rappeler lundi.');
    await page.click('[data-faire="ajouter-contact"]');
    await page.waitForTimeout(1200);
    const leads = await (await fetch(B + '/api/admin/leads?limit=1000', { headers: { Cookie: cookie } })).json();
    ok(leads.paniers.some((l) => l.prenom === 'Nadia' && l.etape === 'manuel'), 'le contact ajouté rejoint la liste des clients');
    const csvLeads = await (await fetch(B + '/api/admin/export?type=paniers', { headers: { Cookie: cookie } })).text();
    ok(/Nadia/.test(csvLeads), 'et il sort dans l’export CSV');

    /* 8e. une adresse inconnue le dit, et le journal garde les messages */
    await page.goto(B + '/admin#/composants/boutons', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    ok(/Page introuvable/.test(await page.locator('#vue').innerText()), 'une adresse qui n’existe plus affiche « Page introuvable », pas une page vide');
    await page.goto(B + '/admin#/journal', { waitUntil: 'load' });
    await page.waitForTimeout(900);
    ok(/Awa Diallo/.test(await page.locator('#vue').innerText()) || /message/i.test(await page.locator('#vue').innerText()), 'le journal reprend les messages reçus');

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

    /* ================= 9 bis. les animations (v96) ================= */
    await page.goto(B + '/admin#/', { waitUntil: 'load' });
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('.ta', { timeout: 8000 });
    await page.waitForTimeout(900);

    ok(await page.evaluate(() => document.documentElement.getAttribute('data-anim')) === 'oui',
      'les animations sont actives au premier chargement');

    const mouv = await page.evaluate(() => {
      const carte = document.querySelector('.ta');
      const bouton = document.querySelector('.btn');
      const style = getComputedStyle(carte);
      let reduit = false;
      try { reduit = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
      return {
        nom: style.animationName,
        duree: parseFloat(style.animationDuration) || 0,
        survol: getComputedStyle(carte).transitionProperty,
        bouton: getComputedStyle(bouton).transitionProperty,
        reduit,
      };
    });
    ok(/ta-entree|kh-monte/.test(mouv.nom) && mouv.duree > 0 && !mouv.reduit,
      'une carte entre en fondu au chargement', JSON.stringify(mouv));
    const barresAnimees = await page.evaluate(() => {
      const b = document.querySelector('.ta-colonne .ta-barre');
      if (!b) return null;
      const s = getComputedStyle(b);
      return { nom: s.animationName, duree: parseFloat(s.animationDuration) || 0 };
    });
    ok(barresAnimees && barresAnimees.nom === 'ta-pousse' && barresAnimees.duree > 0,
      'les barres du démo poussent depuis le bas', JSON.stringify(barresAnimees));
    const arcAnime = await page.evaluate(() => {
      const a = document.querySelector('.ta-arc');
      if (!a) return null;
      const s = getComputedStyle(a);
      return { nom: s.animationName, duree: parseFloat(s.animationDuration) || 0 };
    });
    ok(arcAnime && arcAnime.nom === 'ta-arc' && arcAnime.duree > 0,
      'la jauge se remplit en un trait', JSON.stringify(arcAnime));
    ok(/transform/.test(mouv.survol) && /transform/.test(mouv.bouton),
      'les cartes et les boutons répondent au survol et au clic');

    const chiffre = await page.evaluate(() => {
      const el = document.querySelector('.ta-valeur');
      return { pris: el.dataset.compteFait || '', texte: el.textContent.trim(), valeur: ETAT && ETAT.stats && ETAT.stats[1] ? ETAT.stats[1].vues : null };
    });
    ok(chiffre.pris === '1' && /^[0-9]/.test(chiffre.texte),
      'le grand chiffre est compté jusqu’à sa valeur', JSON.stringify(chiffre));

    /* la courbe : elle connaît sa longueur, donc le tracé part du début */
    await page.goto(B + '/admin#/graphiques/courbe', { waitUntil: 'load' });
    await page.waitForTimeout(700);
    const courbe = await page.evaluate(() => {
      const trace = document.querySelector('.graphique .serie');
      if (!trace) return null;
      return {
        mesure: Number(trace.style.getPropertyValue('--long')) || 0,
        reelle: Math.round(trace.getTotalLength()),
        nom: getComputedStyle(trace).animationName,
        dash: getComputedStyle(trace).strokeDasharray,
      };
    });
    ok(courbe && courbe.mesure > 100 && Math.abs(courbe.mesure - courbe.reelle) < 24 && courbe.nom === 'kh-trace',
      'la courbe se trace du premier au dernier point', JSON.stringify(courbe));

    /* les barres poussent du sol, les jauges se remplissent */
    await page.goto(B + '/admin#/graphiques/barres', { waitUntil: 'load' });
    await page.waitForTimeout(600);
    const barres = await page.evaluate(() => {
      const b = document.querySelector('.barres .b');
      if (!b) return null;
      const s = getComputedStyle(b);
      /* « bottom » se calcule en pixels : l'origine doit tomber sur le bas de la barre */
      const origine = parseFloat(String(s.transformOrigin).split(' ')[1]) || 0;
      return {
        nom: s.animationName,
        bas: Math.abs(origine - b.getBoundingClientRect().height) < 2.5,
        origine: s.transformOrigin,
        hauteur: Math.round(b.getBoundingClientRect().height),
        secondes: parseFloat(s.animationDelay) || 0,
      };
    });
    ok(barres && barres.nom === 'kh-pousse' && barres.bas && barres.secondes > 0,
      'les barres poussent du sol, l’une après l’autre', JSON.stringify(barres));

    await page.goto(B + '/admin#/reglages', { waitUntil: 'load' });
    await page.waitForTimeout(600);
    ok(await page.locator('[data-anim-bascule]').count() === 1,
      'la bascule « Animations » existe dans Réglages');
    await page.evaluate(() => {
      const c = document.querySelector('[data-anim-bascule]');
      c.checked = false;
      c.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await page.waitForTimeout(300);
    const coupe = await page.evaluate(() => ({
      attr: document.documentElement.getAttribute('data-anim'),
      memoire: (() => { try { return localStorage.getItem('kh_anim'); } catch (e) { return null; } })(),
      carte: getComputedStyle(document.querySelector('.carte')).animationName,
    }));
    ok(coupe.attr === 'non' && coupe.memoire === 'non' && coupe.carte === 'none',
      'la bascule coupe vraiment les animations et s’en souvient', JSON.stringify(coupe));
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(500);
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-anim')) === 'non',
      'après rechargement, les animations restent coupées');
    await page.goto(B + '/admin#/reglages', { waitUntil: 'load' });
    await page.waitForTimeout(500);
    await page.evaluate(() => {
      const c = document.querySelector('[data-anim-bascule]');
      c.checked = true;
      c.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await page.waitForTimeout(300);
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-anim')) === 'oui',
      'et la bascule les rallume');

    /* ================= 9 ter. la tablette (v96) ================= */
    const tablette = await navigateur.newContext({ viewport: { width: 834, height: 1112 }, deviceScaleFactor: 1 });
    const pt = await tablette.newPage();
    const erreursTablette = [];
    pt.on('pageerror', (e) => erreursTablette.push(e.message));
    await pt.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await pt.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
    await pt.goto(B + '/admin', { waitUntil: 'load' });
    await pt.waitForSelector('#porte-mdp');
    await pt.fill('#porte-mdp', MOT);
    await pt.evaluate(() => document.querySelector('[data-faire="entrer"]').click());
    await pt.waitForSelector('.menu .lien');
    for (const route of ['', 'clients', 'tableau-donnees', 'reglages', 'prix']) {
      await pt.goto(B + '/admin#/' + route, { waitUntil: 'load' });
      await pt.waitForTimeout(340);
      const info = await pt.evaluate(() => ({
        debordement: document.documentElement.scrollWidth - innerWidth,
        titre: !!document.querySelector('#vue h1, #vue .marque-page .gros'),
        texte: (document.querySelector('#vue') || {}).textContent.trim().length,
        tableauEntier: (() => {
          const t = document.querySelector('.tableau table');
          if (!t) return true;
          return t.getBoundingClientRect().width <= innerWidth - 20;
        })(),
      }));
      ok(info.debordement <= 1 && info.titre && info.texte > 60 && info.tableauEntier,
        'tablette : « ' + (route || 'vue d’ensemble') + ' » tient, tableau compris', JSON.stringify(info));
    }
    /* sur téléphone, un tableau devient une pile de fiches lisibles */
    const mp2 = await navigateur.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const pm = await mp2.newPage();
    await pm.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await pm.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
    await pm.goto(B + '/admin', { waitUntil: 'load' });
    await pm.waitForSelector('#porte-mdp');
    await pm.fill('#porte-mdp', MOT);
    await pm.evaluate(() => document.querySelector('[data-faire="entrer"]').click());
    await pm.waitForSelector('.menu .lien');
    await pm.goto(B + '/admin#/clients', { waitUntil: 'load' });
    await pm.waitForTimeout(700);
    const fiches = await pm.evaluate(() => {
      const ligne = document.querySelector('.tableau tbody tr');
      const cellule = ligne ? ligne.querySelector('td') : null;
      const tete = document.querySelector('.tableau thead');
      return {
        cellule: cellule ? getComputedStyle(cellule).display : null,
        etiquette: cellule ? getComputedStyle(cellule, '::before').content : null,
        tete: tete ? getComputedStyle(tete).position : null,
        largeur: ligne ? Math.round(ligne.getBoundingClientRect().width) : 0,
      };
    });
    ok((fiches.cellule === 'grid' || fiches.cellule === 'flex') && /PERSONNE|RÉF|RÉFÉRENCE/i.test(fiches.etiquette || '') && fiches.tete === 'absolute',
      'téléphone : chaque ligne de tableau devient une fiche étiquetée', JSON.stringify(fiches));
    ok(fiches.largeur > 0 && fiches.largeur <= 390,
      'téléphone : la fiche tient dans l’écran', String(fiches.largeur));
    ok(erreursTablette.length === 0, 'aucune erreur JavaScript sur tablette', erreursTablette.slice(0, 2).join(' | '));
    await mp2.close();
    await tablette.close();

    /* ================= 9 quater. les valeurs ingrates de la boutique ================= */
    /* c'est la page qui a été photographiée par l'utilisateur : statuts en
       anglais, téléphones d'un seul tenant, montants à zéro, textes longs.
       Rien ne doit sortir de son cadre, et tout doit être lisible. */
    const val = await navigateur.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const pv = await val.newPage();
    const erreursVentes = [];
    pv.on('pageerror', (e) => erreursVentes.push(e.message));
    await pv.route('**://*.googletagmanager.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await pv.route('**://*.google-analytics.com/**', (r) => r.fulfill({ status: 204, body: '' }));
    await pv.goto(B + '/admin', { waitUntil: 'load' });
    await pv.waitForSelector('#porte-mdp');
    await pv.fill('#porte-mdp', MOT);
    await pv.evaluate(() => document.querySelector('[data-faire="entrer"]').click());
    await pv.waitForSelector('.menu .lien');
    await pv.goto(B + '/admin#/ventes', { waitUntil: 'load' });
    await pv.waitForTimeout(1600);
    const ingrat = await pv.evaluate(() => {
      const tableaux = Array.from(document.querySelectorAll('.tableau'));
      const chariow = tableaux.find((t) => /Chariow/i.test((t.closest('.carte') || {}).textContent || ''));
      const txt = chariow ? chariow.textContent : '';
      const deborde = [];
      document.querySelectorAll('.tableau td').forEach((td) => {
        if (td.scrollWidth > td.clientWidth + 1) deborde.push(td.textContent.trim().slice(0, 24));
        const r = td.getBoundingClientRect();
        Array.from(td.querySelectorAll('*')).forEach((el) => {
          if (el.getBoundingClientRect().right > r.right + 1.5) deborde.push('enfant : ' + el.textContent.trim().slice(0, 20));
        });
      });
      return {
        present: !!chariow,
        texte: txt.slice(0, 400),
        deborde: deborde.slice(0, 4),
        page: document.documentElement.scrollWidth - innerWidth,
        lignes: chariow ? chariow.querySelectorAll('tbody tr').length : 0,
      };
    });
    ok(ingrat.present && ingrat.lignes >= 4, 'téléphone : le tableau Chariow est bien là', JSON.stringify({ lignes: ingrat.lignes }));
    ok(ingrat.deborde.length === 0 && ingrat.page <= 1,
      'téléphone : aucune valeur ne sort de son cadre, même avec un titre de guide très long', JSON.stringify(ingrat.deborde));
    ok(/Abandonnée/.test(ingrat.texte) && !/abandoned/.test(ingrat.texte),
      'les statuts de la boutique sont dits en français', ingrat.texte.slice(0, 80));
    ok(/\+\d{3} /.test(ingrat.texte),
      'les téléphones sont lisibles (+237 654 17 27 03, pas 237654172703)');
    ok(/panier vide|gratuit/.test(ingrat.texte) && !/0 XAF/.test(ingrat.texte),
      'un montant à zéro est expliqué, pas affiché « 0 XAF »');
    ok(/3 fois/.test(ingrat.texte),
      'trois tentatives du même visiteur sont regroupées', ingrat.texte.slice(0, 60));
    ok(erreursVentes.length === 0, 'aucune erreur JavaScript sur la page Ventes', erreursVentes.slice(0, 2).join(' | '));

    /* ===== 9 bis. les règles de lisibilité d'un tableau de bord ===== */
    const regles = await pv.evaluate(() => {
      const lum = (c) => { const v = c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      const rgb = (s) => s.match(/\d+/g).slice(0, 3).map(Number);
      const contraste = (a, b) => { const x = lum(rgb(a)), y = lum(rgb(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const carte = document.querySelector('.carte');
      const th = document.querySelector('.tableau th');
      const p = document.querySelector('.haut p') || document.querySelector('.libelle');
      const mesure = () => ({
        etiquette: contraste(th ? getComputedStyle(th).color : '#000', carte ? getComputedStyle(carte).backgroundColor : '#fff'),
        texte: contraste(p ? getComputedStyle(p).color : '#000', carte ? getComputedStyle(carte).backgroundColor : '#fff'),
      });
      const clair = mesure();
      const avant = document.documentElement.getAttribute('data-theme');
      document.documentElement.setAttribute('data-theme', 'dark');
      const sombre = mesure();
      if (avant) document.documentElement.setAttribute('data-theme', avant); else document.documentElement.removeAttribute('data-theme');
      return {
        compact: montantCourt(1234567, 'XAF'),
        petite: montantCourt(3995, 'XAF'),
        clair, sombre,
        attente: esquisseDePage(),
      };
    });
    ok(/1,2 M/.test(regles.compact) && /1[\s\u00a0\u202f]234[\s\u00a0\u202f]567/.test(regles.compact),
      'un grand montant est compact — « 1,2 M FCFA » — et sa valeur exacte reste au survol', regles.compact.slice(0, 90));
    ok(/3[\s\u00a0\u202f]995/.test(regles.petite) && /FCFA/.test(regles.petite), 'un petit montant reste exact — « 3 995 FCFA »', regles.petite.slice(0, 40));
    ok(regles.clair.etiquette >= 4.5 && regles.clair.texte >= 4.5 && regles.sombre.etiquette >= 4.5 && regles.sombre.texte >= 4.5,
      'les textes secondaires restent lisibles dans les deux thèmes (contraste ≥ 4,5:1)',
      'clair ' + regles.clair.etiquette.toFixed(2) + '/' + regles.clair.texte.toFixed(2) + ' · sombre ' + regles.sombre.etiquette.toFixed(2) + '/' + regles.sombre.texte.toFixed(2));
    ok(/esquisse-rangee/.test(regles.attente) && /squelette/.test(regles.attente) && !/chargement/.test(regles.attente),
      "l'attente d'une page a la forme de ce qui arrive : trois cartes, pas une roue seule");
    await val.close();

    /* les montants d'un tableau se lisent à droite, alignés sur la virgule */
    const bureau = await navigateur.newContext({ viewport: { width: 1440, height: 900 } });
    const pb = await bureau.newPage();
    await pb.goto(B + '/admin', { waitUntil: 'load' });
    await pb.waitForSelector('#porte-mdp');
    await pb.fill('#porte-mdp', MOT);
    await pb.evaluate(() => document.querySelector('[data-faire="entrer"]').click());
    await pb.waitForSelector('.menu .lien');
    await pb.goto(B + '/admin#/ventes', { waitUntil: 'load' });
    await pb.waitForTimeout(1600);
    const aligne = await pb.evaluate(() => {
      const nums = Array.from(document.querySelectorAll('.tableau td.num')).filter((td) => td.offsetParent);
      return {
        n: nums.length,
        droite: nums.every((td) => getComputedStyle(td).textAlign === 'right'),
        tabulaire: nums.every((td) => /tabular-nums/.test(getComputedStyle(td).fontVariantNumeric)),
      };
    });
    ok(aligne.n > 0 && aligne.droite, 'sur ordinateur, les montants sont alignés à droite', JSON.stringify(aligne));
    ok(aligne.tabulaire, 'les chiffres sont à chasse fixe (tabular-nums)');
    const sansDonnee = await pb.evaluate(() => sparkline([0, 0, 0]));
    ok(sansDonnee === '', 'une série toute à zéro ne dessine pas de fausse courbe plate', String(sansDonnee).slice(0, 40));
    await bureau.close();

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
    boutique.ferme();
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
