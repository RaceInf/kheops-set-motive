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
};

const ALIAS = new Map([['/admin', '/admin.html']]);

const ALLOWED = new Set([
  '/', '/index.html', '/style.css', '/assets/js/app.js', '/assets/js/covers.js',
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

const server = http.createServer(async (req, res) => {
  decorate(res);
  const url = new URL(req.url, 'http://localhost');
  const pathname = ALIAS.get(url.pathname) || url.pathname;
  const query = Object.fromEntries(url.searchParams);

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

    /* 4 — fichiers statiques */
    if (!ALLOWED.has(pathname) && !/^\/assets\/[a-z0-9\-/]+\.(webp|png|jpg|jpeg|ico)$/.test(pathname)) {
      res.writeHead(404);
      return res.end('Not found');
    }

    const file = path.join(root, pathname === '/' ? 'index.html' : pathname);
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end('Not found'); }
      const ext = path.extname(file);
      if (['.webp', '.png', '.jpg', '.jpeg', '.ico'].includes(ext)) {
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
