'use strict';
/* ==========================================================================
   api/admin.js — l'API du tableau de bord (/api/admin/…).

   Toutes les routes, sauf login et session, exigent le cookie de session.
   Le mot de passe n'est jamais stocké : il est comparé à ADMIN_PASSWORD en
   temps constant. Aucune donnée personnelle n'est renvoyée sans session.

     POST /api/admin/login        {password}
     POST /api/admin/logout
     GET  /api/admin/session      → qui suis-je
     GET  /api/admin/overview     → chiffres du jour, 14 jours, derniers paniers
     GET  /api/admin/catalogue
     PUT  /api/admin/catalogue    {produits:{…}}  → publié sur le site
     GET  /api/admin/leads?limit
     GET  /api/admin/orders?limit → les nôtres + celles de Chariow
     GET  /api/admin/stats?days
   ========================================================================== */

const store = require('./_store');
const auth = require('./_auth');
const { cfg, request } = require('./_chariow');

function json(res, code, data, headers) {
  const corps = JSON.stringify(data);
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (headers) for (const k of Object.keys(headers)) res.setHeader(k, headers[k]);
  res.setHeader('Content-Length', Buffer.byteLength(corps));
  res.end(corps);
}

async function lireCorps(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const txt = typeof req.body === 'string' ? req.body : '';
  if (txt) { try { return JSON.parse(txt); } catch { return {}; } }
  return await new Promise((resolve) => {
    let brut = '';
    let taille = 0;
    req.on('data', (c) => {
      taille += c.length;
      if (taille > 32 * 1024) { req.destroy(); resolve({}); return; }
      brut += c;
    });
    req.on('end', () => { try { resolve(brut ? JSON.parse(brut) : {}); } catch { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

function chemin(req) {
  const brut = String(req.url || '/');
  const sansQuery = brut.split('?')[0];
  const i = sansQuery.indexOf('/api/admin');
  let fin = i >= 0 ? sansQuery.slice(i + '/api/admin'.length) : sansQuery;
  fin = fin.replace(/^\/+/, '').replace(/\/+$/, '');
  return fin || 'session';
}

/* ---------- Chariow : les vraies ventes ---------- */
async function ventesChariow(limite) {
  if (!cfg.apiKey) return { ok: false, raison: 'cle_absente', ventes: [] };
  const r = await request(cfg.apiBase + '/sales?per_page=' + Math.min(100, limite || 50), {
    method: 'GET',
    headers: { Authorization: 'Bearer ' + cfg.apiKey, Accept: 'application/json' },
  });
  if (r.status === 401 || r.status === 403) return { ok: false, raison: 'droits', ventes: [] };
  if (r.status >= 400) return { ok: false, raison: 'erreur_' + r.status, ventes: [] };
  const d = r.data && r.data.data;
  const liste = Array.isArray(d) ? d : Array.isArray(r.data) ? r.data : [];
  return {
    ok: true,
    ventes: liste.map((v) => ({
      id: v.id || '',
      statut: v.status || '',
      email: (v.customer && v.customer.email) || '',
      nom: [v.customer && v.customer.first_name, v.customer && v.customer.last_name].filter(Boolean).join(' ') ||
        (v.customer && v.customer.name) || '',
      telephone: (v.customer && v.customer.phone && v.customer.phone.number) || '',
      produit: (v.product && (v.product.name || v.product.id)) || '',
      produitId: (v.product && v.product.id) || '',
      montant: (v.total && Number(v.total.amount)) || 0,
      devise: (v.total && v.total.currency) || cfg.currency || 'XAF',
      paye: !!v.paid_at || v.status === 'completed' || v.status === 'paid',
      date: v.paid_at || v.created_at || '',
      source: 'chariow',
    })),
  };
}

module.exports = async function admin(req, res) {
  const methode = String(req.method || 'GET').toUpperCase();
  const route = chemin(req);

  /* --- ce que le tableau de bord doit savoir avant tout --- */
  if (route === 'session') {
    const s = auth.session(req);
    let nonLus = 0;
    if (s) {
      try { nonLus = (await store.lireMessages(200)).filter((m) => !m.lu).length; } catch (e) { nonLus = 0; }
    }
    return json(res, 200, {
      connecte: !!s,
      configure: auth.configure(),
      stockage: store.disponible() ? 'redis' : 'memoire',
      email: require('./_mail').configure() ? 'configuré' : 'absent',
      destinataire: require('./_mail').DESTINATAIRE(),
      nonLus,
      expire: s ? s.exp : null,
    });
  }

  if (route === 'login' && methode === 'POST') {
    if (!auth.configure()) {
      return json(res, 503, {
        error: 'Aucun mot de passe n’est configuré. Ajoutez ADMIN_PASSWORD dans les variables d’environnement Vercel, puis redéployez.',
        code: 'not_configured',
      });
    }
    if (await auth.tropDEssais(req)) {
      return json(res, 429, { error: 'Trop d’essais. Attendez un quart d’heure.', code: 'too_many' }, { 'Retry-After': '900' });
    }
    const corps = await lireCorps(req);
    if (!auth.memeMotDePasse(corps.password)) {
      return json(res, 401, { error: 'Mot de passe incorrect.', code: 'bad_password' });
    }
    await auth.reinitialiseEssais(req);
    return json(res, 200, { connecte: true }, { 'Set-Cookie': auth.cookieDeSession() });
  }

  /* --- à partir d'ici, il faut être connecté --- */
  const session = auth.session(req);
  if (!session) return json(res, 401, { error: 'Session expirée. Reconnectez-vous.', code: 'no_session' });

  if (route === 'logout') {
    return json(res, 200, { connecte: false }, { 'Set-Cookie': auth.cookieVide() });
  }

  if (route === 'catalogue') {
    if (methode === 'GET') {
      return json(res, 200, { configure: store.disponible() ? 'redis' : 'memoire', config: await store.lireConfig() });
    }
    if (methode === 'PUT' || methode === 'POST') {
      /* Sans base, un prix publié vivrait dans la mémoire d'une seule instance
         et disparaîtrait au redémarrage : on refuse plutôt que de mentir. */
      if (!store.disponible()) {
        return json(res, 409, {
          error: 'Le stockage n’est pas branché : les prix ne seraient pas conservés. Ajoutez l’intégration Upstash Redis dans Vercel (elle pose KV_REST_API_URL et KV_REST_API_TOKEN), puis redéployez.',
          code: 'no_storage',
        });
      }
      const corps = await lireCorps(req);
      const avant = await store.lireConfig();
      const propre = await store.ecrireConfig({
        produits: (corps && corps.produits) || corps,
        objectif: corps && corps.objectif != null ? corps.objectif : avant.objectif,
      });
      const change = Object.keys(propre.produits).filter((id) => {
        const a = avant.produits[id] || {};
        const b = propre.produits[id];
        return a.prix !== b.prix || a.prixPromo !== b.prixPromo || a.promo !== b.promo || a.actif !== b.actif;
      }).map((id) => {
        const b = propre.produits[id];
        return b.titre + ' : ' + b.prix + (b.promo && b.prixPromo != null ? ' (promo ' + b.prixPromo + ')' : '');
      });
      await store.ajouteEvenement('catalogue', change.length ? 'Prix publiés — ' + change.join(' · ') : 'Publication sans changement');
      return json(res, 200, { ok: true, config: propre, vitrine: store.vitrine(propre) });
    }
    return json(res, 405, { error: 'Méthode non autorisée.' });
  }

  /* Ajouter un contact à la main (WhatsApp, salon, téléphone…) : il rejoint
     exactement la même liste que les paniers du site. */
  if (route === 'contacts' && (methode === 'POST' || methode === 'PUT')) {
    const corps = await lireCorps(req);
    const net = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
    const prenom = net(corps.prenom, 60);
    const email = net(corps.email, 160);
    if (!prenom) return json(res, 400, { error: 'Indiquez au moins un prénom.' });
    if (email && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return json(res, 400, { error: 'Cette adresse e-mail ne semble pas valide.' });
    const lead = {
      date: new Date().toISOString(),
      produit: net(corps.produit, 40) || 'capital',
      prenom,
      nom: net(corps.nom, 60),
      email,
      telephone: net(corps.telephone, 40).replace(/[^0-9+]/g, ''),
      pays: net(corps.pays, 8).toUpperCase() || 'CM',
      etape: 'manuel',
      statut: 'contact',
      note: net(corps.note, 400),
    };
    if (!store.disponible()) return json(res, 409, { error: 'Le stockage n’est pas branché : le contact ne serait pas conservé.' });
    await store.ajouteLead(lead);
    return json(res, 200, { ok: true, contact: lead });
  }

  if (route === 'leads') {
    const url = new URL(req.url, 'http://local');
    const limite = Math.min(200, Math.max(1, Number(url.searchParams.get('limit')) || 100));
    return json(res, 200, { paniers: await store.lireLeads(limite) });
  }

  if (route === 'journal') {
    const url = new URL(req.url, 'http://local');
    const limite = Math.min(500, Math.max(1, Number(url.searchParams.get('limit')) || 100));
    return json(res, 200, { evenements: await store.lireJournal(limite) });
  }

  /* La sauvegarde : tout ce qui vit dans Redis, dans un seul fichier JSON.
     À télécharger une fois par semaine (ou par un cron) : si la base est
     effacée, l'historique des ventes, des messages et des demandes est gardé. */
  if (route === 'export') {
    const url = new URL(req.url, 'http://local');
    if (url.searchParams.get('type') === 'sauvegarde') {
      const [ventes, paniers, messages, journal, stats, config] = await Promise.all([
        store.lireVentes(5000), store.lireLeads(5000), store.lireMessages(500),
        store.lireJournal(500), store.lireStats(90), store.lireReglages().catch(() => null),
      ]);
      const paquet = {
        format: 'kheops-set/sauvegarde', version: 1,
        date: new Date().toISOString(), ventes, paniers, messages, journal, stats, config,
      };
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="kheops-sauvegarde-' + new Date().toISOString().slice(0, 10) + '.json"');
      res.setHeader('Cache-Control', 'no-store');
      return res.end(JSON.stringify(paquet));
    }
    const quoi = url.searchParams.get('type') === 'ventes' ? 'ventes' : 'paniers';
    const lignes = quoi === 'ventes' ? await store.lireVentes(2000) : await store.lireLeads(2000);
    const colonnes = quoi === 'ventes'
      ? [['date', 'Date'], ['nom', 'Nom'], ['email', 'Email'], ['telephone', 'Téléphone'], ['pays', 'Pays'], ['produit', 'Guide'], ['montant', 'Montant'], ['devise', 'Devise'], ['paye', 'Payée'], ['source', 'Origine'], ['paiementId', 'Référence']]
      : [['date', 'Date'], ['prenom', 'Prénom'], ['nom', 'Nom'], ['email', 'Email'], ['telephone', 'Téléphone'], ['pays', 'Pays'], ['produit', 'Guide'], ['etape', 'Étape'], ['statut', 'État']];
    const propre = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const csv = ['\ufeff' + colonnes.map((c) => propre(c[1])).join(';')]
      .concat(lignes.map((l) => colonnes.map((c) => propre(l[c[0]])).join(';')))
      .join('\r\n');
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="kheops-' + quoi + '-' + new Date().toISOString().slice(0, 10) + '.csv"');
    res.setHeader('Cache-Control', 'no-store');
    return res.end(csv);
  }

  if (route === 'orders' || route === 'ventes') {
    const url = new URL(req.url, 'http://local');
    const limite = Math.min(200, Math.max(1, Number(url.searchParams.get('limit')) || 50));
    const locales = await store.lireVentes(limite);
    let chariow = { ok: false, raison: 'non_interroge', ventes: [] };
    try { chariow = await ventesChariow(limite); } catch (e) { chariow = { ok: false, raison: 'injoignable', ventes: [] }; }
    return json(res, 200, {
      chariow: { ok: chariow.ok, raison: chariow.raison || null, ventes: chariow.ventes },
      locales,
    });
  }

  if (route === 'stats') {
    const url = new URL(req.url, 'http://local');
    const jours = Math.min(90, Math.max(1, Number(url.searchParams.get('days')) || 14));
    return json(res, 200, await store.lireStats(jours));
  }

  if (route === 'overview') {
    const [stats, paniers, ventes] = await Promise.all([
      store.lireStats(14),
      store.lireLeads(20),
      store.lireVentes(20),
    ]);
    const aujourdhui = stats.serie[stats.serie.length - 1] || { jour: '', vues: 0, sessions: 0 };
    const totalVues = stats.serie.reduce((n, j) => n + j.vues, 0);
    const vendus = ventes.filter((v) => v.paye);
    const revenu = vendus.reduce((n, v) => n + Number(v.montant || 0), 0);
    return json(res, 200, {
      stockage: store.disponible() ? 'redis' : 'memoire',
      aujourdhui,
      serie: stats.serie,
      totalVues14: totalVues,
      paniers14: paniers.length,
      ventes14: vendus.length,
      revenu14: revenu,
      devise: (await store.lireConfig()).devise,
      derniersPaniers: paniers.slice(0, 8),
      dernieresVentes: ventes.slice(0, 8),
      pages: stats.pages,
      sources: stats.sources,
      appareils: stats.appareils,
    });
  }

  /* ---------- la boîte de réception ---------- */
  if (route === 'messages') {
    if (methode === 'GET') {
      const messages = await store.lireMessages(200);
      const mail = require('./_mail');
      return json(res, 200, {
        messages,
        nonLus: messages.filter((m) => !m.lu).length,
        email: mail.configure() ? 'configuré' : 'absent',
        destinataire: mail.DESTINATAIRE(),
        expediteur: mail.EXPEDITEUR(),
        fournisseur: mail.fournisseur(),
        peutEcrireAuxVisiteurs: mail.peutEcrireAuxVisiteurs(),
        domaineVerifie: mail.peutEcrireAuxVisiteurs(),
      });
    }
    if (methode === 'POST' || methode === 'PUT') {
      const corps = await lireCorps(req);
      const action = String(corps.action || 'lire');
      const id = String(corps.id || '');
      if (!id) return json(res, 400, { error: 'Message inconnu.' });
      if (action === 'supprimer') {
        const ok = await store.supprimeMessage(id);
        return json(res, ok ? 200 : 404, ok ? { ok: true } : { error: 'Message introuvable.' });
      }
      if (action === 'repondre') {
        const texte = String(corps.texte || '').trim().slice(0, 4000);
        if (texte.length < 2) return json(res, 400, { error: 'La réponse est vide.' });
        const messages = await store.lireMessages(200);
        const message = messages.find((m) => String(m.id) === id);
        if (!message) return json(res, 404, { error: 'Message introuvable.' });
        const reglages = await store.lireReglages();
        let envoi = { envoye: false, raison: 'cle_absente' };
        try { envoi = await require('./_mail').reponse(message, texte, reglages); } catch (e) { envoi = { envoye: false, raison: 'erreur' }; }
        const maintenant = new Date().toISOString();
        const maj = await store.majMessage(id, (m) => Object.assign(m, {
          lu: true,
          statut: envoi.envoye ? 'repondu' : 'a_envoyer',
          reponses: (m.reponses || []).concat([{ date: maintenant, texte, envoye: !!envoi.envoye, raison: envoi.raison || null }]),
        }));
        return json(res, 200, {
          ok: true,
          envoye: !!envoi.envoye,
          raison: envoi.raison || null,
          explication: envoi.explication || null,
          message: maj,
          /* Sans clé d'e-mail, on rend au tableau de bord de quoi ouvrir la
             messagerie du propriétaire, texte déjà écrit : rien ne se perd. */
          lienMail: envoi.envoye ? null : 'mailto:' + (message.email || '') + '?subject=' + encodeURIComponent('Re : ' + (message.sujet || 'votre message')) + '&body=' + encodeURIComponent(texte),
        });
      }
      const lu = corps.lu !== false;
      const maj = await store.majMessage(id, (m) => Object.assign(m, { lu }));
      return json(res, maj ? 200 : 404, maj ? { ok: true, message: maj } : { error: 'Message introuvable.' });
    }
    return json(res, 405, { error: 'Méthode non autorisée.' });
  }

  /* ---------- l'e-mail : un test à la demande ---------- */
  if (route === 'mail') {
    if (methode !== 'POST') return json(res, 405, { error: 'Méthode non autorisée.' });
    const corps = await lireCorps(req);
    const mail = require('./_mail');
    if (!mail.configure()) {
      return json(res, 200, {
        envoye: false,
        raison: 'cle_absente',
        explication: 'Aucune clé Resend n’est branchée sur cet environnement : ajoutez RESEND_API_KEY dans Vercel (Production), puis redéployez. En attendant, les messages arrivent quand même dans Messages.',
      });
    }
    const r = await mail.test(String(corps.a || '').trim() || undefined);
    await store.ajouteEvenement('message', r.envoye ? 'E-mail de test envoyé à ' + r.destinataire : 'Test e-mail refusé — ' + (r.raison || '?'));
    return json(res, 200, r);
  }

  if (route === 'reglages') {
    if (methode === 'GET') {
      const r = await store.lireReglages();
      const mail = require('./_mail');
      return json(res, 200, {
        reglages: r,
        email: mail.configure() ? 'configuré' : 'absent',
        destinataire: mail.DESTINATAIRE(),
        expediteur: mail.EXPEDITEUR(),
        fournisseur: mail.fournisseur(),
        peutEcrireAuxVisiteurs: mail.peutEcrireAuxVisiteurs(),
        domaineVerifie: mail.peutEcrireAuxVisiteurs(),
        tableau: mail.TABLEAU(),
        stockage: store.disponible() ? 'redis' : 'memoire',
      });
    }
    if (methode === 'POST' || methode === 'PUT') {
      const corps = await lireCorps(req);
      const propre = await store.ecritReglages(corps || {});
      await store.ajouteEvenement('reglages', 'Réglages de réponse enregistrés');
      return json(res, 200, { ok: true, reglages: propre });
    }
    return json(res, 405, { error: 'Méthode non autorisée.' });
  }

  return json(res, 404, { error: 'Route inconnue.' });
};
