'use strict';
/* check-pay.js — porte n°7 : le paiement Chariow, de bout en bout, hors ligne.
   Lance une fausse API Chariow, démarre le site avec la configuration branchée
   dessus, puis vérifie chaque route. Aucune requête ne sort vers Internet. */

const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const KEY = 'test_key_ne_doit_jamais_fuir';
const SECRET = 'whsec_test_123';
const LOG_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'kheops-ventes-'));

let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}

/* ---------- fausse API Chariow ---------- */
const seenRequests = [];
const mock = http.createServer((req, res) => {
  let body = '';
  req.on('data', (c) => { body += c; });
  req.on('end', () => {
    let json = {};
    try { json = JSON.parse(body || '{}'); } catch {}
    seenRequests.push({ auth: req.headers.authorization, body: json, path: req.url });
    const send = (code, data) => {
      res.writeHead(code, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    };
    if (req.method !== 'POST' || req.url !== '/v1/checkout') return send(404, { message: 'not found' });
    if (req.headers.authorization !== 'Bearer ' + KEY) return send(401, { message: 'clé invalide' });

    /* La vraie API refuse une session sans prénom, nom, email et téléphone :
       { message, data: [], errors: { "phone.number": ["…"] } }. On copie ce
       comportement, sinon le contrôle ne prouverait rien. */
    const manques = {};
    if (!json.first_name) manques.first_name = ['The first name field is required.'];
    if (!json.last_name) manques.last_name = ['The last name field is required.'];
    if (!json.email) manques.email = ['The email field is required.'];
    if (!json.phone || !json.phone.number) manques['phone.number'] = ['The phone.number field is required.'];
    if (!json.phone || !json.phone.country_code) manques['phone.country_code'] = ['The phone.country code field is required.'];
    if (Object.keys(manques).length) {
      return send(422, { message: 'The ... field is required.', data: [], errors: manques });
    }

    if (json.product_id === 'prd_capital') {
      return send(200, { data: { step: 'payment', purchase: { id: 'pur_cap_1' }, payment: { checkout_url: 'https://payment.chariow.com/c/abc123', currency: 'XAF' } } });
    }
    /* format réel de Chariow : enveloppe Laravel, erreurs par champ */
    if (json.product_id === 'prd_code' && json.email === 'tel@mail.com') {
      return send(422, {
        message: 'The phone.number field must be numeric.',
        data: [],
        errors: { 'phone.number': ['The phone.number field must be numeric.'] },
      });
    }
    if (json.product_id === 'prd_code') {
      return send(422, { message: 'The given data was invalid.', data: [], errors: { email: ['Cette adresse est déjà utilisée par une autre commande.'] } });
    }
    if (json.product_id === 'prd_protocole') return send(200, { data: { step: 'completed', purchase: { id: 'pur_pro_1' } } });
    return send(404, { message: 'produit introuvable' });
  });
});

/* ---------- utilitaires ---------- */
const raw = (url, opt) => fetch(url, Object.assign({ redirect: 'manual' }, opt));
const jsonBody = (url, payload, headers) => fetch(url, {
  method: 'POST',
  redirect: 'manual',
  headers: Object.assign({ 'Content-Type': 'application/json' }, headers || {}),
  body: JSON.stringify(payload),
});

async function main() {
  await new Promise((r) => mock.listen(0, '127.0.0.1', r));
  const mockPort = mock.address().port;
  const port = 4191;

  const env = Object.assign({}, process.env, {
    PORT: String(port),
    CHARIOW_API_KEY: KEY,
    CHARIOW_API_BASE: 'http://127.0.0.1:' + mockPort + '/v1',
    CHARIOW_PRODUCT_CAPITAL: 'prd_capital',
    CHARIOW_PRODUCT_CODE: 'prd_code',
    CHARIOW_PRODUCT_PROTOCOLE: 'prd_protocole',
    CHARIOW_LINK_PROTOCLE: '', // ce guide passe par l'API
    CHARIOW_WEBHOOK_SECRET: SECRET,
    CHARIOW_LOG_DIR: LOG_DIR,
    CHARIOW_CURRENCY: 'XAF',
    PUBLIC_BASE_URL: 'https://kheops-set.test',
  });

  const srv = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], { env, stdio: ['ignore', 'pipe', 'pipe'] });
  let dead = '';
  srv.stderr.on('data', (d) => { dead += d; });
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('le serveur ne démarre pas')), 10000);
    srv.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) { clearTimeout(t); resolve(); } });
    srv.on('exit', () => { clearTimeout(t); reject(new Error('serveur arrêté : ' + dead)); });
  });

  const base = 'http://127.0.0.1:' + port;

  try {
    /* ---- 1. boutons d'achat → passerelle ---- */
    let r = await raw(base + '/api/pay?p=capital');
    ok(r.status === 302, 'bouton d\'achat : redirection', 'statut ' + r.status);
    ok((r.headers.get('location') || '').startsWith('/index.html?page=commande'),
      'sans lien direct, on demande d\'abord prénom + email', r.headers.get('location'));

    /* Chariow exige prénom, nom, email ET téléphone : un email seul ne peut
       pas ouvrir une session. On garde l'email connu pour pré-remplir. */
    r = await raw(base + '/api/pay?p=capital&e=awa%40mail.com');
    const loc = r.headers.get('location') || '';
    ok(r.status === 302 && /page=commande/.test(loc) && /e=awa%40mail\.com/.test(loc),
      'sans prénom ni téléphone : page de commande, email pré-rempli', loc);
    ok(!loc.includes(KEY), 'la clé n\'apparaît pas dans l\'URL');

    r = await raw(base + '/api/pay?p=nimporte');
    ok(r.status === 302 && /^\/$|\/$/.test(new URL(r.headers.get('location') || '/', 'http://x').pathname), 'produit inconnu → accueil');

    r = await fetch(base + '/api/pay?p=capital', { method: 'POST', redirect: 'manual' });
    ok(r.status === 405, 'POST sur /api/pay refusé (405)', 'statut ' + r.status);

    /* ---- 2. formulaire de commande ---- */
    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '654172703' });
    let body = await r.json();
    ok(r.status === 200 && body.step === 'payment', 'formulaire : session créée', JSON.stringify(body).slice(0, 120));
    ok(/^https:\/\/payment\.chariow\.com\//.test(body.checkout_url || ''), 'formulaire : URL https de la passerelle');

    const last = seenRequests[seenRequests.length - 1];
    ok(last && last.auth === 'Bearer ' + KEY, 'la clé part en en-tête Authorization côté serveur');
    ok(last && last.body.payment_currency === 'XAF', 'devise envoyée (XAF)');
    ok(last && last.body.custom_metadata && last.body.custom_metadata.offre === 'capital', 'custom_metadata.offre présent');
    ok(last && /kheops-set\.test/.test(last.body.redirect_url || ''), 'redirect_url de retour configurée');

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'pas-un-email', phone: '654172703' });
    ok(r.status === 400, 'email invalide refusé (400)', 'statut ' + r.status);

    r = await jsonBody(base + '/api/checkout', { product: 'zzz', first_name: 'A', last_name: 'Bamba', email: 'a@b.co', phone: '654172703' });
    ok(r.status === 400, 'produit inconnu refusé (400)', 'statut ' + r.status);

    r = await jsonBody(base + '/api/checkout', { product: 'code', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '654172703' });
    body = await r.json().catch(() => ({}));
    ok(r.status === 422, 'produit refusé par Chariow → 422 relayé', 'statut ' + r.status);
    ok(/déjà utilisée/.test(body.error || ''), 'le message exact de Chariow est relayé (plus de « informations incomplètes »)', JSON.stringify(body));
    ok(body.field === 'email', 'le champ fautif est identifié', JSON.stringify(body.field));

    r = await jsonBody(base + '/api/checkout', { product: 'protocole', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '654172703' });
    body = await r.json();
    ok(r.status === 200 && body.step === 'completed', 'guide gratuit : step completed', JSON.stringify(body));

    /* ce que Chariow exige vraiment part bien dans la requête */
    const sent = seenRequests[seenRequests.length - 1].body;
    ok(sent.first_name === 'Awa' && sent.last_name === 'Diallo', 'prénom et nom transmis à Chariow');
    ok(sent.phone && sent.phone.number === '654172703' && sent.phone.country_code === 'CM',
      'téléphone transmis au format attendu { number, country_code }', JSON.stringify(sent.phone));

    /* téléphone oublié côté formulaire : refus net, en français, sans appeler Chariow */
    const avant = seenRequests.length;
    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com' });
    body = await r.json();
    ok(r.status === 400 && body.field === 'phone' && /téléphone/i.test(body.error || ''),
      'sans téléphone : message clair et champ désigné', JSON.stringify(body));
    ok(seenRequests.length === avant, 'sans téléphone : aucun appel inutile à Chariow');

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: '', last_name: 'Diallo', email: 'awa@mail.com', phone: '654172703' });
    body = await r.json();
    ok(r.status === 400 && body.field === 'first_name' && /prénom/i.test(body.error || ''),
      'sans prénom : message clair et champ désigné', JSON.stringify(body));

    /* le serveur nettoie comme le formulaire : indicatif recopié, zéro initial */
    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '+237 654 17 27 03', country_code: 'CM' });
    ok(r.status === 200, 'numéro saisi avec l’indicatif +237 : nettoyé et accepté', 'statut ' + r.status);
    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '0612345678', country_code: 'FR' });
    body = await r.json();
    ok(r.status === 200 && seenRequests[seenRequests.length - 1].body.phone.number === '612345678',
      'zéro initial français retiré avant l’envoi à Chariow', JSON.stringify(seenRequests[seenRequests.length - 1].body.phone));
    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '123456789', country_code: 'CM' });
    body = await r.json();
    ok(r.status === 400 && /commence par 2 ou 6/.test(body.error || ''), 'préfixe impossible pour le Cameroun refusé', JSON.stringify(body));

    /* le pays choisi compte : la longueur du numéro est vérifiée pays par pays */
    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '070000000000', country_code: 'CI' });
    body = await r.json();
    ok(r.status === 400 && body.field === 'phone' && /Ivoire/.test(body.error || ''),
      'numéro camerounais envoyé avec le pays Côte d’Ivoire : refusé, pays nommé', JSON.stringify(body));

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '0700000000', country_code: 'CI' });
    ok(r.status === 200, 'numéro ivoirien de 10 chiffres accepté', 'statut ' + r.status);

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '65417270', country_code: 'CM' });
    body = await r.json();
    ok(r.status === 400 && body.field === 'phone' && /Cameroun/.test(body.error || '') && /9/.test(body.error || ''),
      'numéro camerounais trop court : le nombre de chiffres est dit', JSON.stringify(body));

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '654172703', country_code: 'ZZ' });
    body = await r.json();
    ok(r.status === 400 && body.field === 'country_code', 'pays inconnu refusé (country_code)', JSON.stringify(body));

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa2', last_name: 'Diallo', email: 'awa@mail.com', phone: '654172703' });
    body = await r.json();
    ok(r.status === 400 && body.field === 'first_name' && /chiffres/.test(body.error || ''),
      'prénom contenant un chiffre refusé', JSON.stringify(body));

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@gmail', phone: '654172703' });
    body = await r.json();
    ok(r.status === 400 && body.field === 'email' && /point/.test(body.error || ''),
      'email sans point dans le domaine refusé, avec la raison', JSON.stringify(body));

    /* une adresse bien formée passe, même si le domaine ressemble à une faute :
       la suggestion est une affaire de navigateur, jamais un refus */
    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@gmial.com', phone: '654172703' });
    ok(r.status === 200, 'adresse bien formée au domaine suspect : acceptée (suggestion non bloquante)', 'statut ' + r.status);

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail..com', phone: '654172703' });
    body = await r.json();
    ok(r.status === 400 && /deux points/.test(body.error || ''), 'double point dans le domaine refusé', JSON.stringify(body));

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@-mail.com', phone: '654172703' });
    body = await r.json();
    ok(r.status === 400 && /caractère interdit/.test(body.error || ''), 'étiquette de domaine invalide refusée', JSON.stringify(body));

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@@mail.com', phone: '654172703' });
    body = await r.json();
    ok(r.status === 400 && body.field === 'email' && /plusieurs @/.test(body.error || ''),
      'email avec deux @ refusé, avec la raison', JSON.stringify(body));

    r = await jsonBody(base + '/api/checkout', { product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '654172703', ap_hp: 'robot' });
    body = await r.json();
    ok(r.status === 400 && /refusé/.test(body.error || ''), 'champ piège rempli : envoi refusé', JSON.stringify(body));

    /* refus de Chariow portant sur un champ imbriqué : traduit et relié au bon champ */
    r = await jsonBody(base + '/api/checkout', { product: 'code', first_name: 'Awa', last_name: 'Diallo', email: 'tel@mail.com', phone: '654172703' });
    body = await r.json();
    ok(r.status === 422 && body.field === 'phone' && /chiffres/i.test(body.error || ''),
      'refus Chariow sur phone.number : traduit et relié au champ téléphone', JSON.stringify(body));
    ok(!('detail' in body), 'le corps brut de Chariow reste caché sans jeton de diagnostic');

    /* ---- 3. Pulse (webhook) ---- */
    const event = JSON.stringify({
      event: 'successful.sale',
      data: {
        id: 'sal_42', status: 'completed', paid_at: '2026-12-18T09:00:00Z',
        customer: { email: 'awa@mail.com', name: 'Awa Diallo' },
        total: { amount: 7990, currency: 'XAF' },
        product: { id: 'prd_capital', name: 'Capital' },
        custom_metadata: { offre: 'capital' },
      },
    });
    const sign = (s) => 'sha256=' + crypto.createHmac('sha256', SECRET).update(s).digest('hex');

    r = await fetch(base + '/api/webhook/chariow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-chariow-signature': sign(event), 'x-pulse-event': 'successful.sale', 'x-pulse-delivery-id': 'dlv_1' },
      body: event,
    });
    body = await r.json();
    ok(r.status === 200 && body.ok === true, 'webhook signé accepté', 'statut ' + r.status);

    const logFile = path.join(LOG_DIR, 'ventes.jsonl');
    const written = fs.existsSync(logFile) ? fs.readFileSync(logFile, 'utf8').trim().split('\n') : [];
    ok(written.length === 1, 'vente journalisée dans ventes.jsonl', written.length + ' ligne(s)');
    let rec = {};
    try { rec = JSON.parse(written[0]); } catch {}
    ok(rec.paid === true && rec.sale && rec.sale.amount === 7990 && rec.sale.email === 'awa@mail.com',
      'contenu de la vente (montant, email, payé)');
    ok(!/card|pan|iban/i.test(written.join('')), 'aucune donnée de carte journalisée');

    r = await fetch(base + '/api/webhook/chariow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-chariow-signature': sign(event), 'x-pulse-event': 'successful.sale', 'x-pulse-delivery-id': 'dlv_1' },
      body: event,
    });
    body = await r.json();
    ok(r.status === 200 && body.duplicate === true, 'rejeu du même delivery-id ignoré');
    ok(fs.readFileSync(logFile, 'utf8').trim().split('\n').length === 1, 'pas de doublon dans le journal');

    r = await fetch(base + '/api/webhook/chariow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-chariow-signature': 'sha256=' + 'a'.repeat(64), 'x-pulse-event': 'successful.sale' },
      body: event,
    });
    ok(r.status === 401, 'signature fausse refusée (401)', 'statut ' + r.status);

    r = await fetch(base + '/api/webhook/chariow', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: event,
    });
    ok(r.status === 401, 'sans signature → refusé (401)', 'statut ' + r.status);

    /* corps modifié après signature */
    const tampered = event.replace('7990', '1');
    r = await fetch(base + '/api/webhook/chariow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-chariow-signature': sign(event), 'x-pulse-event': 'successful.sale', 'x-pulse-delivery-id': 'dlv_2' },
      body: tampered,
    });
    ok(r.status === 401, 'corps modifié après signature → refusé (401)', 'statut ' + r.status);

    /* abandon */
    const abandon = JSON.stringify({ event: 'abandoned.sale', data: { id: 'sal_43', customer: { email: 'b@mail.com' }, total: { amount: 3995, currency: 'XAF' } } });
    r = await fetch(base + '/api/webhook/chariow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-chariow-signature': sign(abandon), 'x-pulse-event': 'abandoned.sale', 'x-pulse-delivery-id': 'dlv_3' },
      body: abandon,
    });
    ok(r.status === 200, 'abandon de panier accepté');
    const lines = fs.readFileSync(logFile, 'utf8').trim().split('\n');
    ok(lines.length === 2 && JSON.parse(lines[1]).paid === false, 'abandon journalisé comme non payé');

    /* le lien de paiement direct est contrôlé juste après, sur un second serveur */
  } finally {
    srv.kill();
    mock.close();
  }

  /* ---- 5. avec un lien de paiement direct configuré ---- */
  const port2 = 4192;
  const srv2 = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], {
    env: Object.assign({}, process.env, {
      PORT: String(port2),
      CHARIOW_LINK_CAPITAL: 'https://kheops-set.chariow.com/p/capital',
      CHARIOW_WEBHOOK_SECRET: SECRET,
      CHARIOW_LOG_DIR: LOG_DIR,
      CHARIOW_API_KEY: '',
      CHARIOW_API_BASE: 'http://127.0.0.1:1/v1',
    }),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('2e serveur : démarrage')), 10000);
    srv2.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) { clearTimeout(t); resolve(); } });
  });
  try {
    let r = await raw('http://127.0.0.1:' + port2 + '/api/pay?p=capital');
    ok(r.status === 302 && r.headers.get('location') === 'https://kheops-set.chariow.com/p/capital',
      'lien direct : « Acheter » ouvre la passerelle en un clic', r.headers.get('location'));

    r = await raw('http://127.0.0.1:' + port2 + '/api/pay?p=code');
    ok(r.status === 302 && /page=commande/.test(r.headers.get('location') || ''),
      'produit non branché : retour à la page de commande');

    r = await jsonBody('http://127.0.0.1:' + port2 + '/api/checkout', {
      product: 'capital', first_name: 'Awa', last_name: 'Diallo', email: 'awa@mail.com', phone: '654172703',
    });
    const body = await r.json();
    ok(r.status === 200 && body.step === 'direct' && /chariow\.com/.test(body.checkout_url || ''),
      'sans clé d\'API, le formulaire bascule sur le lien direct', JSON.stringify(body));
  } finally {
    srv2.kill();
  }

  fs.rmSync(LOG_DIR, { recursive: true, force: true });

  console.log('');
  if (fails.length) {
    console.log('check-pay.js : ' + fails.length + ' échec(s) sur ' + (pass + fails.length));
    fails.forEach((f) => console.log('   · ' + f));
    process.exit(1);
  }
  console.log('check-pay.js : paiement Chariow vérifié (' + pass + ' contrôles)');
  process.exit(0);
}

main().catch((e) => { console.error('check-pay.js : ' + e.message); process.exit(1); });
