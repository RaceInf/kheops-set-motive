'use strict';
/* ==========================================================================
   POST /api/checkout  { product, first_name, last_name, email, phone? }

   Appelé par le formulaire de la page « Commande ».
   Réponse : { step, checkout_url?, purchase_id? }
     step = payment | completed | already_purchased
   Le navigateur fait ensuite location.assign(checkout_url).
   ========================================================================== */

const { cfg, json, readRaw, createCheckout, fail } = require('./_chariow');
const store = require('./_store');

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

/* Les pays proposés par le formulaire, avec la longueur attendue du numéro
   national : « code ISO : mini : maxi : nom ». C'est la même liste que dans
   assets/js/app.js (le navigateur la détaille, le serveur la fait respecter) ;
   check-form.js vérifie que les deux ne divergent pas. */
const PAYS_BRUT =
  'CM:9:9:+237:26:Cameroun,CI:8:10:+225::Côte d’Ivoire,SN:9:9:+221:7:Sénégal,ML:8:8:+223::Mali,' +
  'BF:8:8:+226::Burkina Faso,BJ:8:10:+229::Bénin,TG:8:8:+228::Togo,GN:9:9:+224::Guinée,' +
  'GA:8:9:+241::Gabon,CG:9:9:+242::Congo,CD:9:9:+243::RD Congo,TD:8:8:+235::Tchad,' +
  'CF:8:8:+236::Centrafrique,RW:9:9:+250::Rwanda,NG:10:10:+234::Nigeria,GH:9:10:+233::Ghana,' +
  'KE:9:9:+254::Kenya,MA:9:9:+212:67:Maroc,DZ:9:9:+213::Algérie,TN:8:8:+216::Tunisie,' +
  'FR:9:9:+33::France,BE:8:9:+32::Belgique,CH:9:9:+41::Suisse,LU:9:9:+352::Luxembourg,' +
  'CA:10:10:+1::Canada,US:10:10:+1::États-Unis,HT:8:8:+509::Haïti,BR:10:11:+55::Brésil,' +
  'GB:10:10:+44::Royaume-Uni,DE:10:11:+49::Allemagne,ES:9:9:+34::Espagne,IT:9:10:+39::Italie,' +
  'PT:9:9:+351::Portugal,NL:9:9:+31::Pays-Bas,CN:11:11:+86::Chine,IN:10:10:+91::Inde,' +
  'AE:9:9:+971::Émirats arabes unis,SA:9:9:+966::Arabie saoudite';

const PAYS = PAYS_BRUT.split(',').reduce((acc, ligne) => {
  const [code, min, max, dial, pre, nom] = ligne.split(':');
  acc[code] = { min: Number(min), max: Number(max), dial, pre, nom };
  return acc;
}, {});

const NOM_CHAMP = { first_name: 'prénom', last_name: 'nom', email: 'email', phone: 'téléphone', country_code: 'pays' };

/* Mêmes règles que dans assets/js/app.js — le serveur ne fait jamais confiance
   au navigateur : quelqu'un peut appeler /api/checkout sans passer par la page. */
function nettoie(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, max || 160);
}

function verifieNom(v, quoi) {
  if (!v) return { ok: false, msg: 'Indique ton ' + quoi + '.', field: null };
  if (v.length < 2) return { ok: false, msg: 'Le ' + quoi + ' est trop court : deux lettres au minimum.' };
  if (v.length > 50) return { ok: false, msg: 'Le ' + quoi + ' est trop long (50 caractères maximum).' };
  if (/[0-9]/.test(v)) return { ok: false, msg: 'Le ' + quoi + ' ne contient pas de chiffres.' };
  if (!/^[\p{L}\p{M}][\p{L}\p{M}\s'’.\-]*$/u.test(v)) {
    return { ok: false, msg: 'Seules les lettres, les tirets et les apostrophes sont acceptés dans le ' + quoi + '.' };
  }
  return { ok: true, value: v };
}

function verifieEmail(brut) {
  /* Même règle que le formulaire : on refuse ce qui est FAUX (forme), jamais
     ce qui est seulement SUSPECT (un domaine mal orthographié). Une adresse
     bien formée passe, même si elle ressemble à une faute de frappe. */
  const v = String(brut == null ? '' : brut).trim();
  if (!v) return { ok: false, field: 'email', msg: 'Indique ton adresse email : le guide y sera envoyé.' };
  if (/\s/.test(v)) return { ok: false, field: 'email', msg: 'Une adresse email ne contient pas d’espace.' };
  if (v.length > 254) return { ok: false, field: 'email', msg: 'Cette adresse est trop longue (254 caractères au maximum).' };
  const ats = v.split('@').length - 1;
  if (ats === 0) return { ok: false, field: 'email', msg: 'Il manque le @ dans cette adresse (exemple : prenom.nom@exemple.com).' };
  if (ats > 1) return { ok: false, field: 'email', msg: 'Il y a plusieurs @ dans cette adresse : il n’en faut qu’un seul.' };
  const at = v.lastIndexOf('@');
  const local = v.slice(0, at);
  const domain = v.slice(at + 1);
  if (!local) return { ok: false, field: 'email', msg: 'Il manque la partie avant le @ (ton nom, par exemple).' };
  if (local.length > 64) return { ok: false, field: 'email', msg: 'La partie avant le @ est trop longue (64 caractères au maximum).' };
  if (!/^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/.test(local)) {
    return { ok: false, field: 'email', msg: 'Avant le @, seuls les lettres, chiffres, points, tirets et _ sont acceptés (pas d’espace, ni virgule, ni accent).' };
  }
  if (!domain) return { ok: false, field: 'email', msg: 'Il manque le domaine après le @ (exemple : gmail.com).' };
  const labels = domain.split('.');
  if (labels.length < 2) return { ok: false, field: 'email', msg: 'Le domaine est incomplet : il manque le point et la fin (exemple : gmail.com).' };
  for (const lab of labels) {
    if (!lab) return { ok: false, field: 'email', msg: 'Il y a deux points qui se suivent dans le domaine.' };
    if (lab.length > 63) return { ok: false, field: 'email', msg: 'Une partie du domaine est trop longue (63 caractères au maximum).' };
    if (!/^[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?$/.test(lab)) {
      return { ok: false, field: 'email', msg: 'Le domaine contient un caractère interdit : seuls les lettres, chiffres et tirets sont acceptés.' };
    }
  }
  const tld = labels[labels.length - 1];
  if (!/^[A-Za-z]{2,24}$/.test(tld) && !/^xn--[A-Za-z0-9-]{2,}$/i.test(tld)) {
    return { ok: false, field: 'email', msg: 'La fin de l’adresse doit faire au moins deux lettres (exemple : .com, .fr, .cm).' };
  }
  return { ok: true, field: 'email', value: local + '@' + domain.toLowerCase() };
}

function verifieTelephone(brut, code) {
  const p = PAYS[code];
  if (!p) return { ok: false, msg: 'Choisis ton pays dans la liste : le numéro doit correspondre à l’indicatif.', field: 'country_code' };
  let digits = String(brut == null ? '' : brut).replace(/[^0-9]/g, '');
  if (!digits) return { ok: false, msg: 'Indique ton numéro de téléphone : Chariow en a besoin pour la commande.', field: 'phone' };
  /* même nettoyage que le formulaire : indicatif recopié devant, ou zéro
     initial du pays (France, Côte d'Ivoire…) — on ne le renvoie pas à Chariow */
  const dial = String(p.dial || '').replace('+', '');
  if (dial && digits.length > p.max && digits.indexOf(dial) === 0) digits = digits.slice(dial.length);
  if (digits.length === p.max + 1 && digits.charAt(0) === '0') digits = digits.slice(1);
  const attendu = p.min === p.max ? String(p.min) : p.min + ' à ' + p.max;
  if (digits.length < p.min || digits.length > p.max) {
    return { ok: false, msg: 'Un numéro ' + p.nom + ' compte ' + attendu + ' chiffres (exemple : sans l’indicatif ' + p.dial + ').', field: 'phone' };
  }
  if (/^(\d)\1+$/.test(digits)) return { ok: false, msg: 'Ce numéro ne peut pas être fait du même chiffre répété.', field: 'phone' };
  if (p.pre && !new RegExp('^[' + p.pre + ']').test(digits)) {
    return { ok: false, msg: 'Un numéro ' + p.nom + ' commence par ' + p.pre.split('').join(' ou ') + '.', field: 'phone' };
  }
  return { ok: true, value: digits };
}

module.exports = async function checkout(req, res) {
  if ((req.method || 'POST') !== 'POST') {
    return json(res, 405, { error: 'Méthode non autorisée.' }, { Allow: 'POST' });
  }

  let body = req.body;
  if (!body || typeof body === 'string' || Buffer.isBuffer(body)) {
    try {
      const raw = await readRaw(req);
      body = raw.length ? JSON.parse(raw.toString('utf8')) : {};
    } catch {
      return json(res, 400, { error: 'Requête illisible.' });
    }
  }
  if (!body || typeof body !== 'object') return json(res, 400, { error: 'Requête illisible.' });

  const product = String(body.product || '').trim();
  const first = String(body.first_name || '').trim();
  const last = String(body.last_name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const codePays = String(body.country_code || 'CM').trim().toUpperCase();

  /* Ce que Chariow exige pour créer une session : prénom, nom, email et
     téléphone (number + country_code). On refait ici TOUTES les vérifications
     du formulaire : quelqu'un peut appeler cette route directement. Chaque
     refus nomme le champ fautif, pour que le navigateur y remette le curseur. */
  if (!cfg.has(product)) {
    return json(res, 400, { error: 'Livre introuvable. Retourne à la boutique pour choisir ton guide.', field: '' });
  }
  /* champ piège : invisible pour un humain, rempli par les robots */
  if (String(body.ap_hp == null ? '' : body.ap_hp).trim()) {
    return json(res, 400, { error: 'Envoi refusé. Recharge la page et réessaie.', field: '' });
  }

  const nom = verifieNom(first, 'prénom');
  if (!nom.ok) return json(res, 400, { error: nom.msg, field: 'first_name' });
  const nomFamille = verifieNom(last, 'nom');
  if (!nomFamille.ok) return json(res, 400, { error: nomFamille.msg, field: 'last_name' });
  const mail = verifieEmail(email);
  if (!mail.ok) return json(res, 400, { error: mail.msg, field: 'email' });
  const tel = verifieTelephone(phone, codePays);
  if (!tel.ok) return json(res, 400, { error: tel.msg, field: tel.field || 'phone' });

  const firstOk = nom.value;
  const lastOk = nomFamille.value;
  const emailOk = mail.value;
  const phoneOk = tel.value;

  /* Le panier : quelqu'un a rempli le formulaire et cliqué. C'est l'information
     la plus utile du tableau de bord — la personne est allée au bout, elle
     n'a pas encore payé. Aucune donnée de carte, aucun IP : juste de quoi
     rappeler la personne si elle le souhaite. */
  try {
    await store.ajouteLead({
      date: new Date().toISOString(),
      produit: product,
      prenom: firstOk,
      nom: lastOk,
      email: emailOk,
      telephone: phoneOk,
      pays: codePays,
      etape: 'formulaire',
      statut: 'panier',
    });
  } catch (e) { console.log('[panier] non enregistré : ' + (e && e.message)); }

  /* Pas de clé / pas d'identifiant produit ? Si un lien de paiement direct
     existe, on y va quand même : l'acheteur ne doit jamais rester bloqué. */
  if (!cfg.apiKey || !cfg.products[product].id) {
    const link = cfg.products[product].link;
    if (link) return json(res, 200, { step: 'direct', checkout_url: link });
    return json(res, 503, {
      error: 'Le paiement est en cours de configuration. Réessaie bientôt.',
      code: 'not_configured',
    });
  }

  try {
    const out = await createCheckout({
      product, first_name: firstOk, last_name: lastOk, email: emailOk, phone: phoneOk,
      country_code: codePays,
      origin: String(body.origin || 'commande').slice(0, 40),
      ip: clientIp(req),
    });

    if (out.step === 'payment') {
      if (!out.url) return json(res, 502, { error: 'Lien de paiement indisponible.' });
      /* la personne est passée sur la passerelle : on la suit dans le tableau de bord */
      try {
        await store.ajouteVente({
          date: new Date().toISOString(),
          source: 'passerelle',
          id: out.purchaseId || '',
          email: emailOk,
          nom: firstOk + ' ' + lastOk,
          telephone: phoneOk,
          produit: product,
          montant: 0,
          devise: cfg.currency || 'XAF',
          paye: false,
          evenement: 'checkout.ouvert',
        });
      } catch (e) {}
      let u;
      try { u = new URL(out.url); } catch { return json(res, 502, { error: 'Lien de paiement indisponible.' }); }
      if (u.protocol !== 'https:') return json(res, 502, { error: 'Lien de paiement invalide.' });
      return json(res, 200, { step: out.step, checkout_url: u.href, purchase_id: out.purchaseId || undefined });
    }

    if (out.step === 'completed' || out.step === 'already_purchased') {
      return json(res, 200, { step: out.step, purchase_id: out.purchaseId || undefined });
    }

    return json(res, 502, { error: 'Réponse inattendue de Chariow. Écris-nous sur WhatsApp.' });
  } catch (e) {
    const code = e.status || 502;
    if (code === 429) {
      return json(res, 429, { error: 'Trop de tentatives. Attends une minute.' }, { 'Retry-After': '60' });
    }
    if (code === 422) {
      const body = {
        error: e.message || 'Chariow n\'a pas accepté ces informations.',
        field: (e.detail && e.detail.field) || '',
        code: 'invalid',
      };
      /* diagnostic : uniquement avec le jeton, sinon silence */
      const h = req.headers || {};
      if (cfg.diagToken && h['x-diag'] === cfg.diagToken) body.detail = e.detail || null;
      return json(res, 422, body);
    }
    if (code === 503) return json(res, 503, { error: 'Le paiement est en cours de configuration. Réessaie bientôt.' });
    return json(res, 502, { error: e.message || 'Le service de paiement est momentanément indisponible.', code: e.code || 'chariow' });
  }
};

function clientIp(req) {
  const h = req.headers || {};
  const fwd = String(h['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || (req.socket && req.socket.remoteAddress) || '';
}
