'use strict';
/* tools/fake-chariow.js — une fausse API Chariow, pour voir le tableau de bord
   avec de vraies ventes (et de vrais paniers abandonnés) sans toucher à la
   boutique de l'utilisateur. Elle ne sert QUE aux contrôles et aux captures :
   GET /sales renvoie les données les plus ingrates possibles — titres longs,
   téléphones non formatés, statuts en anglais, montants à zéro — pour vérifier
   qu'aucune valeur ne déborde de son cadre. */

function fakeChariow() {
  /* trois paniers abandonnés du même visiteur, comme les renvoie la boutique */
  const ventes = [
    { id: 'sal_001', status: 'abandoned', created_at: '2026-12-21T10:12:00Z', paid_at: null,
      customer: { first_name: 'Awa', last_name: 'Diallo', email: 'awa.diallo@exemple.com', phone: { number: '237654172703' } },
      product: { id: 'prd_09id6x', name: 'Le Capital du Bâtisseur — S’affranchir de la dette familiale et de l’illusion du salaire' },
      total: { amount: 0, currency: 'XAF' } },
    { id: 'sal_002', status: 'abandoned', created_at: '2026-12-21T10:19:00Z', paid_at: null,
      customer: { first_name: 'Awa', last_name: 'Diallo', email: 'awa.diallo@exemple.com', phone: { number: '237654172703' } },
      product: { id: 'prd_09id6x', name: 'Le Capital du Bâtisseur — S’affranchir de la dette familiale et de l’illusion du salaire' },
      total: { amount: 0, currency: 'XAF' } },
    { id: 'sal_003', status: 'abandoned', created_at: '2026-12-21T10:41:00Z', paid_at: null,
      customer: { first_name: 'Awa', last_name: 'Diallo', email: 'awa.diallo@exemple.com', phone: { number: '237654172703' } },
      product: { id: 'prd_09id6x', name: 'Le Capital du Bâtisseur — S’affranchir de la dette familiale et de l’illusion du salaire' },
      total: { amount: 0, currency: 'XAF' } },
    { id: 'sal_004', status: 'pending', created_at: '2026-12-22T08:02:00Z', paid_at: null,
      customer: { first_name: 'awa', last_name: 'boris', email: 'awaboris@exemple.com', phone: { number: '2250743234554' } },
      product: { id: 'prd_9d45hw', name: 'Le Code du Bâtisseur — 7 principes pour penser et agir en leader, pas en suiveur' },
      total: { amount: 3995, currency: 'XAF' } },
    { id: 'sal_005', status: 'paid', created_at: '2026-12-20T17:31:00Z', paid_at: '2026-12-20T17:33:00Z',
      customer: { first_name: 'Fatou', last_name: 'Ndiaye', email: 'fatou.ndiaye@exemple.com', phone: { number: '771234567' } },
      product: { id: 'prd_09id6x', name: 'Le Capital du Bâtisseur — S’affranchir de la dette familiale et de l’illusion du salaire' },
      total: { amount: 7990, currency: 'XAF' } },
    { id: 'sal_006', status: 'completed', created_at: '2026-12-19T09:05:00Z', paid_at: '2026-12-19T09:06:00Z',
      customer: { first_name: 'Koffi', last_name: 'Yao', email: 'koffi.yao@exemple.com', phone: { number: '0712345678' } },
      product: { id: 'prd_9ss1pe', name: 'Le Protocole d’Isolation — six pages pour sortir du bruit' },
      total: { amount: 0, currency: 'XAF' } },
    { id: 'sal_007', status: 'refunded', created_at: '2026-12-18T14:44:00Z', paid_at: '2026-12-18T14:45:00Z',
      customer: { first_name: 'Nadia', last_name: 'Sow', email: 'nadia.sow@exemple.com', phone: { number: '781234567' } },
      product: { id: 'prd_9d45hw', name: 'Le Code du Bâtisseur — 7 principes pour penser et agir en leader, pas en suiveur' },
      total: { amount: 3995, currency: 'XAF' } }
  ];
  const http = require('http');
  let serveur = null;
  let port = 0;
  const ecoute = () => new Promise((resolve, reject) => {
    serveur = http.createServer((req, res) => {
      const url = String(req.url || '');
      if (url.indexOf('/sales') === 0) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ data: ventes }));
        return;
      }
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Not found' }));
    });
    serveur.on('error', reject);
    serveur.listen(0, '127.0.0.1', () => { port = serveur.address().port; resolve(port); });
  });
  return {
    ventes,
    ecoute,
    url: () => 'http://127.0.0.1:' + port,
    ferme: () => { try { serveur.close(); } catch (e) {} },
  };
}

module.exports = fakeChariow;
