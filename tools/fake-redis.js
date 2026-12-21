'use strict';
/* tools/fake-redis.js — une fausse base Redis (API REST d'Upstash) pour les
   contrôles et les captures. Aucun octet ne sort de la machine.

   Usage : const base = fakeRedis(); await base.ecoute(); base.url / base.port */

const http = require('http');

function fakeRedis() {
  const kv = new Map(), listes = new Map(), haches = new Map();

  const executer = (args) => {
    const cmd = String(args[0] || '').toUpperCase();
    const cle = args[1];
    const reste = args.slice(2);
    if (cmd === 'GET') return kv.has(cle) ? kv.get(cle) : null;
    if (cmd === 'SET') { kv.set(cle, String(reste[0])); return 'OK'; }
    if (cmd === 'DEL') { kv.delete(cle); listes.delete(cle); haches.delete(cle); return 1; }
    if (cmd === 'INCR') { const n = Number(kv.get(cle) || 0) + 1; kv.set(cle, String(n)); return n; }
    if (cmd === 'EXPIRE') return 1;
    if (cmd === 'HINCRBY') {
      const h = haches.get(cle) || new Map();
      h.set(reste[0], Number(h.get(reste[0]) || 0) + Number(reste[1] || 0));
      haches.set(cle, h);
      return h.get(reste[0]);
    }
    if (cmd === 'HGETALL') {
      const h = haches.get(cle) || new Map();
      const out = [];
      for (const [k, v] of h) out.push(k, String(v));
      return out;
    }
    if (cmd === 'LPUSH') { const l = listes.get(cle) || []; l.unshift(String(reste[0])); listes.set(cle, l); return l.length; }
    if (cmd === 'LTRIM') { const l = listes.get(cle) || []; listes.set(cle, l.slice(Number(reste[0]), Number(reste[1]) + 1)); return 'OK'; }
    if (cmd === 'LRANGE') {
      const l = listes.get(cle) || [];
      const fin = Number(reste[1]) < 0 ? l.length : Number(reste[1]) + 1;
      return l.slice(Number(reste[0]), fin);
    }
    return null;
  };

  const serveur = http.createServer((req, res) => {
    let corps = '';
    req.on('data', (c) => { corps += c; });
    req.on('end', () => {
      let donnees = [];
      try { donnees = JSON.parse(corps || '[]'); } catch (e) { donnees = []; }
      res.setHeader('Content-Type', 'application/json');
      if ((req.url || '').indexOf('/pipeline') === 0) {
        res.end(JSON.stringify((Array.isArray(donnees) ? donnees : []).map((c) => {
          try { return { result: executer(c) }; } catch (e) { return { error: String(e.message) }; }
        })));
        return;
      }
      try { res.end(JSON.stringify({ result: executer(donnees) })); }
      catch (e) { res.writeHead(500); res.end(JSON.stringify({ error: String(e.message) })); }
    });
  });

  return {
    serveur,
    contenu: () => ({ kv, listes, haches }),
    ecoute: () => new Promise((r) => serveur.listen(0, '127.0.0.1', r)),
    port: () => serveur.address().port,
    ferme: () => serveur.close(),
  };
}

module.exports = fakeRedis;
