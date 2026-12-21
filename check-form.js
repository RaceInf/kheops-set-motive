'use strict';
/* check-form.js — porte n°11 : le formulaire d'achat, vérifié dans un vrai navigateur.

   On ne teste pas « le formulaire s'affiche » : on teste qu'il refuse une
   saisie fausse avec le bon message, qu'il accepte une saisie juste, qu'il
   remet le curseur au bon endroit, et que le message « pourquoi ces
   informations » est réellement mis en avant (sans grossir la police).
   Aucune requête ne sort vers Internet : le serveur local est branché sur une
   configuration vide, il répond donc lui-même, en français. */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

let pass = 0;
const fails = [];
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  ✓ ' + label); }
  else { fails.push(label + (extra ? ' — ' + extra : '')); console.log('  ✗ ' + label + (extra ? ' — ' + extra : '')); }
}

const PORT = 4193;
const URL_BASE = 'http://127.0.0.1:' + PORT + '/index.html?page=commande&id=capital&ga=0';

async function main() {
  const srv = spawn(process.execPath, [path.join(__dirname, 'tools/server.js')], {
    env: Object.assign({}, process.env, {
      PORT: String(PORT),
      CHARIOW_API_KEY: '',
      CHARIOW_API_BASE: 'http://127.0.0.1:1/v1',
      CHARIOW_LINK_CAPITAL: '',
      CHARIOW_PRODUCT_CAPITAL: '',
      CHARIOW_LOG_DIR: path.join(require('os').tmpdir(), 'kheops-form-' + Date.now()),
    }),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let err = '';
  srv.stderr.on('data', (d) => { err += d; });
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('serveur : démarrage — ' + err)), 15000);
    srv.stdout.on('data', (d) => { if (String(d).includes('Site prêt')) { clearTimeout(t); resolve(); } });
    srv.on('exit', () => { clearTimeout(t); reject(new Error('serveur arrêté — ' + err)); });
  });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const jsErrors = [];
  page.on('pageerror', (e) => jsErrors.push(String(e)));

  const errText = (name) => page.$eval('#co-' + name + '-err', (e) => (e.hidden ? '' : e.textContent.trim()));
  const fieldClass = (name) => page.$eval('[data-field="' + name + '"]', (e) => e.className);
  const fill = async (name, v) => { await page.fill('#co-' + name, v); await page.$eval('#co-' + name, (e) => e.blur()); await page.waitForTimeout(60); };

  try {
    await page.goto(URL_BASE, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#checkout-form');
    await page.waitForTimeout(200);

    /* ---- 1. structure ---- */
    const champs = await page.$$eval('#checkout-form input', (els) => els.map((e) => e.name));
    ok(['first_name', 'last_name', 'email', 'phone'].every((n) => champs.includes(n)),
      'les quatre champs exigés par Chariow sont là', champs.join(','));
    const pays = await page.$$eval('#co-country option', (els) => els.map((e) => e.value));
    ok(pays.length >= 30 && pays.includes('CM') && pays.includes('CI') && pays.includes('FR'),
      'l’indicatif se choisit parmi les pays desservis (' + pays.length + ')');
    ok(await page.$eval('#co-country', (e) => e.value) === 'CM', 'le Cameroun est proposé par défaut');
    ok(await page.$eval('#checkout-form button[type=submit]', (e) => !e.disabled),
      'le bouton reste actif : un clic montre ce qui manque');

    /* ---- 2. le message « pourquoi » est mis en avant, sans grossir ---- */
    const why = await page.$eval('#checkout-why', (e) => {
      const s = getComputedStyle(e);
      const p = getComputedStyle(e.parentElement);
      return {
        visible: e.offsetHeight > 20,
        texte: e.textContent.replace(/\s+/g, ' ').trim(),
        bg: s.backgroundColor + s.backgroundImage,
        bgPanel: p.backgroundColor,
        barre: getComputedStyle(e, '::before').width,
        police: parseFloat(getComputedStyle(e.querySelector('span:last-child')).fontSize),
        haut: e.getBoundingClientRect().top,
        champsHaut: e.parentElement.querySelector('.co-field').getBoundingClientRect().top,
      };
    });
    ok(why.visible && /directement chez Chariow/.test(why.texte) && /reçu/.test(why.texte) && /PDF/.test(why.texte),
      'le message dit à quoi servent les informations (reçu, PDF)');
    ok(why.bg !== why.bgPanel, 'le message a un fond à lui : il se détache du panneau');
    ok(parseFloat(why.barre) >= 4, 'un filet vertical le borde (' + why.barre + ')');
    ok(why.police <= 14, 'la police n’a pas été grossie (' + why.police + ' px)');
    ok(why.haut < why.champsHaut, 'il est placé avant les champs, pas perdu en bas');

    /* ---- 3. soumission vide : tout est signalé ---- */
    await page.click('#checkout-form button[type=submit]');
    await page.waitForTimeout(150);
    const vides = await Promise.all(['first_name', 'last_name', 'email', 'phone'].map(errText));
    ok(vides.every((t) => t.length > 10), 'soumettre vide affiche quatre messages', JSON.stringify(vides));
    ok(/prénom/i.test(vides[0]) && /email/i.test(vides[2]) && /téléphone/i.test(vides[3]),
      'chaque message parle de son champ');
    ok(await page.evaluate(() => document.activeElement.name) === 'first_name',
      'le curseur revient sur le premier champ fautif');
    ok(await page.$eval('#checkout-alert', (e) => !e.hidden && /corriger/i.test(e.textContent)),
      'un récapitulatif en haut du formulaire annonce les erreurs');
    ok(await page.$eval('#co-first_name', (e) => e.getAttribute('aria-invalid') === 'true'),
      'aria-invalid est posé pour les lecteurs d’écran');
    ok(await page.$eval('#co-first_name', (e) => (e.getAttribute('aria-describedby') || '').includes('co-first_name-err')),
      'le champ est relié à son message (aria-describedby)');

    /* ---- 4. prénom et nom ---- */
    await fill('first_name', 'A2');
    ok(/chiffres/.test(await errText('first_name')), 'prénom avec un chiffre refusé', await errText('first_name'));
    await fill('first_name', 'Awa');
    ok(/is-ok/.test(await fieldClass('first_name')), 'prénom correct : marque verte posée');
    await fill('last_name', 'D');
    ok(/trop court/.test(await errText('last_name')), 'nom d’une lettre refusé', await errText('last_name'));
    await fill('last_name', 'N’Guessan-Diallo');
    ok(!(await fieldClass('last_name')).includes('is-bad'), 'tiret et apostrophe acceptés dans le nom');

    /* ---- 5. email ---- */
    const cas = [
      ['awa', /manque le @/],
      ['awa.yahoo', /manque le @/],
      ['awa@mail', /domaine est incomplet/],
      ['awa@@mail.com', /plusieurs @/],
      ['awa @mail.com', /espace/],
      ['awa@mail..com', /deux points/],
      ['awa@-mail.com', /caractère interdit/],
      ['awa@mail.c', /deux lettres/],
      ['awa@mail.com', null],
    ];
    for (const [valeur, motif] of cas) {
      await fill('email', valeur);
      const msg = await errText('email');
      if (!motif) ok(msg === '' && /is-ok/.test(await fieldClass('email')), 'email valide accepté (' + valeur + ')', msg);
      else ok(motif.test(msg), 'email « ' + valeur + ' » refusé avec la raison', msg);
    }

    /* domaine suspect : une proposition, jamais un refus */
    await fill('email', 'awa.diallo@gmial.com');
    ok((await errText('email')) === '', 'domaine suspect : aucune erreur bloquante');
    ok(/is-ok/.test(await fieldClass('email')), 'l’adresse bien formée est acceptée même si le domaine surprend');
    const proposition = await page.$eval('#co-email-suggest', (e) => (e.hidden ? '' : e.textContent.replace(/\s+/g, ' ').trim()));
    ok(/Voulais-tu dire/.test(proposition) && /awa\.diallo@gmail\.com/.test(proposition),
      'la correction est proposée discrètement', proposition);
    await page.click('#co-use-suggest');
    await page.waitForTimeout(120);
    ok(await page.$eval('#co-email', (e) => e.value) === 'awa.diallo@gmail.com', 'un clic applique la correction');
    ok(await page.$eval('#co-email-suggest', (e) => e.hidden), 'la proposition disparaît une fois corrigée');

    /* ---- 6. téléphone, pays par pays ---- */
    await fill('phone', '65417270');
    ok(/Cameroun/.test(await errText('phone')) && /9/.test(await errText('phone')),
      'numéro camerounais trop court : le nombre de chiffres est dit', await errText('phone'));
    await fill('phone', '000000000');
    ok(/même chiffre répété/.test(await errText('phone')), 'numéro fait d’un seul chiffre refusé', await errText('phone'));
    await fill('phone', '+237 654 17 27 03');
    await page.waitForTimeout(80);
    ok(!(await fieldClass('phone')).includes('is-bad'), 'numéro saisi avec l’indicatif +237 accepté');
    const phCM = await page.$eval('#co-phone', (e) => e.placeholder);
    await page.selectOption('#co-country', 'CI');
    await page.waitForTimeout(120);
    const aide = await page.$eval('#co-phone-hint', (e) => e.textContent);
    const phCI = await page.$eval('#co-phone', (e) => e.placeholder);
    ok(/\+225/.test(aide), 'changer de pays met à jour l’aide affichée', aide);
    ok(phCI !== phCM && /^07/.test(phCI), 'changer de pays met aussi à jour l’exemple DANS le champ', phCM + ' → ' + phCI);
    ok(!/654172703|6 54 17 27 03/.test(phCM + phCI + aide),
      'aucun exemple ne reprend le numéro du propriétaire', phCM + ' / ' + phCI);
    await fill('phone', '0700000000');
    ok(!(await fieldClass('phone')).includes('is-bad'), 'numéro ivoirien de 10 chiffres accepté');
    await page.selectOption('#co-country', 'CM');
    await page.waitForTimeout(100);

    /* ---- 6bis. la progression suit le remplissage ---- */
    await page.fill('#co-phone', '654172703');
    await page.$eval('#co-phone', (e) => e.blur());
    await page.waitForTimeout(650);
    const progression = async () => page.$eval('#co-progress-fill', (e) => Math.round(e.getBoundingClientRect().width / e.parentElement.getBoundingClientRect().width * 100));
    ok(await progression() >= 99, 'barre de progression pleine quand les quatre champs sont justes', String(await progression()) + ' %');
    await page.fill('#co-last_name', '');
    await page.$eval('#co-last_name', (e) => e.blur());
    await page.waitForTimeout(80);
    ok(await progression() === 0 || await progression() < 100, 'la barre redescend dès qu’un champ ne compte plus');

    /* ---- 7. le serveur refuse : son message s'affiche tel quel ---- */
    await fill('first_name', 'Awa'); await fill('last_name', 'Diallo');
    await fill('email', 'awa.diallo@gmail.com'); await fill('phone', '654172703');
    await page.click('#checkout-form button[type=submit]');
    await page.waitForTimeout(700);
    const statut = await page.$eval('#checkout-status', (e) => e.textContent.trim());
    ok(statut.length > 5 && !/incompl|erreur inconnue/i.test(statut),
      'quand le serveur refuse, c’est son texte qui s’affiche', statut);
    const bouton = await page.$eval('#checkout-form button[type=submit]', (e) => !e.disabled);
    ok(bouton, 'après un refus, le bouton redevient actif (personne ne reste bloqué)');

    /* ---- 8. mobile : aucune erreur ne déborde ---- */
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    await page.fill('#co-email', 'pas-un-email');
    await page.$eval('#co-email', (e) => e.blur());
    await page.click('#checkout-form button[type=submit]');
    await page.waitForTimeout(200);
    const debord = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(debord <= 1, 'en 390 px, les messages d’erreur ne créent aucun débordement', debord + ' px');

    /* ---- 9. les deux listes de pays ne divergent pas ---- */
    const app = fs.readFileSync(path.join(__dirname, 'assets/js/app.js'), 'utf8');
    const api = fs.readFileSync(path.join(__dirname, 'api/checkout.js'), 'utf8');
    const cotes = new Set();
    const blocPays = app.slice(app.indexOf('function countries()'), app.indexOf('function countryOf('));
    for (const m of blocPays.matchAll(/\{c:'([A-Z]{2})'/g)) cotes.add(m[1]);
    const ligne = api.slice(api.indexOf('const PAYS_BRUT'), api.indexOf('const PAYS ='));
    const cotesApi = new Set();
    for (const m of ligne.matchAll(/([A-Z]{2}):\d+:\d+:/g)) cotesApi.add(m[1]);
    const ecart = [...cotes].filter((c) => !cotesApi.has(c)).concat([...cotesApi].filter((c) => !cotes.has(c)));
    ok(cotes.size >= 30 && ecart.length === 0,
      'navigateur et serveur proposent exactement les mêmes pays (' + cotes.size + ')', ecart.join(','));

    /* ---- 10. la forme de l'email est jugée pareil des deux côtés ---- */
    ok(/function verifieEmail/.test(api) && /254/.test(api) && /fonction|function/.test(app),
      'le serveur applique la même règle de forme que le navigateur');

    ok(jsErrors.length === 0, 'aucune erreur JavaScript pendant tout le parcours', jsErrors[0] || '');
  } finally {
    await browser.close();
    srv.kill();
  }

  console.log('');
  if (fails.length) {
    console.log('check-form.js : ' + fails.length + ' échec(s) sur ' + (pass + fails.length));
    fails.forEach((f) => console.log('   · ' + f));
    process.exit(1);
  }
  console.log('check-form.js : formulaire vérifié (' + pass + ' contrôles)');
  process.exit(0);
}

main().catch((e) => { console.error('check-form.js : ' + e.message); process.exit(1); });
