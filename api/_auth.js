'use strict';
/* ==========================================================================
   api/_auth.js — la porte du tableau de bord.

   Un seul mot de passe, posé en variable d'environnement (ADMIN_PASSWORD).
   La session est un cookie signé (HMAC-SHA256), sans état côté serveur :
     valeur = base64url({exp}).signature
   Rien n'est stocké, donc rien à révoquer côté base : changer le mot de passe
   ou ADMIN_SECRET invalide toutes les sessions existantes.
   ========================================================================== */

const crypto = require('crypto');
const store = require('./_store');

const COOKIE = 'kh_admin';
const DUREE_H = 8;               // heures
const MAX_ESSAIS = 5;            // par fenêtre
const FENETRE_S = 15 * 60;

function configure() {
  return !!process.env.ADMIN_PASSWORD;
}

function secret() {
  if (process.env.ADMIN_SECRET) return process.env.ADMIN_SECRET;
  if (!process.env.ADMIN_PASSWORD) return '';
  return crypto.createHash('sha256').update('kheops-admin::' + process.env.ADMIN_PASSWORD).digest('hex');
}

const b64 = (buf) => Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const deb64 = (txt) => Buffer.from(String(txt).replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');

function signe(payload) {
  const corps = b64(JSON.stringify(payload));
  const mac = crypto.createHmac('sha256', secret()).update(corps).digest('hex');
  return corps + '.' + mac;
}

function verifie(jeton) {
  if (!jeton || !secret()) return null;
  const [corps, mac] = String(jeton).split('.');
  if (!corps || !mac) return null;
  const attendu = crypto.createHmac('sha256', secret()).update(corps).digest('hex');
  const a = Buffer.from(mac, 'hex');
  const b = Buffer.from(attendu, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  let payload = null;
  try { payload = JSON.parse(deb64(corps)); } catch { return null; }
  if (!payload || !payload.exp || payload.exp < Date.now()) return null;
  return payload;
}

function lireCookies(req) {
  const brut = String((req.headers && req.headers.cookie) || '');
  const out = {};
  brut.split(';').forEach((paire) => {
    const i = paire.indexOf('=');
    if (i > 0) out[paire.slice(0, i).trim()] = decodeURIComponent(paire.slice(i + 1).trim());
  });
  return out;
}

function session(req) {
  return verifie(lireCookies(req)[COOKIE]);
}

function cookieDeSession() {
  const exp = Date.now() + DUREE_H * 3600 * 1000;
  const valeur = signe({ exp, role: 'proprietaire' });
  return COOKIE + '=' + valeur + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + DUREE_H * 3600 +
    (process.env.NODE_ENV === 'production' || process.env.VERCEL ? '; Secure' : '');
}

function cookieVide() {
  return COOKIE + '=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' + (process.env.VERCEL ? '; Secure' : '');
}

function memeMotDePasse(fourni) {
  const attendu = String(process.env.ADMIN_PASSWORD || '');
  const a = Buffer.from(String(fourni == null ? '' : fourni));
  const b = Buffer.from(attendu);
  if (!attendu || a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/* Frein contre les essais en série : 5 tentatives par quart d'heure et par IP.
   Redis quand il est là, sinon la mémoire de l'instance. */
const essaisMemoire = new Map();

function ipDe(req) {
  const h = req.headers || {};
  const fwd = String(h['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || String(h['x-real-ip'] || '') || (req.socket && req.socket.remoteAddress) || 'inconnu';
}

async function tropDEssais(req) {
  const ip = ipDe(req);
  const cle = 'kh:essais:' + ip;
  try {
    if (store.disponible()) {
      const n = await store.cmd('INCR', cle);
      if (n === 1) await store.cmd('EXPIRE', cle, FENETRE_S);
      return n > MAX_ESSAIS;
    }
  } catch (e) { /* Redis indisponible : on retombe sur la mémoire */ }
  const maintenant = Date.now();
  const entree = essaisMemoire.get(ip) || { n: 0, fin: maintenant + FENETRE_S * 1000 };
  if (maintenant > entree.fin) { entree.n = 0; entree.fin = maintenant + FENETRE_S * 1000; }
  entree.n += 1;
  essaisMemoire.set(ip, entree);
  return entree.n > MAX_ESSAIS;
}

async function reinitialiseEssais(req) {
  const ip = ipDe(req);
  essaisMemoire.delete(ip);
  try { if (store.disponible()) await store.cmd('DEL', 'kh:essais:' + ip); } catch (e) {}
}

module.exports = {
  configure,
  session,
  cookieDeSession,
  cookieVide,
  memeMotDePasse,
  tropDEssais,
  reinitialiseEssais,
  ipDe,
  COOKIE,
};
