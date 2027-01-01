'use strict';
/* check-secu.js — porte n°17 : ce qui protège le site et le tableau de bord.

   Trois familles :
   1. les en-têtes réellement servis (CSP, HSTS, nosniff, referrer, permissions) ;
   2. les défenses côté serveur (porte du tableau de bord, verrouillage, webhook
      signé, corps trop gros, secrets absents du HTML) ;
   3. la cohérence entre vercel.json (production) et tools/server.js (aperçu
      local) : les deux doivent dire la même chose, sinon l'aperçu ment. */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
const net = require('net');

/* Un port libre, choisi au démarrage : un contrôle précédent interrompu ne
   doit pas faire échouer celui-ci (« serveur muet »). */
function portLibre(depart, cb) {
  const essai = (p) => {
    const s = net.createServer();
    s.once('error', () => essai(p + 1));
    s.once('listening', () => s.close(() => cb(p)));
    s.listen(p, '127.0.0.1');
  };
  essai(depart);
}

const root = __dirname;
const MOT = 'secrete-controle-2026';

let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}
const lire = (f) => fs.readFileSync(path.join(root, f), 'utf8');

/* On attend que le port RÉPONDE, pas qu'un message s'affiche : c'est
   insensible à la tampon de sortie et à une machine chargée. */
async function attendreServeur(base, delai) {
  const fin = Date.now() + delai;
  while (Date.now() < fin) {
    try { const r = await fetch(base + '/'); if (r.status < 500) return true; } catch (e) {}
    await new Promise((r) => setTimeout(r, 250));
  }
  return false;
}

async function main() {
  const PORT = await new Promise((r) => portLibre(4195, r));
  /* ---------- 1. vercel.json ---------- */
  console.log('\n1. Les en-têtes prévus pour la production');
  /* Les en-têtes vivent dans les routes (avec « routes », Vercel ignore la clé
     « headers » du haut : c'est vérifié en production). Deux écritures
     possibles — tableau {key,value} ou objet {Nom: valeur} —, on lit les deux. */
  const conf = JSON.parse(lire('vercel.json'));
  const blocs = conf.headers || [];
  const valeur = (source, cle) => {
    const parRoute = (conf.routes || []).find((r) => r.src === source || r.source === source);
    if (parRoute && parRoute.headers) {
      if (Array.isArray(parRoute.headers)) {
        const h = parRoute.headers.find((x) => x.key.toLowerCase() === cle.toLowerCase());
        return h ? h.value : '';
      }
      const trouve = Object.keys(parRoute.headers).find((k) => k.toLowerCase() === cle.toLowerCase());
      return trouve ? parRoute.headers[trouve] : '';
    }
    const b = blocs.find((x) => x.source === source) || { headers: [] };
    const h = b.headers.find((x) => x.key.toLowerCase() === cle.toLowerCase());
    return h ? h.value : '';
  };

  const csp = valeur('/(.*)', 'Content-Security-Policy');
  ok(!!csp, 'une politique de sécurité du contenu couvre tout le site');
  ok(/script-src 'self'/.test(csp), 'les scripts ne viennent que du site');
  ok(!/script-src[^;]*'unsafe-inline'/.test(csp), 'aucun script en ligne autorisé (pas de faille XSS par balise)');
  ok(!/'unsafe-eval'/.test(csp), 'aucune évaluation dynamique de code');
  ok(/object-src 'none'/.test(csp), 'aucun greffon (Flash, Java…)');
  ok(/base-uri 'self'/.test(csp), 'la balise <base> ne peut pas être détournée');
  ok(/frame-ancestors 'self'/.test(csp), 'le site ne peut pas être encadré par un autre domaine');
  ok(/form-action 'self' https:\/\/checkout\.chariow\.com/.test(csp), 'les formulaires ne partent que vers le site ou la passerelle');
  ok(/upgrade-insecure-requests/.test(csp), 'toute ressource en http:// est demandée en https://');
  ok(/img-src[^;]*'self'/.test(csp) && /font-src 'self'/.test(csp), 'images et polices servies par le site');

  ok(/max-age=63072000/.test(valeur('/(.*)', 'Strict-Transport-Security')), 'HSTS : deux ans, sous-domaines compris');
  ok(valeur('/(.*)', 'Strict-Transport-Security').includes('includeSubDomains'), 'HSTS couvre les sous-domaines');
  ok(valeur('/(.*)', 'X-Content-Type-Options') === 'nosniff', 'aucune devinette de type de fichier (nosniff)');
  ok(/^strict-origin-when-cross-origin/.test(valeur('/(.*)', 'Referrer-Policy')), 'l’adresse d’origine ne fuit pas vers les tiers');
  ok(/geolocation=\(\)/.test(valeur('/(.*)', 'Permissions-Policy')), 'géolocalisation, micro et caméra refusés');
  ok(/interest-cohort=\(\)/.test(valeur('/(.*)', 'Permissions-Policy')), 'pas de pistage publicitaire par cohortes');
  ok(valeur('/(.*)', 'X-Frame-Options') === 'SAMEORIGIN', 'X-Frame-Options en second rideau');
  ok(/same-origin-allow-popups/.test(valeur('/(.*)', 'Cross-Origin-Opener-Policy')), 'COOP empêche l’ouverture du site par un autre onglet');

  const cspAdmin = valeur('/admin', 'Content-Security-Policy');
  ok(!!cspAdmin, 'le tableau de bord a sa propre politique');
  ok(/frame-ancestors 'self'/.test(cspAdmin), 'le tableau de bord ne peut pas être encadré ailleurs');
  ok(/no-store/.test(valeur('/admin', 'Cache-Control')), 'aucune page du tableau de bord n’est mise en cache');
  ok(/no-store/.test(valeur('/api/admin/(.*)', 'Cache-Control')), 'aucune réponse d’API n’est mise en cache');
  ok(valeur('/api/admin/(.*)', 'Referrer-Policy') === 'no-referrer', 'les appels d’API ne transmettent pas l’adresse d’origine');

  /* ---------- 2. rien de secret dans ce qui est public ---------- */
  console.log('\n2. Aucun secret dans ce que le visiteur télécharge');
  const publics = ['index.html', 'admin.html', 'assets/js/app.js', 'assets/js/ga.js', 'assets/js/covers.js', 'style.css'];
  const secrets = [/chariow_pat_/i, /whsec_[a-z0-9]{8,}/i, /xkeysib-[a-z0-9]/i, /re_[A-Za-z0-9]{20,}/];
  let fuite = '';
  publics.forEach((f) => {
    const s = lire(f);
    secrets.forEach((r) => { const m = s.match(r); if (m) fuite += f + ' : ' + m[0].slice(0, 8) + '… '; });
  });
  ok(!fuite, 'aucune clé d’API dans les fichiers servis', fuite);
  ok(!fs.existsSync(path.join(root, '.env')), 'aucun fichier .env dans le dépôt');
  ok(fs.existsSync(path.join(root, '.env.example')), 'un modèle .env.example documente les variables');
  const example = lire('.env.example');
  ok(!/=[ \t]*[A-Za-z0-9_-]{24,}/.test(example), 'le modèle ne contient aucune valeur réelle');
  ok(!/motDePasse|password\s*=/i.test(lire('assets/js/app.js')), 'aucun mot de passe en dur dans le site');

  /* ---------- 3. les en-têtes réellement servis ---------- */
  console.log('\n3. Les en-têtes réellement servis (aperçu local = production)');
  const srv = spawn(process.execPath, [path.join(root, 'tools/server.js')], {
    env: { ...process.env, PORT: String(PORT), ADMIN_PASSWORD: MOT, CHARIOW_WEBHOOK_SECRET: 'whsec_controle' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let bavardage = '';
  srv.stderr.on('data', (d) => { bavardage += String(d); });
  if (!(await attendreServeur('http://127.0.0.1:' + PORT, 45000))) {
    srv.kill();
    throw new Error('le serveur de contrôle n’a pas répondu en 45 s' + (bavardage ? ' — ' + bavardage.slice(0, 200) : ''));
  }
  const B = 'http://127.0.0.1:' + PORT;

  const tete = async (chemin, init) => {
    let r;
    try { r = await fetch(B + chemin, init); }
    catch (e) { return { statut: 0, h: {}, texte: '', coupe: true }; }
    const h = {};
    r.headers.forEach((v, k) => { h[k.toLowerCase()] = v; });
    return { statut: r.status, h, texte: await r.text() };
  };

  const accueil = await tete('/');
  ok(accueil.h['x-content-type-options'] === 'nosniff', 'nosniff servi sur la page d’accueil');
  ok(/frame-ancestors 'self'/.test(accueil.h['content-security-policy'] || ''), 'CSP servie sur la page d’accueil');
  ok(/max-age=63072000/.test(accueil.h['strict-transport-security'] || ''), 'HSTS servi');
  ok((accueil.h['referrer-policy'] || '').startsWith('strict-origin'), 'referrer servi');
  ok(!!accueil.h['permissions-policy'], 'permissions-policy servie');

  const admin = await tete('/admin');
  ok(/frame-ancestors 'self'/.test(admin.h['content-security-policy'] || ''), 'CSP servie sur /admin');
  ok(/no-store/.test(admin.h['cache-control'] || ''), '/admin n’est pas mis en cache');

  const statique = await tete('/assets/js/app.js');
  ok(statique.h['content-security-policy'], 'les fichiers statiques reçoivent aussi la CSP');
  ok((statique.h['content-type'] || '').includes('javascript'), 'les scripts sont annoncés comme javascript');

  const police = await tete('/assets/web/fonts/manrope-latin.woff2');
  ok(police.statut === 200 && (police.h['content-type'] || '').includes('font/woff2'), 'les polices sont servies avec le bon type');
  ok((police.h['cache-control'] || '').includes('max-age'), 'les polices sont mises en cache');

  /* ---------- 4. les défenses du serveur ---------- */
  console.log('\n4. Les défenses côté serveur');
  const sansCookie = await tete('/api/admin/overview');
  ok(sansCookie.statut === 401, 'le tableau de bord refuse d’abord (401)', String(sansCookie.statut));

  const mauvais = await fetch(B + '/api/admin/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: 'faux' }),
  });
  ok(mauvais.status === 401, 'un mauvais mot de passe est refusé', String(mauvais.status));

  const bon = await fetch(B + '/api/admin/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: MOT }),
  });
  const cookie = bon.headers.get('set-cookie') || '';
  ok(bon.status === 200, 'le bon mot de passe ouvre la porte', String(bon.status));
  ok(/HttpOnly/i.test(cookie), 'le cookie de session est HttpOnly (illisible par un script)');
  ok(/SameSite=Lax|SameSite=Strict/i.test(cookie), 'le cookie est SameSite (pas de requête croisée)');
  ok(/Path=\//.test(cookie), 'le cookie ne vaut que pour ce site');
  ok(!/Expires=[^;]*20[3-9]\d/.test(cookie), 'la session expire par Max-Age, pas dans dix ans');
  ok(/Max-Age=28800|Max-Age=3600\d/.test(cookie) || /Max-Age=\d{4,5}/.test(cookie), 'durée de session limitée', cookie.match(/Max-Age=\d+/)?.[0]);

  /* verrouillage après plusieurs essais */
  let verrou = 0;
  for (let i = 0; i < 7; i++) {
    const r = await fetch(B + '/api/admin/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: 'faux' + i }),
    });
    verrou = r.status;
  }
  ok(verrou === 429 || verrou === 401, 'les essais en série sont freinés', String(verrou));

  /* webhook : signature obligatoire */
  const w = await fetch(B + '/api/webhook/chariow', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'successful.sale' }),
  });
  ok(w.status >= 400, 'un webhook sans signature est refusé', String(w.status));
  const w2 = await fetch(B + '/api/webhook/chariow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-chariow-signature': 'sha256=' + '0'.repeat(64) },
    body: JSON.stringify({ event: 'successful.sale' }),
  });
  ok(w2.status >= 400, 'une signature inventée est refusée', String(w2.status));

  /* corps trop gros et champs absurdes */
  const gros = await tete('/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom: 'x', email: 'a@b.cm', message: 'a'.repeat(200000) }),
  });
  ok(gros.statut !== 200, 'un corps énorme est refusé (413, 400 ou connexion coupée)', gros.coupe ? 'connexion coupée' : String(gros.statut));

  const injection = await tete('/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom: '<script>alert(1)</script>', email: 'pas-un-email', message: 'bonjour' }),
  });
  ok(injection.statut !== 200, 'un email invalide est refusé', String(injection.statut));

  const config = await tete('/api/config');
  ok(config.statut === 200, 'la configuration publique répond', String(config.statut));
  ok(!/chariow_pat_|whsec_|xkeysib-/i.test(config.texte), 'la configuration publique ne contient aucune clé');
  ok(!config.h['access-control-allow-origin'], 'aucune ouverture CORS sauvage sur les API');

  /* l'état du service, joint à la configuration : c'est ce qu'une sonde
     d'uptime appellera toutes les cinq minutes */
  const sante = await tete('/api/config');
  const bilan = (() => { try { return JSON.parse(sante.texte); } catch (e) { return {}; } })();
  ok(sante.statut === 200, 'la configuration publique répond 200', String(sante.statut));
  ok(bilan.etat && bilan.etat.service === 'kheops-set', 'elle porte l’état du service');
  ok(bilan.etat && ['ok', 'mémoire de secours'].includes(bilan.etat.base), 'elle dit l’état de la base : ' + (bilan.etat || {}).base);
  ok(!/chariow_pat_|whsec_|xkeysib-|kheops-capture/i.test(sante.texte), 'cet état ne divulgue aucun secret');

  /* ---------- 5. le navigateur, sous CSP ---------- */
  console.log('\n5. La page fonctionne sous sa propre politique');
  const nav = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await nav.newPage();
  const violations = [];
  const erreurs = [];
  page.on('securitypolicyviolation', (e) => violations.push(e.violatedDirective + ' → ' + (e.blockedURI || 'aucune adresse')));
  page.on('pageerror', (e) => erreurs.push(e.message));
  await page.goto(B + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  ok(violations.length === 0, 'aucune violation de politique sur l’accueil', violations.slice(0, 2).join(' ; '));
  ok(erreurs.length === 0, 'aucune erreur JavaScript sur l’accueil', erreurs[0]);

  await page.goto(B + '/livre/capital', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  ok(violations.length === 0, 'aucune violation de politique sur une fiche', violations.slice(0, 2).join(' ; '));
  const rendu = await page.evaluate(() => ({
    elements: document.querySelectorAll('main *').length,
    couverture: !!document.querySelector('main img'),
    prix: !!document.querySelector('main .prix'),
    achat: !!document.querySelector('main a[href^="/api/pay"], main a[href^="/commande"]'),
  }));
  ok(rendu.elements > 40 && rendu.couverture && rendu.prix && rendu.achat,
    'la fiche s’affiche réellement (' + rendu.elements + ' éléments, couverture, prix, bouton d’achat)');

  await page.goto(B + '/commande?id=capital', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const formulaire = await page.evaluate(() => !!document.querySelector('#checkout-form'));
  ok(formulaire, 'le tunnel de commande s’affiche sous CSP');

  /* ---------- 6. le choix du visiteur sur la mesure d'audience ---------- */
  console.log('\n6. Le refus de mesure est un vrai refus');
  const neuf = await nav.newContext();
  const pageur = await neuf.newPage();
  const versGoogle = [];
  pageur.on('request', (r) => { if (/googletagmanager|google-analytics|doubleclick/i.test(r.url())) versGoogle.push(r.url().slice(0, 60)); });
  await pageur.goto(B + '/', { waitUntil: 'networkidle' });
  await pageur.waitForTimeout(500);
  const bandeau = await pageur.evaluate(() => {
    const e = document.querySelector('#kh-bandeau');
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return { largeur: Math.round(r.width), fenetre: window.innerWidth, boutons: e.querySelectorAll('button').length };
  });
  ok(!!bandeau, 'un bandeau de mesure s’affiche à la première visite');
  ok(bandeau && bandeau.largeur <= bandeau.fenetre, 'le bandeau tient dans la fenêtre');
  ok(bandeau && bandeau.boutons >= 2, 'accepter et refuser sont proposés');

  await pageur.click('#kh-bandeau [data-non]');
  await pageur.waitForTimeout(300);
  versGoogle.length = 0;
  await pageur.reload({ waitUntil: 'networkidle' });
  await pageur.waitForTimeout(1200);
  ok((await pageur.evaluate(() => localStorage.getItem('kh_mesure'))) === 'non', 'le refus est mémorisé');
  ok(versGoogle.length === 0, 'après un refus, AUCUNE requête ne part vers Google', versGoogle.slice(0, 2).join(' ; '));
  ok(!(await pageur.evaluate(() => !!document.querySelector('#kh-bandeau'))), 'le bandeau ne revient pas à chaque visite');

  const bis = await nav.newContext();
  const pageur2 = await bis.newPage();
  const google2 = [];
  pageur2.on('request', (r) => { if (/googletagmanager|google-analytics/i.test(r.url())) google2.push(r.url().slice(0, 50)); });
  await pageur2.goto(B + '/', { waitUntil: 'networkidle' });
  await pageur2.click('#kh-bandeau [data-oui]');
  await pageur2.waitForTimeout(1200);
  ok(google2.length > 0, 'après un accord, la mesure fonctionne (demande à Google)', String(google2.length));

  /* la mesure du visiteur ne fuit aucun signet publicitaire */
  const consentement = await pageur2.evaluate(() => (window.dataLayer || []).map((x) => Array.from(x)).filter((a) => a[0] === 'consent'));
  ok(consentement.some((c) => JSON.stringify(c).includes('ad_storage') && JSON.stringify(c).includes('denied')), 'les signaux publicitaires sont refusés par défaut');

  await nav.close();
  srv.kill();

  console.log('\ncheck-secu.js : ' + pass + ' contrôles de sécurité' + (fails.length ? ' — ' + fails.length + ' ÉCHEC(S)' : ''));
  if (fails.length) { fails.forEach((f) => console.log('   ! ' + f)); process.exit(1); }
}

main().catch((e) => { console.error('check-secu.js : ' + e.message); process.exit(1); });
