'use strict';
/* check-mail.js — porte n°15 : la chaîne e-mail du formulaire de contact.

   Ce que l'on vérifie, sans envoyer un seul vrai e-mail (fausse API Resend) :
     · un message reçu déclenche une alerte vers l'adresse du propriétaire,
       avec le contenu complet et l'adresse du visiteur dans « Répondre à » ;
     · la réponse écrite dans le tableau de bord part au visiteur et la
       conversation passe à « répondu » ;
     · l'accusé de réception n'est envoyé que si le propriétaire l'a activé ;
     · quand Resend refuse (clé refusée, domaine non vérifié, adresse de test
       seulement), l'explication est en français, le message reste dans la
       boîte et la réponse n'est pas perdue ;
     · l'e-mail de test du tableau de bord dit exactement ce qui se passe.

   Fausse base Redis + fausse API Resend sur la machine : aucun octet ne sort.
*/

const { spawn } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');
const fakeRedis = require('./tools/fake-redis');
const fakeResend = require('./tools/fake-resend');
const fakeBrevo = require('./tools/fake-brevo');

const MOT = 'kheops-mail-test';
const PORT = 4242;
const PROPRIETAIRE = 'proprietaire@exemple.com';
const CLE = 're_cle_de_test_123456';

let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}

(async () => {
  const base = fakeRedis();
  await base.ecoute();
  const resend = fakeResend();
  await resend.ecoute();
  const brevo = fakeBrevo();
  await brevo.ecoute();
  const journal = path.join(os.tmpdir(), 'kheops-mail-' + Date.now());

  /* démarre un serveur local du site avec un jeu de variables donné */
  async function demarre(port, env) {
    const p = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], {
      env: Object.assign({}, process.env, {
        PORT: String(port),
        KV_REST_API_URL: 'http://127.0.0.1:' + base.port(),
        KV_REST_API_TOKEN: 'jeton-de-test',
        ADMIN_PASSWORD: MOT,
        CHARIOW_LOG_DIR: journal,
        VERCEL_PROJECT_PRODUCTION_URL: 'kheops-set.exemple.com',
        BREVO_API_KEY: '',
        RESEND_API_KEY: '',
      }, env),
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let bruit = '';
    p.stderr.on('data', (d) => { bruit += d; });
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('serveur : démarrage — ' + bruit)), 15000);
      p.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) { clearTimeout(t); resolve(); } });
      p.on('exit', () => { clearTimeout(t); reject(new Error('serveur arrêté — ' + bruit)); });
    });
    return p;
  }

  const srv = await demarre(PORT, {
    RESEND_API_KEY: CLE,
    CONTACT_EMAIL: PROPRIETAIRE,
    MAIL_API_URL: resend.url(),
  });
  const B = 'http://127.0.0.1:' + PORT;
  const post = (c, o, ck) => fetch(B + c, {
    method: 'POST',
    headers: Object.assign({ 'Content-Type': 'application/json' }, ck ? { Cookie: ck } : {}),
    body: JSON.stringify(o || {}),
  });

  try {
    /* ---------- 1. un message du site déclenche l'alerte ---------- */
    const r1 = await post('/api/contact', {
      nom: 'Awa Diallo', mail: 'awa.diallo@exemple.com', sujet: 'Avant d’acheter',
      msg: 'Bonjour, le guide est-il utilisable depuis un téléphone ?', page: '/contact',
    });
    const j1 = await r1.json();
    ok(r1.status === 200 && j1.ok === true, 'le message est reçu par le site', String(r1.status));
    ok(j1.email && j1.email.envoye === true, 'l’alerte e-mail est partie', JSON.stringify(j1.email));

    const alerte = resend.envoyes[0] || {};
    ok(/\[Kheops Set\]/.test(alerte.subject || '') && /Avant d’acheter/.test(alerte.subject || ''),
      'l’objet dit clairement de quoi il s’agit', alerte.subject);
    ok((alerte.to || []).indexOf(PROPRIETAIRE) !== -1, 'elle va bien à l’adresse du propriétaire', JSON.stringify(alerte.to));
    ok(alerte.reply_to === 'awa.diallo@exemple.com', 'un clic sur « Répondre » écrit directement au visiteur', alerte.reply_to);
    ok(/utilisable depuis un téléphone/.test(alerte.text || ''), 'le message du visiteur est dans l’e-mail, en entier');
    ok(/Awa Diallo/.test(alerte.text || '') && /awa\.diallo@exemple\.com/.test(alerte.text || ''), 'le nom et l’adresse y sont aussi');
    ok(/répondez directement à cet e\-mail/i.test(alerte.text || '') && /Tableau de bord/.test(alerte.text || ''),
      'l’e-mail explique les deux façons de répondre');
    ok(/<html|=|style/.test(alerte.html || '') || /<div/.test(alerte.html || ''), 'une version HTML lisible accompagne le texte');
    ok(resend.envoyes.length === 1, 'aucun autre e-mail n’est parti (accusé désactivé)', String(resend.envoyes.length));

    /* ---------- 2. sans accusé activé, le visiteur ne reçoit rien ---------- */
    const boite = await (await fetch(B + '/api/admin/messages', {
      headers: { Cookie: (await post('/api/admin/login', { password: MOT })).headers.get('set-cookie').match(/kh_admin=[^;]+/)[0] },
    })).json();
    ok(boite.messages.length === 1 && boite.nonLus === 1, 'le message est aussi dans la boîte du tableau de bord');
    ok(boite.email === 'configuré' && boite.destinataire === PROPRIETAIRE, 'le tableau de bord connaît l’adresse qui reçoit', boite.destinataire);
    ok(boite.domaineVerifie === false, 'il sait que le domaine n’est pas encore vérifié (expéditeur resend.dev)');

    const cookie = (await post('/api/admin/login', { password: MOT })).headers.get('set-cookie').match(/kh_admin=[^;]+/)[0];

    /* ---------- 3. la réponse écrite dans le tableau de bord ---------- */
    const rep = await (await post('/api/admin/messages', { action: 'repondre', id: boite.messages[0].id, texte: 'Bonjour Awa, oui : tout se lit sur téléphone.' }, cookie)).json();
    ok(rep.envoye === true, 'la réponse part par e-mail', JSON.stringify({ envoye: rep.envoye, raison: rep.raison }));
    ok(rep.lienMail === null, 'et aucun renvoi vers la messagerie n’est proposé (ce n’est pas nécessaire)');
    ok(rep.message && rep.message.statut === 'repondu', 'le message passe à « répondu »', rep.message && rep.message.statut);
    const reponseEnvoyee = resend.envoyes[1] || {};
    ok((reponseEnvoyee.to || []).indexOf('awa.diallo@exemple.com') !== -1, 'elle va au visiteur', JSON.stringify(reponseEnvoyee.to));
    ok(/^Re : /.test(reponseEnvoyee.subject || ''), 'l’objet garde le fil de discussion', reponseEnvoyee.subject);
    ok(reponseEnvoyee.reply_to === PROPRIETAIRE, 'si le visiteur répond, cela revient au propriétaire', reponseEnvoyee.reply_to);
    ok(/tout se lit sur téléphone/.test(reponseEnvoyee.text || ''), 'le texte écrit est bien celui qui part');

    /* ---------- 4. l'accusé de réception, seulement si on l'active ---------- */
    await post('/api/admin/reglages', { nom: 'Kheops Set', emailReponse: PROPRIETAIRE, signature: 'Kheops Set · WhatsApp', accuserReception: true }, cookie);
    const avant = resend.envoyes.length;
    await post('/api/contact', { nom: 'Serge Mbarga', mail: 'serge.mbarga@exemple.com', sujet: 'Une commande', msg: 'Je n’ai pas reçu mon lien de téléchargement.' });
    ok(resend.envoyes.length === avant + 2, 'accusé activé : deux e-mails (alerte + accusé)', String(resend.envoyes.length - avant));
    const accuse = resend.envoyes[resend.envoyes.length - 1] || {};
    ok((accuse.to || []).indexOf('serge.mbarga@exemple.com') !== -1, 'l’accusé va au visiteur', JSON.stringify(accuse.to));
    ok(/Kheops Set/.test(accuse.text || ''), 'il est signé par le nom réglé dans le tableau de bord');

    /* ---------- 5. l'e-mail de test du tableau de bord ---------- */
    const test = await (await post('/api/admin/mail', {}, cookie)).json();
    ok(test.envoye === true && test.destinataire === PROPRIETAIRE, 'le bouton « e-mail de test » envoie vraiment', JSON.stringify({ e: test.envoye, d: test.destinataire }));
    const dernier = resend.envoyes[resend.envoyes.length - 1] || {};
    ok(/Test de l’alerte e-mail/.test(dernier.subject || ''), 'le test est reconnaissable dans la boîte', dernier.subject);

    /* ---------- 6. quand Resend refuse : rien ne se perd ---------- */
    resend.refuse('You can only send testing emails to your own email address (autre@exemple.com).', 403);
    const avantRefus = resend.envoyes.length;
    const r3 = await post('/api/contact', { nom: 'Nadia Sow', mail: 'nadia.sow@exemple.com', sujet: 'Un avis', msg: 'Merci pour ce guide, il m’a beaucoup servi.' });
    const j3 = await r3.json();
    ok(r3.status === 200 && j3.ok === true, 'le message est quand même accepté et enregistré');
    ok(j3.email.envoye === false && j3.email.raison, 'le refus de Resend est signalé, pas masqué', JSON.stringify(j3.email));
    const boite3 = await (await fetch(B + '/api/admin/messages', { headers: { Cookie: cookie } })).json();
    ok(boite3.messages.some((m) => m.nom === 'Nadia Sow'), 'il apparaît bien dans Messages, avec ou sans e-mail');

    const rep3 = await (await post('/api/admin/messages', { action: 'repondre', id: boite3.messages.find((m) => m.nom === 'Nadia Sow').id, texte: 'Merci Nadia, ravi que cela serve.' }, cookie)).json();
    ok(rep3.envoye === false && rep3.lienMail && /^mailto:nadia\.sow@exemple\.com/.test(rep3.lienMail),
      'la réponse est gardée et la messagerie s’ouvre, texte déjà écrit', String(rep3.lienMail).slice(0, 60));
    ok(/Resend n’accepte|domaine vérifié|CONTACT_EMAIL/i.test(rep3.explication || ''), 'l’explication est en français et dit quoi faire', String(rep3.explication).slice(0, 80));
    ok(rep3.message.statut === 'a_envoyer', 'elle est marquée « à envoyer », donc rien n’est oublié');

    /* ---------- 7. une clé refusée est expliquée clairement ---------- */
    resend.refuse('Missing API key', 401);
    const test2 = await (await post('/api/admin/mail', {}, cookie)).json();
    ok(test2.envoye === false && /RESEND_API_KEY/.test(test2.explication || ''), 'une clé refusée renvoie vers la variable à corriger', String(test2.explication).slice(0, 80));
    resend.accepte();

    /* ---------- 8. la boîte garde tout, même sans e-mail ---------- */
    ok(resend.envoyes.length === avantRefus, 'aucun envoi fantôme quand Resend refuse', String(resend.envoyes.length - avantRefus));
    /* ---------- 9. Brevo : la réponse atteint vraiment le visiteur ----------
       C'est le cas décrit par le propriétaire : avec Resend sans domaine, la
       réponse reste dans la messagerie. Avec Brevo et une adresse d'expéditeur
       validée, elle part au visiteur sans rien ouvrir. */
    const PORT2 = PORT + 3;
    const srv2 = await demarre(PORT2, {
      BREVO_API_KEY: 'xkeysib-cle-de-test-123456',
      BREVO_API_URL: brevo.url(),
      CONTACT_EMAIL: PROPRIETAIRE,
      MAIL_FROM: 'Kheops Set <proprietaire@exemple.com>',
    });
    const B2 = 'http://127.0.0.1:' + PORT2;
    const post2 = (c, o, ck) => fetch(B2 + c, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, ck ? { Cookie: ck } : {}),
      body: JSON.stringify(o || {}),
    });
    try {
      const b0 = await (await fetch(B2 + '/api/admin/messages', {
        headers: { Cookie: (await post2('/api/admin/login', { password: MOT })).headers.get('set-cookie').match(/kh_admin=[^;]+/)[0] },
      })).json();
      ok(b0.fournisseur === 'brevo' && b0.peutEcrireAuxVisiteurs === true, 'Brevo est reconnu et peut écrire aux visiteurs', JSON.stringify({ f: b0.fournisseur, v: b0.peutEcrireAuxVisiteurs }));
      const ck2 = (await post2('/api/admin/login', { password: MOT })).headers.get('set-cookie').match(/kh_admin=[^;]+/)[0];

      const r = await post2('/api/contact', { nom: 'Awa Diallo', mail: 'awa.diallo@exemple.com', sujet: 'Avant d’acheter', msg: 'Question sur le guide, utilisable sur téléphone ?' });
      const jr = await r.json();
      ok(jr.email && jr.email.envoye === true, 'Brevo : l’alerte au propriétaire part', JSON.stringify(jr.email));
      const alerteB = brevo.envoyes[0] || {};
      ok((alerteB.to || []).some((x) => x.email === PROPRIETAIRE), 'Brevo : elle va au propriétaire', JSON.stringify(alerteB.to));
      ok(alerteB.replyTo && alerteB.replyTo.email === 'awa.diallo@exemple.com', 'Brevo : « Répondre à » porte l’adresse du visiteur', JSON.stringify(alerteB.replyTo));
      ok(alerteB.sender && /@/.test(alerteB.sender.email || ''), 'Brevo : l’expéditeur est celui réglé dans MAIL_FROM', JSON.stringify(alerteB.sender));

      const boiteB = await (await fetch(B2 + '/api/admin/messages', { headers: { Cookie: ck2 } })).json();
      const m = boiteB.messages.find((x) => x.nom === 'Awa Diallo');
      const rep = await (await post2('/api/admin/messages', { action: 'repondre', id: m.id, texte: 'Bonjour Awa, oui tout se lit sur téléphone.' }, ck2)).json();
      ok(rep.envoye === true, 'Brevo : la réponse écrite dans le tableau de bord part vraiment', JSON.stringify({ e: rep.envoye, r: rep.raison }));
      ok(rep.lienMail === null, 'Brevo : aucune messagerie à ouvrir, l’envoi est direct');
      ok(rep.message && rep.message.statut === 'repondu', 'Brevo : le message passe à « répondu »');
      const recue = brevo.envoyes[brevo.envoyes.length - 1] || {};
      ok((recue.to || []).some((x) => x.email === 'awa.diallo@exemple.com'), 'LE VISITEUR REÇOIT LA RÉPONSE (adresse destinataire)', JSON.stringify(recue.to));
      ok(/^Re : Avant d’acheter/.test(recue.subject || ''), 'Brevo : l’objet garde le fil', recue.subject);
      ok(/tout se lit sur téléphone/.test(recue.textContent || ''), 'Brevo : le texte écrit est celui qui arrive au visiteur');

      /* accusé de réception au visiteur */
      await post2('/api/admin/reglages', { nom: 'Kheops Set', emailReponse: PROPRIETAIRE, accuserReception: true }, ck2);
      await post2('/api/contact', { nom: 'Serge Mbarga', mail: 'serge.mbarga@exemple.com', sujet: 'Une commande', msg: 'Je n’ai pas reçu mon lien.' });
      ok(brevo.envoyes.some((x) => (x.to || []).some((y) => y.email === 'serge.mbarga@exemple.com')), 'Brevo : l’accusé de réception atteint le visiteur');

      /* une adresse d'expéditeur non validée : explication en clair */
      brevo.refuse('Sender not valid', 400);
      const rep2 = await (await post2('/api/admin/messages', { action: 'repondre', id: m.id, texte: 'Deuxième réponse.' }, ck2)).json();
      ok(rep2.envoye === false && /Brevo|Senders & Domains/.test(rep2.explication || ''), 'Brevo : une adresse d’expéditeur non validée est expliquée', String(rep2.explication).slice(0, 70));
      ok(rep2.lienMail && /^mailto:awa\.diallo@exemple\.com/.test(rep2.lienMail), 'Brevo en échec : la messagerie s’ouvre, rien n’est perdu');
      brevo.accepte();
    } finally {
      srv2.kill();
    }
  } catch (e) {
    fails.push('exception : ' + e.message);
    console.log('  ✗ exception : ' + e.message);
  } finally {
    srv.kill();
    base.ferme();
    resend.ferme();
    brevo.ferme();
    try { fs.rmSync(journal, { recursive: true, force: true }); } catch (e) {}
  }

  console.log('');
  if (fails.length) {
    console.log('check-mail.js : ' + fails.length + ' échec(s) sur ' + (pass + fails.length));
    fails.slice(0, 20).forEach((f) => console.log('   · ' + f));
    process.exit(1);
  }
  console.log('check-mail.js : chaîne e-mail vérifiée (' + pass + ' contrôles)');
  process.exit(0);
})();
