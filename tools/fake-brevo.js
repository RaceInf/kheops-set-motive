'use strict';
/* tools/fake-brevo.js — une fausse API Brevo (v3/smtp/email) pour les contrôles.
   Elle enregistre chaque e-mail et répond comme la vraie : {"messageId":"…"} en
   201, ou une erreur JSON quand on le lui demande.

   Usage :
     const brevo = fakeBrevo();
     brevo.refuse('Sender not valid', 400);
     await brevo.ecoute();
     brevo.envoyes
*/

const http = require('http');

function fakeBrevo() {
  const envoyes = [];
  let refus = null;

  const serveur = http.createServer((req, res) => {
    let corps = '';
    req.on('data', (c) => { corps += c; });
    req.on('end', () => {
      res.setHeader('Content-Type', 'application/json');
      const entetes = req.headers || {};
      if ((req.url || '').indexOf('/v3/smtp/email') !== 0) {
        res.writeHead(404); res.end(JSON.stringify({ message: 'Not found' })); return;
      }
      if (!/^xkeysib-/.test(String(entetes['api-key'] || ''))) {
        res.writeHead(401); res.end(JSON.stringify({ code: 'unauthorized', message: 'Key not found' })); return;
      }
      if (refus) {
        res.writeHead(refus.statut || 400);
        res.end(JSON.stringify({ code: 'invalid_parameter', message: refus.message }));
        return;
      }
      let donnees = {};
      try { donnees = JSON.parse(corps || '{}'); } catch (e) { donnees = {}; }
      envoyes.push(Object.assign({ recu: new Date().toISOString() }, donnees));
      res.writeHead(201);
      res.end(JSON.stringify({ messageId: '<test-' + envoyes.length + '@brevo>' }));
    });
  });

  return {
    serveur,
    envoyes,
    refuse: (message, statut) => { refus = { message: String(message), statut: statut || 400 }; },
    accepte: () => { refus = null; },
    ecoute: () => new Promise((r) => serveur.listen(0, '127.0.0.1', r)),
    port: () => serveur.address().port,
    url: () => 'http://127.0.0.1:' + serveur.address().port,
    ferme: () => serveur.close(),
  };
}

module.exports = fakeBrevo;
