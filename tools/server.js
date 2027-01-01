'use strict';
/* Serveur local (et aperçu) : fichiers statiques + les trois routes de paiement.
   En production sur Vercel, api/*.js sont servis directement : ce fichier ne
   sert qu'au développement, aux contrôles et à l'aperçu.

   node tools/server.js   →   http://localhost:4173 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pay = require('../api/pay');
const checkout = require('../api/checkout');
const webhook = require('../api/webhook/chariow');
const admin = require('../api/admin');
const configPub = require('../api/config');
const hit = require('../api/hit');
const contact = require('../api/contact');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
};

const ALIAS = new Map([['/admin', '/admin.html']]);

const ALLOWED = new Set([
  '/robots.txt', '/sitemap.xml', '/llms.txt',
  '/', '/index.html', '/style.css', '/assets/js/app.js', '/assets/js/covers.js', '/assets/js/ga.js',
  '/assets/js/scroll-top.js', '/assets/js/vendor/gsap.min.js', '/assets/js/vendor/ScrollTrigger.min.js',
  '/assets/fonts/figtree-400.woff2', '/assets/fonts/figtree-500.woff2',
  '/assets/fonts/hanken-grotesk-300.woff2', '/assets/fonts/hanken-grotesk-400.woff2',
  '/assets/fonts/hanken-grotesk-500.woff2', '/assets/fonts/ibm-plex-mono-400.woff2',
  '/assets/fonts/ibm-plex-mono-500.woff2', '/assets/fonts/ibm-plex-mono-600.woff2',
  '/assets/web/capital.webp', '/assets/web/code.webp', '/assets/web/protocole.webp',
  '/assets/web/mascot.webp', '/assets/web/mascot-hi.webp',
  '/assets/web/logo-mark-noir.webp', '/assets/web/logo-mark-blanc.webp',
  '/assets/web/logo-lockup-noir.webp', '/assets/web/logo-lockup-blanc.webp',
  '/assets/web/favicon.ico', '/assets/web/favicon-192.png',
  '/assets/web/apple-touch-icon.png', '/assets/web/icon-maskable-512.png',
  '/assets/web/og-kheops.jpg', '/assets/web/facebook.webp',
  '/assets/web/instagram.webp', '/assets/web/youtube.webp',
  '/assets/web/capital-hi.webp', '/assets/web/code-hi.webp', '/assets/web/protocole-hi.webp',
  '/assets/capital.png', '/assets/code.png', '/assets/protocole.png', '/assets/mascot.png',
  '/admin.html',
]);

/* ---------- lecture du corps, en gardant la version brute ---------- */
function readBody(req, limit) {
  return new Promise((resolve) => {
    const chunks = [];
    let size = 0;
    const stop = () => { resolve({ raw: Buffer.concat(chunks), tooBig: true }); req.destroy(); };
    req.on('data', (c) => { size += c.length; if (size > limit) return stop(); chunks.push(c); });
    req.on('end', () => resolve({ raw: Buffer.concat(chunks), tooBig: false }));
    req.on('error', () => resolve({ raw: Buffer.concat(chunks), tooBig: false }));
  });
}

/* ---------- shim façon Vercel (res.status().json()) ---------- */
function decorate(res) {
  res.status = (n) => { res.statusCode = n; return res; };
  res.json = (o) => {
    if (!res.getHeader('Content-Type')) res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(o));
    return res;
  };
  return res;
}


/* ---- les en-têtes de sécurité de production, servis ici aussi ---------- */
const CSP_PUBLIQUE = [
  "default-src 'self'",
  "script-src 'self' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://region1.google-analytics.com https://api.frankfurter.dev",
  "frame-src 'self'",
  "form-action 'self' https://checkout.chariow.com",
  "base-uri 'self'", "object-src 'none'", "frame-ancestors 'self'",
].join('; ');
const CSP_ADMIN = [
  "default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:", "font-src 'self' data:", "connect-src 'self'",
  "frame-ancestors 'self'", "base-uri 'self'", "object-src 'none'",
].join('; ');
function entetesDeSecurite(res, pathname) {
  const admin = pathname === '/admin' || pathname === '/admin.html';
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=(), usb=(), interest-cohort=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  if (!pathname.startsWith('/api/')) {
    res.setHeader('Content-Security-Policy', admin ? CSP_ADMIN : CSP_PUBLIQUE);
  }
}


/* ---- v100 · les adresses propres, comme en production --------------------
   /boutique, /livre/capital, /aide… sont servies par la page pré-rendue
   correspondante (dossier prerendu/), sinon par la coquille index.html. */
/* v200 : les pages supprimées redirigent, comme en production (301) */
const ANCIENNES = {
  '/boutique': '/', '/aide': '/#questions', '/communaute': '/',
  '/apropos': '/', '/contact': '/#ecrire',
};

const PAGES_PROPRES = {
  '/': 'accueil', '/legal': 'legal', '/commande': 'commande',
};
function fichierPropre(pathname) {
  const p = pathname.replace(/\/+$/, '') || '/';
  let page = PAGES_PROPRES[p];
  if (!page && /^\/livre\/[a-z0-9-]+$/.test(p)) page = 'livre-' + p.split('/')[2];
  if (!page) return null;
  const prerendu = path.join(root, 'prerendu', page + '.html');
  return fs.existsSync(prerendu) ? path.join('prerendu', page + '.html') : 'index.html';
}

const server = http.createServer(async (req, res) => {
  decorate(res);
  const url = new URL(req.url, 'http://localhost');
  const pathname = ALIAS.get(url.pathname) || url.pathname;
  const query = Object.fromEntries(url.searchParams);
  entetesDeSecurite(res, pathname);

  try {
    /* 1 — boutons d'achat : GET /api/pay?p=capital (et /api/pay/capital) */
    if (pathname === '/api/pay' || pathname.startsWith('/api/pay/')) {
      req.query = { ...query };
      if (pathname.startsWith('/api/pay/')) {
        req.query.p = decodeURIComponent(pathname.slice('/api/pay/'.length));
      }
      return await pay(req, res);
    }

    /* 2 — formulaire de commande */
    if (pathname === '/api/checkout') {
      if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Méthode non autorisée.' });
      }
      const { raw, tooBig } = await readBody(req, 4096);
      if (tooBig) return res.status(413).json({ error: 'Requête trop grosse.' });
      const text = raw.toString('utf8');
      try { req.body = text ? JSON.parse(text) : {}; } catch { req.body = {}; }
      req.rawBody = raw;
      return await checkout(req, res);
    }

    /* 3 — Pulse Chariow : corps brut obligatoire pour la signature */
    if (pathname === '/api/webhook/chariow' || pathname === '/api/webhook/chariow/') {
      const { raw, tooBig } = await readBody(req, 64 * 1024);
      if (tooBig) return res.status(413).json({ ok: false, error: 'trop volumineux' });
      req.rawBody = raw;
      return await webhook(req, res);
    }

    /* 3bis — configuration publique (prix et promotions) */
    if (pathname === '/api/config' || pathname === '/api/config.js') {
      return await configPub(req, res);
    }

    /* 3ter — mesure maison */
    if (pathname === '/api/contact' || pathname === '/api/contact/') {
      return contact(req, res);
    }
    if (pathname === '/api/hit') {
      const { raw } = await readBody(req, 4096);
      req.body = raw.toString('utf8');
      return await hit(req, res);
    }

    /* 3quater — tableau de bord */
    if (pathname === '/api/admin' || pathname.startsWith('/api/admin/')) {
      if (req.method !== 'GET') {
        const { raw, tooBig } = await readBody(req, 32 * 1024);
        if (tooBig) return res.status(413).json({ error: 'Requête trop grosse.' });
        req.body = raw.toString('utf8');
      }
      return await admin(req, res);
    }

    /* 3quinquies — les adresses des pages supprimées */
    if (ANCIENNES[pathname.replace(/\/+$/, '') || '/']) {
      res.writeHead(301, { Location: ANCIENNES[pathname.replace(/\/+$/, '') || '/'] });
      return res.end();
    }

    /* 4 — fichiers statiques */
    if (!ALLOWED.has(pathname) && !fichierPropre(pathname) && !/^\/assets\/[a-z0-9\-/]+(\.[a-z0-9]+)*\.(webp|png|jpg|jpeg|ico|woff2|txt|xml|js|css)$/.test(pathname)) {
      /* adresse inconnue : on sert la coquille avec le code 404,
         c'est le routeur qui affiche la page introuvable */
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(fs.readFileSync(path.join(root, 'index.html')));
    }

    const file = path.join(root, fichierPropre(pathname) || (pathname === '/' ? 'index.html' : pathname));
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end('Not found'); }
      const ext = path.extname(file);
      if (['.webp', '.png', '.jpg', '.jpeg', '.ico', '.woff2'].includes(ext)) {
        res.setHeader('Cache-Control', 'public, max-age=300');
      } else {
        res.setHeader('Cache-Control', 'no-store, must-revalidate');
      }
      res.setHeader('Content-Type', types[ext] || 'application/octet-stream');
      res.end(data);
    });
  } catch (e) {
    console.error('[server]', e && e.message);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    }
    res.end(JSON.stringify({ error: 'erreur interne' }));
  }
});

const port = Number(process.env.PORT) || 4173;
server.listen(port, '0.0.0.0', () => console.log('Site prêt sur le port ' + port));
