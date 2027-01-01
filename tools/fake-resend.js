'use strict';
/* tools/fake-resend.js — une fausse API Resend pour les contrôles.
   Elle enregistre chaque e-mail reçu et répond comme la vraie : {"id":"…"} en
   200, ou une erreur JSON quand on le lui demande. Aucun octet ne sort.

   Usage :
     const resend = fakeResend();          // accepte tout
     resend.refuse('testing emails');      // refuse avec ce message (403)
     await resend.ecoute();
     resend.envoyes                          // la liste des e-mails reçus
*/

const http = require('http');

function fakeResend() {
  const envoyes = [];
  let refus = null; /* { message, statut } */

  const serveur = http.createServer((req, res) => {
    let corps = '';
    req.on('data', (c) => { corps += c; });
    req.on('end', () => {
      res.setHeader('Content-Type', 'application/json');
      const entetes = req.headers || {};
      if ((req.url || '').indexOf('/emails') !== 0) {
        res.writeHead(404); res.end(JSON.stringify({ message: 'Not found' })); return;
      }
      if (!/^Bearer re_/.test(String(entetes.authorization || ''))) {
        res.writeHead(401); res.end(JSON.stringify({ message: 'Missing API key', name: 'validation_error' })); return;
      }
      if (refus) {
        res.writeHead(refus.statut || 403);
        res.end(JSON.stringify({ message: refus.message, name: 'validation_error' }));
        return;
      }
      let donnees = {};
      try { donnees = JSON.parse(corps || '{}'); } catch (e) { donnees = {}; }
      envoyes.push(Object.assign({ recu: new Date().toISOString() }, donnees));
      res.writeHead(200);
      res.end(JSON.stringify({ id: 're_test_' + envoyes.length }));
    });
  });

  return {
    serveur,
    envoyes,
    refuse: (message, statut) => { refus = { message: String(message), statut: statut || 403 }; },
    accepte: () => { refus = null; },
    ecoute: () => new Promise((r) => serveur.listen(0, '127.0.0.1', r)),
    port: () => serveur.address().port,
    url: () => 'http://127.0.0.1:' + serveur.address().port,
    ferme: () => serveur.close(),
  };
}

module.exports = fakeResend;
