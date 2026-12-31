'use strict';
/* check-seo.js — porte n°16 : ce que les moteurs de recherche lisent.

   Deux familles de contrôles :
   1. les fichiers et la tête de page (robots.txt, sitemap.xml, index.html) ;
   2. le rendu réel de chaque page, parce que ce site remplit son contenu en
      JavaScript : le titre, la description, l'adresse canonique et les données
      structurées doivent changer d'une page à l'autre, sinon Google ne voit
      qu'une seule page.

   Aucune requête ne sort de la machine : le serveur local sert tout. */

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
const SITE = 'https://kheops-set-seven.vercel.app';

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
  const PORT = await new Promise((r) => portLibre(4194, r));
  /* ---------- 1. robots.txt ---------- */
  console.log('\n1. robots.txt et sitemap.xml');
  const robots = lire('robots.txt');
  ok(/User-agent:\s*\*/i.test(robots), 'robots.txt existe et parle à tous les robots');
  ok(/^Allow:\s*\/$/m.test(robots), 'le site public est ouvert');
  ok(/^Disallow:\s*\/admin$/m.test(robots), 'le tableau de bord est fermé');
  ok(/^Disallow:\s*\/api\/$/m.test(robots), 'les API sont fermées');
  ok(new RegExp('^Sitemap:\\s*' + SITE + '/sitemap\\.xml$', 'm').test(robots), 'le sitemap est annoncé, en adresse absolue');

  const sitemap = lire('sitemap.xml');
  ok(sitemap.startsWith('<?xml'), 'sitemap.xml est un vrai document XML');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  ok(locs.length >= 10, 'le sitemap liste au moins les dix pages du site (' + locs.length + ')');
  ok(locs.every((u) => u.startsWith(SITE + '/')), 'toutes les adresses sont absolues et sur l’hôte canonique');
  ok(locs.some((u) => u.endsWith('/livre/capital')), 'chaque guide a son adresse propre dans le sitemap');
  ok(!locs.some((u) => u.includes('page=')), 'aucune adresse technique ?page= dans le sitemap');
  ok(!locs.some((u) => u.includes('/admin')), 'aucune adresse privée dans le sitemap');
  ok(new Set(locs).size === locs.length, 'aucun doublon dans le sitemap');
  ok(locs.every((u) => /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap)), 'chaque adresse porte une date de mise à jour');

  /* ---------- 2. la tête de page, servie à tous ---------- */
  console.log('\n2. La tête de page d’index.html');
  const html = lire('index.html');
  ok(/<html lang="fr">/.test(html), 'la langue de la page est déclarée (fr)');
  ok(/<meta charset="UTF-8">/.test(html), 'l’encodage est déclaré en premier');
  ok(/<link rel="canonical" href="https:\/\//.test(html), 'adresse canonique absolue');
  ok(/<meta property="og:image" content="https:\/\//.test(html), 'image d’aperçu social en adresse ABSOLUE');
  ok(/og:image:width" content="1200"/.test(html) && /og:image:height" content="630"/.test(html), 'dimensions de l’image d’aperçu déclarées (1200 × 630)');
  ok(/<meta property="og:url"/.test(html) && /<meta property="og:locale" content="fr_FR"/.test(html), 'og:url et og:locale présents');
  ok(/<meta name="twitter:card" content="summary_large_image"/.test(html), 'carte Twitter/X en grande image');
  ok(/<meta name="robots" content="index,follow/.test(html), 'indexation et suivi autorisés par défaut');
  ok(/<meta name="viewport"/.test(html), 'viewport mobile déclaré');
  ok((html.match(/<h1/g) || []).length === 0, 'aucun h1 en dur : chaque page pose le sien');
  ok(!/<script>[\s\S]*?<\/script>/.test(html), 'aucun script en ligne (condition d’une CSP stricte)');

  const og = (html.match(/<meta property="og:image" content="([^"]+)"/) || [])[1] || '';
  const fichierOg = path.join(root, og.replace(SITE + '/', ''));
  ok(fs.existsSync(fichierOg), 'l’image d’aperçu existe vraiment dans le dépôt', og);

  /* données structurées stables */
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  ok(ld.length >= 1, 'index.html pose des données structurées');
  let graphe = null;
  try { graphe = JSON.parse(ld.join('')); } catch (e) { /* vu plus bas */ }
  ok(!!graphe, 'ces données structurées sont du JSON valide');
  const types = graphe ? ((graphe['@graph'] || [graphe]).map((x) => x['@type'])) : [];
  ok(types.includes('Organization'), 'l’organisation est décrite');
  ok(types.includes('WebSite'), 'le site est décrit');
  const org = graphe ? (graphe['@graph'] || [graphe]).find((x) => x['@type'] === 'Organization') || {} : {};
  ok(!!org.name && !!org.url && !!org.logo, 'nom, adresse et logo de l’organisation');
  ok(Array.isArray(org.sameAs) && org.sameAs.length >= 4, 'les réseaux sociaux sont reliés (sameAs)');

  /* ---------- 3. les polices ne partent plus chez Google ---------- */
  console.log('\n3. Vitesse et vie privée des polices');
  const css = lire('style.css');
  ok(!/fonts\.googleapis\.com/.test(css), 'aucun appel à Google Fonts depuis la feuille de style');
  ok(!/@import/.test(css.slice(0, 400)), 'aucun @import : rien ne bloque le premier rendu');
  ok(/@font-face\{font-family:'DM Sans'/.test(css) && /@font-face\{font-family:'Manrope'/.test(css), 'les deux familles sont déclarées localement');
  ok((css.match(/font-display:swap/g) || []).length >= 4, 'font-display:swap partout (le texte s’affiche tout de suite)');
  const polices = ['dm-sans-latin.woff2', 'dm-sans-latin-ext.woff2', 'manrope-latin.woff2', 'manrope-latin-ext.woff2'];
  ok(polices.every((f) => fs.existsSync(path.join(root, 'assets/web/fonts', f))), 'les quatre fichiers de police sont dans le dépôt');
  ok(polices.filter((f) => fs.statSync(path.join(root, 'assets/web/fonts', f)).size > 1000).length === 4, 'les fichiers ne sont pas vides');
  ok(/rel="preload" as="font"[^>]*manrope-latin\.woff2/.test(html) && /rel="preload" as="font"[^>]*dm-sans-latin\.woff2/.test(html), 'les deux polices du premier écran sont préchargées');

  /* ---------- 4. le rendu, page par page ---------- */
  console.log('\n4. Chaque page dit qui elle est');
  const srv = spawn(process.execPath, [path.join(root, 'tools/server.js')], {
    env: { ...process.env, PORT: String(PORT), ADMIN_PASSWORD: 'seo-controle' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let bavardage = '';
  srv.stderr.on('data', (d) => { bavardage += String(d); });
  if (!(await attendreServeur('http://127.0.0.1:' + PORT, 45000))) {
    srv.kill();
    throw new Error('le serveur de contrôle n’a pas répondu en 45 s' + (bavardage ? ' — ' + bavardage.slice(0, 200) : ''));
  }

  const nav = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await nav.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const pages = [
    ['accueil', ''],
    ['boutique', 'boutique'],
    ['livre capital', 'livre/capital'],
    ['livre code', 'livre/code'],
    ['aide', 'aide'],
    ['communaute', 'communaute'],
    ['apropos', 'apropos'],
    ['contact', 'contact'],
    ['legal', 'legal'],
  ];
  const titres = new Set();
  const descriptions = new Set();
  const violations = [];
  page.on('securitypolicyviolation', (e) => violations.push(e.violatedDirective + ' ' + e.blockedURI));

  for (const [nom, q] of pages) {
    const erreurs = [];
    const pageErrors = (e) => erreurs.push(e.message);
    page.on('pageerror', pageErrors);
    await page.goto('http://127.0.0.1:' + PORT + '/' + q, { waitUntil: 'networkidle' });
    await page.waitForTimeout(350);
    const m = await page.evaluate(() => {
      const un = (s) => (document.querySelector(s) || {}).content || '';
      return {
        titre: document.title,
        desc: un('meta[name=description]'),
        canon: (document.querySelector('link[rel=canonical]') || {}).href || '',
        robots: un('meta[name=robots]'),
        ogUrl: un('meta[property="og:url"]'),
        ogImg: un('meta[property="og:image"]'),
        h1: [...document.querySelectorAll('#app h1')].map((h) => h.textContent.trim().slice(0, 60)),
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')]
          .map((s) => { try { const j = JSON.parse(s.textContent); return (j['@graph'] || [j]).map((x) => x['@type']); } catch (e) { return ['INVALIDE']; } })
          .flat(),
      };
    });
    page.off('pageerror', pageErrors);

    const etiquette = nom.padEnd(13);
    ok(m.titre && m.titre.length >= 20 && m.titre.length <= 70, etiquette + 'titre présent et bien calibré (' + m.titre.length + ')', m.titre);
    ok(m.desc.length >= 70 && m.desc.length <= 170, etiquette + 'description de 70 à 170 signes (' + m.desc.length + ')', m.desc.slice(0, 60));
    ok(m.canon.startsWith(SITE + '/'), etiquette + 'adresse canonique absolue', m.canon);
    ok(m.ogUrl === m.canon, etiquette + 'og:url = adresse canonique');
    ok(m.ogImg.startsWith(SITE + '/'), etiquette + 'aperçu social en adresse absolue');
    ok(m.robots.startsWith('index'), etiquette + 'page indexable');
    ok(m.h1.length === 1, etiquette + 'un seul h1', m.h1.join(' | '));
    ok(m.ld.every((t) => t !== 'INVALIDE'), etiquette + 'données structurées valides', m.ld.join('+'));
    ok(erreurs.length === 0, etiquette + 'aucune erreur JavaScript', erreurs[0]);
    titres.add(m.titre); descriptions.add(m.desc);
  }

  ok(titres.size === pages.length, 'les neuf titres sont tous différents', titres.size + ' titres pour ' + pages.length + ' pages');
  ok(descriptions.size === pages.length, 'les neuf descriptions sont toutes différentes', descriptions.size + '/' + pages.length);

  /* fiche produit : une offre chiffrée, lisible par Google */
  await page.goto('http://127.0.0.1:' + PORT + '/livre/capital', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const offre = await page.evaluate(() => {
    const blocs = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((s) => { try { return JSON.parse(s.textContent); } catch (e) { return null; } })
      .filter(Boolean).map((j) => j['@graph'] || [j]).flat();
    return blocs.find((x) => x['@type'] === 'Product') || null;
  });
  ok(!!offre, 'la fiche d’un guide pose une donnée « Product »');
  ok(offre && offre.offers && offre.offers.priceCurrency === 'XAF' && Number(offre.offers.price) > 0, 'l’offre porte un prix en FCFA', offre && offre.offers && offre.offers.price);
  ok(offre && offre.offers.availability === 'https://schema.org/InStock', 'le guide est annoncé disponible');
  ok(offre && /^https:\/\//.test(offre.image || ''), 'l’image du produit est en adresse absolue');

  /* accueil : les questions fréquentes sont lisibles par Google */
  await page.goto('http://127.0.0.1:' + PORT + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const faqLd = await page.evaluate(() => {
    const blocs = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((s) => { try { return JSON.parse(s.textContent); } catch (e) { return null; } })
      .filter(Boolean).map((j) => j['@graph'] || [j]).flat();
    return blocs.find((x) => x['@type'] === 'FAQPage') || null;
  });
  ok(!!faqLd && faqLd.mainEntity.length >= 5, 'l’accueil décrit ses questions fréquentes', faqLd && faqLd.mainEntity.length);
  ok(faqLd && faqLd.mainEntity.every((q) => q.name && q.acceptedAnswer && q.acceptedAnswer.text), 'chaque question porte sa réponse');

  /* page introuvable et page de commande : hors index */
  for (const [nom, q] of [['page introuvable', '?page=zzz'], ['page de commande', '?page=commande']]) {
    await page.goto('http://127.0.0.1:' + PORT + '/' + q, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const r = await page.evaluate(() => (document.querySelector('meta[name=robots]') || {}).content || '');
    ok(r.startsWith('noindex'), nom + ' : noindex (elle n’a rien à faire dans les résultats)');
  }

  ok(violations.length === 0, 'aucune violation de la politique de sécurité pendant la visite', violations.slice(0, 2).join(' ; '));

  /* ---------- 5. ce que voient les robots qui n'exécutent pas JavaScript ---------- */
  console.log('\n5. Le contenu existe-t-il sans JavaScript (robots des IA) ?');
  const sansJS = await nav.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
  const muet = await sansJS.newPage();
  const exigence = [
    ['/', 'Bâtis la vie', 12000],
    ['/boutique', 'chaque étape', 2000],
    ['/livre/capital', 'Le Capital du Bâtisseur', 8000],
    ['/aide', 'Deux minutes', 3000],
    ['/communaute', 'ensemble', 800],
    ['/apropos', 'Les idées', 2000],
    ['/contact', 'Une question', 800],
    ['/legal', 'Mentions légales', 3000],
  ];
  for (const [chemin, attendu, minimum] of exigence) {
    await muet.goto('http://127.0.0.1:' + PORT + chemin, { waitUntil: 'load' });
    const vue = await muet.evaluate(() => ({
      texte: (document.body.innerText || '').replace(/\s+/g, ' ').trim(),
      h1: (document.querySelector('h1') || {}).textContent || '',
      titre: document.title,
      canon: (document.querySelector('link[rel=canonical]') || {}).href || '',
      ld: document.querySelectorAll('script[type="application/ld+json"]').length,
    }));
    const nom = (chemin === '/' ? 'accueil' : chemin.slice(1)).padEnd(16);
    ok(vue.texte.includes(attendu), nom + 'le texte est dans le HTML, sans JavaScript', vue.texte.slice(0, 40));
    ok(vue.texte.length >= minimum, nom + 'assez de contenu pour être cité (' + vue.texte.length + ' signes)');
    ok(vue.h1.trim().length > 3, nom + 'un titre de page lisible', vue.h1.trim().slice(0, 30));
    ok(vue.titre.length > 15, nom + 'un titre de document', vue.titre.slice(0, 40));
    ok(vue.canon.startsWith(SITE + '/'), nom + 'adresse canonique pré-rendue');
    ok(vue.ld >= 2, nom + 'les données structurées sont dans le HTML', String(vue.ld));
  }

  /* llms.txt : la carte du site pour les agents */
  const llms = fs.readFileSync(path.join(root, 'llms.txt'), 'utf8');
  ok(llms.startsWith('# '), 'llms.txt existe et commence par son titre');
  ok(llms.includes(SITE + '/livre/capital'), 'llms.txt donne l’adresse de chaque guide');
  ok(llms.includes('kheopset@gmail.com'), 'llms.txt donne un contact');
  ok(llms.length > 800, 'llms.txt décrit vraiment le site (' + llms.length + ' signes)');

  /* les anciennes adresses restent valables */
  const ancien = await page.goto('http://127.0.0.1:' + PORT + '/?page=livre&id=code', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const rattrapage = await page.evaluate(() => ({
    h1: (document.querySelector('h1') || {}).textContent || '',
    canon: (document.querySelector('link[rel=canonical]') || {}).href || '',
  }));
  ok(ancien.status() === 200 && rattrapage.h1.includes('Code'), 'un ancien lien ?page=… fonctionne toujours');
  ok(rattrapage.canon.endsWith('/livre/code'), 'et il pointe vers la nouvelle adresse canonique', rattrapage.canon);

  await nav.close();

  srv.kill();

  console.log('\ncheck-seo.js : ' + pass + ' contrôles de référencement et de partage' + (fails.length ? ' — ' + fails.length + ' ÉCHEC(S)' : ''));
  if (fails.length) { fails.forEach((f) => console.log('   ! ' + f)); process.exit(1); }
}

main().catch((e) => { console.error('check-seo.js : ' + e.message); process.exit(1); });
