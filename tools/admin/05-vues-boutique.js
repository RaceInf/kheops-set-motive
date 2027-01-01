/* ==========================================================================
   v94 · la boutique : guides, prix, commandes, transactions, factures,
   calendrier — plus le tableau de données réutilisable (recherche, tri,
   pagination), les formulaires et les graphiques.
   ========================================================================== */

/* ---------- tableau de données réutilisable ---------- */
const TABLEAUX = {};
function preparerTableau(id, colonnes, lignes, options) {
  const o = options || {};
  TABLEAUX[id] = {
    colonnes, lignes,
    q: '', tri: o.tri || (colonnes[0] && colonnes[0].cle) || '', sens: o.sens || -1,
    page: 1, parPage: o.parPage || 8,
    filtre: 'tous', filtres: o.filtres || null, champFiltre: o.champFiltre || null,
    placeholder: o.placeholder || 'Rechercher…'
  };
  return '<div id="tbl-' + id + '">' + peindreTableau(id) + '</div>';
}
function lignesFiltrees(id) {
  const t = TABLEAUX[id];
  if (!t) return [];
  let l = t.lignes.slice();
  if (t.q) {
    const q = sansAccent(t.q);
    l = l.filter((x) => t.colonnes.some((c) => sansAccent(typeof c.texte === 'function' ? c.texte(x) : x[c.cle]).indexOf(q) !== -1));
  }
  if (t.filtre && t.filtre !== 'tous' && t.champFiltre) l = l.filter((x) => String(x[t.champFiltre]) === t.filtre);
  if (t.tri) {
    l.sort((a, b) => {
      const va = typeof a[t.tri] === 'number' ? a[t.tri] : sansAccent(a[t.tri]);
      const vb = typeof b[t.tri] === 'number' ? b[t.tri] : sansAccent(b[t.tri]);
      return (va > vb ? 1 : va < vb ? -1 : 0) * t.sens;
    });
  }
  return l;
}
function peindreTableau(id) {
  const t = TABLEAUX[id];
  if (!t) return '';
  const lignes = lignesFiltrees(id);
  const pages = Math.max(1, Math.ceil(lignes.length / t.parPage));
  if (t.page > pages) t.page = pages;
  const debut = (t.page - 1) * t.parPage;
  const vues = lignes.slice(debut, debut + t.parPage);
  const outils = '<div class="barre-outils" style="padding:14px 16px 0">' +
    '<div class="champ-recherche">' + ico('cible', 15) +
    '<input type="search" value="' + echappe(t.q) + '" placeholder="' + echappe(t.placeholder) + '" data-tbl="' + id + '" aria-label="Rechercher dans le tableau"></div>' +
    (t.filtres ? '<select class="btn" data-tbl-filtre="' + id + '">' + t.filtres.map((f) =>
      '<option value="' + echappe(f.valeur) + '"' + (t.filtre === f.valeur ? ' selected' : '') + '>' + echappe(f.nom) + '</option>').join('') + '</select>' : '') +
    '<span class="mini" style="margin-left:auto">' + nombre(lignes.length) + ' ligne(s)</span></div>';
  const entetes = t.colonnes.map((c) => '<th class="' + (c.num ? 'num' : '') + '" data-tri="' + id + '" data-cle="' + echappe(c.cle || '') + '" style="cursor:pointer">' +
    c.titre + (t.tri === c.cle ? (t.sens === 1 ? ' ▲' : ' ▼') : '') + '</th>').join('');
  const corps = vues.length
    ? vues.map((l) => '<tr>' + t.colonnes.map((c) => '<td class="' + (c.num ? 'num' : '') + '" data-col="' +
      echappe(String(c.titre || '').replace(/<[^>]*>/g, '')) + '">' +
      (typeof c.rendu === 'function' ? c.rendu(l)
        : (c.cle === 'telephone' || c.cle === 'tel' ? echappe(telephoneDit(l[c.cle]))
          : echappe(typeof c.texte === 'function' ? c.texte(l) : l[c.cle]))) + '</td>').join('') + '</tr>').join('')
    : '<tr><td colspan="' + t.colonnes.length + '">' + vide('Rien ne correspond', 'Essayez un autre mot ou effacez la recherche.') + '</td></tr>';
  const boutons = [];
  for (let p = 1; p <= pages; p++) {
    if (pages > 7 && p !== 1 && p !== pages && Math.abs(p - t.page) > 1) {
      if (boutons[boutons.length - 1] !== '…') boutons.push('…');
      continue;
    }
    boutons.push('<button class="page' + (p === t.page ? ' actif' : '') + '" data-page="' + id + '" data-valeur="' + p + '">' + p + '</button>');
  }
  const pagination = '<div class="pagination">' +
    '<button class="page" data-page="' + id + '" data-valeur="' + (t.page - 1) + '"' + (t.page === 1 ? ' disabled' : '') + '>‹</button>' +
    boutons.join('') +
    '<button class="page" data-page="' + id + '" data-valeur="' + (t.page + 1) + '"' + (t.page === pages ? ' disabled' : '') + '>›</button>' +
    '<span class="info">' + (lignes.length ? (debut + 1) + '–' + Math.min(lignes.length, debut + t.parPage) + ' sur ' + nombre(lignes.length) : 'aucune ligne') + '</span></div>';
  return outils + '<div class="tableau"><table><thead><tr>' + entetes + '</tr></thead><tbody>' + corps + '</tbody></table></div>' + pagination;
}
function majTableau(id) {
  const hote = document.getElementById('tbl-' + id);
  if (hote) hote.innerHTML = peindreTableau(id);
}

/* ---------- COMMANDES ---------- */
function vueCommandes() {
  const ventes = toutesLesVentes().slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return hautDePage('Commandes', 'Toutes les commandes : passerelle ouverte, payée, en attente.',
    '<a class="btn" href="#/api/admin/export?type=ventes">' + ico('telecharger', 16) + ' Exporter</a>',
    '<span>Boutique</span>' + ico('fleche', 12) + '<b>Commandes</b>') +
    carteSimple('', '', preparerTableau('commandes', [
      { titre: 'Client', cle: 'nom', texte: (v) => (v.nom || '') + ' ' + (v.email || ''), rendu: (v) => '<div class="ligne"><span class="avatar petit">' + echappe(initiales(v.nom, '')) + '</span><div><div class="fort">' + echappe(v.nom || '—') + '</div><div class="mini">' + echappe(v.email || '') + '</div></div></div>' },
      { titre: 'Guide', cle: 'produit', rendu: (v) => '<span class="pastille">' + echappe(v.produit || '—') + '</span>' },
      { titre: 'Date', cle: 'date', rendu: (v) => '<span class="mini">' + dateHeure(v.date) + '</span>' },
      { titre: 'Montant', cle: 'montant', num: true, texte: (v) => String(v.montant || 0), rendu: (v) => '<b>' + (v.montant ? nombre(v.montant) + ' ' + echappe(v.devise || '') : '—') + '</b>' },
      { titre: 'État', cle: 'paye', texte: (v) => (v.paye ? 'payee' : 'attente'), rendu: pastilleEtat },
      { titre: '', cle: 'id', rendu: (v) => '<button class="btn petit" data-faire="facture" data-id="' + echappe(v.paiementId || v.id || '') + '">' + ico('facture', 14) + '</button>' }
    ], ventes, {
      parPage: 8, tri: 'date',
      filtres: [{ nom: 'Toutes', valeur: 'tous' }, { nom: 'Payées', valeur: 'payee' }, { nom: 'En attente', valeur: 'attente' }],
      placeholder: 'Chercher un client, un guide…'
    }), { serre: false });
}

/* ---------- TRANSACTIONS ---------- */
function vueTransactions() {
  const ventes = ventesPayees().slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const ca = encaisse();
  const ceMois = ventesPayees().filter((v) => String(v.date).slice(0, 7) === new Date().toISOString().slice(0, 7)).reduce((s, v) => s + Number(v.montant || 0), 0);
  return hautDePage('Transactions', 'Chaque paiement confirmé, avec sa référence.',
    '', '<span>Boutique</span>' + ico('fleche', 12) + '<b>Transactions</b>') +
    '<div class="grille g3" style="margin-bottom:18px">' +
    metrique({ icone: 'cible', libelle: 'Encaissé (total)', valeur: montantCourt(ca) }) +
    metrique({ icone: 'calendrier', libelle: 'Ce mois', valeur: nombre(ceMois) + ' <small style="font-size:13px;color:var(--mute)">FCFA</small>' }) +
    metrique({ icone: 'echange', libelle: 'Transactions', valeur: nombre(ventes.length), note: ventes.length ? 'moyenne ' + nombre(Math.round(ca / ventes.length)) + ' FCFA' : '—' }) +
    '</div>' +
    carteSimple('Journal des paiements', '', preparerTableau('transactions', [
      { titre: 'Référence', cle: 'paiementId', rendu: (v) => '<code>' + echappe(String(v.paiementId || v.id || '—').slice(0, 18)) + '</code>' },
      { titre: 'Client', cle: 'nom', texte: (v) => (v.nom || '') + ' ' + (v.email || '') },
      { titre: 'Guide', cle: 'produit' },
      { titre: 'Date', cle: 'date', rendu: (v) => '<span class="mini">' + dateHeure(v.date) + '</span>' },
      { titre: 'Montant', cle: 'montant', num: true, rendu: (v) => '<b>' + nombre(v.montant) + ' ' + echappe(v.devise || 'FCFA') + '</b>' }
    ], ventes, { parPage: 10, tri: 'date' }));
}

/* ---------- FACTURES ---------- */
function vueFactures() {
  const ventes = ventesPayees().slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return hautDePage('Factures', 'Une facture par paiement. Elle s’imprime ou s’enregistre en PDF depuis le navigateur.',
    '', '<span>Boutique</span>' + ico('fleche', 12) + '<b>Factures</b>') +
    carteSimple('', '', preparerTableau('factures', [
      { titre: 'N°', cle: 'numero', texte: (v) => numeroFacture(v), rendu: (v) => '<code>' + numeroFacture(v) + '</code>' },
      { titre: 'Client', cle: 'nom', texte: (v) => (v.nom || '') + ' ' + (v.email || '') },
      { titre: 'Date', cle: 'date', rendu: (v) => '<span class="mini">' + dateCourt(v.date) + '</span>' },
      { titre: 'Montant', cle: 'montant', num: true, rendu: (v) => '<b>' + nombre(v.montant) + ' FCFA</b>' },
      { titre: '', cle: 'id', rendu: (v) => '<button class="btn petit" data-faire="facture" data-id="' + echappe(v.paiementId || v.id || '') + '">' + ico('oeil', 14) + ' Ouvrir</button>' }
    ], ventes, { parPage: 10, tri: 'date' }));
}
function numeroFacture(v) {
  const d = new Date(v.date || Date.now());
  const id = String(v.paiementId || v.id || '');
  const chiffres = (id.match(/\d+/g) || []).join('').slice(-4);
  const secours = String(Math.abs(id.split('').reduce((n, c) => (n * 31 + c.charCodeAt(0)) | 0, 7)) % 10000).padStart(4, '0');
  return 'KS-' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + (chiffres.padStart(4, '0') || secours);
}
function facture(v) {
  const p = (ETAT.config && ETAT.config.produits && ETAT.config.produits[v.produit]) || {};
  return '<div class="dialogue" style="width:min(680px,100%)">' +
    '<div class="ligne" style="justify-content:space-between;align-items:flex-start">' +
    '<div><div class="ligne"><span class="sigle" style="width:34px;height:34px;border-radius:10px;background:var(--ink);display:grid;place-items:center"><span style="display:flex"><i style="display:block;width:3px;height:16px;background:var(--brand-2);margin:0 1.5px;border-radius:2px"></i><i style="display:block;width:3px;height:16px;background:var(--brand-2);margin:0 1.5px;border-radius:2px"></i><i style="display:block;width:3px;height:16px;background:var(--brand-2);margin:0 1.5px;border-radius:2px"></i></span></span>' +
    '<b style="font-size:16px">Kheops Set</b></div><p class="mini" style="margin-top:6px">kheopset@gmail.com · +237 654 172 703</p></div>' +
    '<div style="text-align:right"><div class="mini">Facture</div><b>' + numeroFacture(v) + '</b><div class="mini">' + dateCourt(v.date) + '</div></div></div>' +
    '<div class="separateur"></div>' +
    '<div class="grille g2"><div><div class="mini">Client</div><b>' + echappe(v.nom || '—') + '</b><div class="mini">' + echappe(v.email || '') + '</div>' +
    (v.telephone ? '<div class="mini">+' + echappe(v.telephone) + '</div>' : '') + '</div>' +
    '<div><div class="mini">Paiement</div><b>' + (v.paye ? 'Confirmé' : 'En attente') + '</b><div class="mini">Référence ' + echappe(String(v.paiementId || v.id || '—').slice(0, 20)) + '</div></div></div>' +
    '<div class="separateur"></div>' +
    '<table><thead><tr><th>Désignation</th><th class="num">Montant</th></tr></thead><tbody><tr><td data-col="Désignation">' + echappe(p.titre || v.produit || 'Guide') + (p.pages ? ' — ' + p.pages + ' pages' : '') + '</td>' +
    '<td class="num" data-col="Montant"><b>' + nombre(v.montant) + ' ' + echappe(v.devise || 'FCFA') + '</b></td></tr></tbody></table>' +
    '<div class="ligne" style="justify-content:flex-end;gap:20px;margin-top:14px"><span class="mini">Total</span><b style="font-size:19px">' + nombre(v.montant) + ' ' + echappe(v.devise || 'FCFA') + '</b></div>' +
    '<p class="mini" style="margin-top:16px">Livraison numérique : le fichier PDF est envoyé à l’adresse ci-dessus. Aucune donnée de carte n’est conservée par Kheops Set.</p>' +
    '<div class="pied"><button class="btn" data-fermer>Fermer</button><button class="btn nuit" onclick="window.print()">Imprimer / PDF</button></div></div>';
}

/* ---------- GUIDES ---------- */
function vueGuides() {
  const produits = (ETAT.config && ETAT.config.produits) || {};
  const ventes = toutesLesVentes();
  const parProduitVentes = parProduit(ventes, 'produit');
  return hautDePage('Guides', 'Les trois livres, leur prix, leurs pages et ce qu’ils rapportent.',
    '<a class="btn or" href="#/prix">' + ico('etiquettes', 16) + ' Modifier les prix</a>',
    '<span>Boutique</span>' + ico('fleche', 12) + '<b>Guides</b>') +
    '<div class="grille g3">' + Object.keys(produits).map((id) => {
      const p = produits[id];
      const promo = p.promo && p.prixPromo != null;
      return carteSimple('', '',
        '<div class="ligne" style="gap:14px;align-items:flex-start">' +
        '<span class="carre" style="width:56px;background:var(--brand-doux);color:var(--brand-texte);flex:0 0 auto">' + ico('livre', 24) + '</span>' +
        '<div style="min-width:0"><h3 style="font-size:15px">' + echappe(p.titre) + '</h3>' +
        '<div class="mini">' + p.pages + ' pages · PDF · ' + (p.actif === false ? 'hors ligne' : 'en vente') + '</div></div></div>' +
        '<div class="separateur"></div>' +
        '<div class="ligne" style="justify-content:space-between"><span class="mini">Prix affiché</span>' +
        '<b>' + (promo ? '<s style="color:var(--mute);font-weight:600">' + nombre(p.prix) + '</s> ' + nombre(p.prixPromo) : nombre(p.prix)) + ' FCFA</b></div>' +
        (promo ? '<div style="margin-top:6px"><span class="pastille vert">Promo −' + Math.round((1 - p.prixPromo / p.prix) * 100) + ' %</span></div>' : '') +
        '<div class="separateur"></div>' +
        '<div class="ligne" style="justify-content:space-between"><span class="mini">Commandes</span><b>' + nombre(parProduitVentes[id] || 0) + '</b></div>' +
        '<div class="ligne" style="justify-content:space-between;margin-top:6px"><span class="mini">Pages</span><b>' + p.pages + '</b></div>');
    }).join('') + '</div>';
}

/* ---------- PRIX ET PROMOTIONS ---------- */
function vuePrix() {
  const produits = (ETAT.config && ETAT.config.produits) || {};
  const stockage = (ETAT.session && ETAT.session.stockage) || 'memoire';
  const pret = stockage === 'redis';
  return hautDePage('Prix & promotions', 'Le site lit ces prix dans la minute. Une promotion affiche le prix réel barré.',
    '<button class="btn or" id="publier-prix" data-faire="publier-prix"' + (pret ? '' : ' disabled') + '>' + ico('check', 16) + ' Publier sur le site</button>',
    '<span>Boutique</span>' + ico('fleche', 12) + '<b>Prix & promotions</b>') +
    (pret ? '' : '<div class="alerte avertir" style="margin-bottom:18px">' + ico('alerte', 18) + '<div><b>Stockage non branché</b>Ajoutez l’intégration Upstash Redis dans Vercel, puis redéployez : sans base, un prix publié ne serait pas conservé.</div></div>') +
    '<div class="grille" style="gap:14px">' + Object.keys(produits).map((id) => {
      const p = produits[id];
      const promo = p.promo && p.prixPromo != null;
      return '<section class="carte" data-prod="' + id + '">' +
        '<div class="ligne" style="align-items:flex-start;gap:14px;flex-wrap:wrap">' +
        '<div style="min-width:180px;flex:1"><h3>' + echappe(p.titre) + '</h3><div class="mini">' + p.pages + ' pages</div></div>' +
        '<div class="champ" style="width:150px"><label>Prix normal</label><input type="number" min="0" step="5" data-role="prix" value="' + p.prix + '"></div>' +
        '<div class="champ" style="width:150px"><label>Prix promo</label><input type="number" min="0" step="5" data-role="prixPromo" value="' + (p.prixPromo == null ? '' : p.prixPromo) + '" placeholder="—"></div>' +
        '<div style="width:120px;padding-top:22px"><label class="bascule"><input type="checkbox" data-role="promo"' + (promo ? ' checked' : '') + '><span class="rail"></span>Promo</label></div>' +
        '<div style="width:130px;padding-top:24px"><span class="mini" data-role="apercu">' + (promo ? '<span class="pastille vert">−' + Math.round((1 - p.prixPromo / p.prix) * 100) + ' %</span>' : '<span class="pastille">Prix normal</span>') + '</span></div>' +
        '</div></section>';
    }).join('') + '</div>' +
    '<div style="height:18px"></div>' +
    carteSimple('Rappel des règles', 'Ce que le site fait tout seul',
      '<div class="grille g2"><div><div class="alerte succes" style="margin-bottom:10px">' + ico('check', 18) + '<div><b>Promotion valide</b>Le prix réel est barré, le prix promo s’affiche, la remise est calculée.</div></div>' +
      '<div class="alerte info">' + ico('info', 18) + '<div><b>Promo plus chère que le prix normal</b>Refusée : le produit garde son prix, aucune fausse remise.</div></div></div>' +
      '<div><div class="alerte info" style="margin-bottom:10px">' + ico('info', 18) + '<div><b>Délai</b>60 secondes au maximum (cache de la vitrine).</div></div>' +
      '<div class="alerte avertir">' + ico('alerte', 18) + '<div><b>Base indisponible</b>Le site retombe sur les prix livrés : jamais de page en erreur.</div></div></div></div>');
}

/* ---------- CALENDRIER ---------- */
function vueCalendrier() {
  const st = ETAT.stats[30] || { serie: [] };
  const parJour = {};
  (st.serie || []).forEach((j) => { parJour[j.jour] = j.vues; });
  const ventesParJour = {};
  toutesLesVentes().forEach((v) => { const j = String(v.date).slice(0, 10); ventesParJour[j] = (ventesParJour[j] || 0) + 1; });
  const d = new Date();
  const annee = d.getFullYear(), mois = d.getMonth();
  const premier = new Date(annee, mois, 1);
  const decalage = (premier.getDay() + 6) % 7;
  const nbJours = new Date(annee, mois + 1, 0).getDate();
  const cases = [];
  for (let i = 0; i < decalage; i++) cases.push({ hors: true });
  for (let j = 1; j <= nbJours; j++) {
    const cle = annee + '-' + ('0' + (mois + 1)).slice(-2) + '-' + ('0' + j).slice(-2);
    const v = parJour[cle] || 0;
    const n = v === 0 ? 0 : v < 5 ? 1 : v < 12 ? 2 : v < 25 ? 3 : 4;
    cases.push({ jour: j, v, n, ventes: ventesParJour[cle] || 0, auj: j === d.getDate() });
  }
  const total = Object.keys(parJour).filter((k) => k.slice(0, 7) === annee + '-' + ('0' + (mois + 1)).slice(-2)).reduce((a, k) => a + parJour[k], 0);
  return hautDePage('Calendrier', 'L’intensité des visites, jour par jour, sur le mois en cours.',
    '<button class="btn" data-faire="rafraichir">' + ico('echange', 16) + ' Rafraîchir</button>',
    '<span>Boutique</span>' + ico('fleche', 12) + '<b>Calendrier</b>') +
    '<div class="grille g32">' +
    carteSimple(new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(d), total + ' page(s) vue(s) ce mois',
      '<div class="calendrier">' + ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'].map((j) => '<div class="j">' + j + '</div>').join('') +
      cases.map((c) => c.hors ? '<div></div>' : '<div class="c n' + c.n + (c.auj ? ' avert' : '') + '" title="' + c.jour + ' : ' + c.v + ' visite(s), ' + c.ventes + ' commande(s)">' +
        c.jour + (c.ventes ? '<small>' + c.ventes + ' v.</small>' : '') + '</div>').join('') + '</div>' +
      '<div class="legende"><span><i style="background:var(--card-2)"></i>aucune</span><span><i style="background:color-mix(in srgb,var(--brand) 28%,var(--card))"></i>quelques-unes</span>' +
      '<span><i style="background:color-mix(in srgb,var(--brand) 72%,var(--card))"></i>beaucoup</span><span><i style="background:var(--vert)"></i>jour avec vente</span></div>') +
    carteSimple('À retenir', '',
      '<div style="display:grid;gap:12px">' +
      '<div class="ligne" style="justify-content:space-between"><span class="mini">Meilleur jour</span><b>' + (Object.keys(parJour).sort((a, b) => parJour[b] - parJour[a])[0] || '—') + '</b></div>' +
      '<div class="ligne" style="justify-content:space-between"><span class="mini">Jours avec visites</span><b>' + nombre(Object.keys(parJour).filter((k) => parJour[k] > 0).length) + '</b></div>' +
      '<div class="ligne" style="justify-content:space-between"><span class="mini">Commandes ce mois</span><b>' + nombre(toutesLesVentes().filter((v) => String(v.date).slice(0, 7) === annee + '-' + ('0' + (mois + 1)).slice(-2)).length) + '</b></div>' +
      '<div class="separateur"></div><p class="mini">Le calendrier se nourrit du compteur maison (sans cookie) et des commandes enregistrées. Changer d’onglet du navigateur ne change rien : le décompte est côté serveur.</p></div>') +
    '</div>';
}

/* ---------- TABLEAU SIMPLE ---------- */
function vueTableauSimple() {
  const paniers = tousLesPaniers().slice(0, 12);
  return hautDePage('Tableau simple', 'Une table lisible, sans outil : la version imprimable.',
    '', '<span>Tableaux</span>' + ico('fleche', 12) + '<b>Tableau simple</b>') +
    carteSimple('Paniers récents', 'Douze lignes au plus',
      '<div class="tableau"><table><thead><tr><th>Date</th><th>Personne</th><th>Email</th><th>Pays</th><th>Guide</th></tr></thead><tbody>' +
      (paniers.length ? paniers.map((p) => '<tr><td class="mini" data-col="Date">' + dateHeure(p.date) + '</td><td class="fort" data-col="Personne">' + echappe((p.prenom || '') + ' ' + (p.nom || '')) + '</td>' +
        '<td class="mini" data-col="Email">' + echappe(p.email || '') + '</td><td data-col="Pays">' + echappe(p.pays || '—') + '</td><td data-col="Guide"><span class="pastille">' + echappe(p.produit || '—') + '</span></td></tr>').join('')
        : '<tr><td colspan="5">' + vide('Aucun panier') + '</td></tr>') + '</tbody></table></div>', { serre: true });
}

/* ---------- TABLEAU DE DONNÉES ---------- */
function vueTableauDonnees() {
  const ligneClients = (ETAT.leads || []).map((p, i) => Object.assign({}, p, {
    cle: 'C-' + String(1000 + i), achete: ventesPayees().some((v) => (v.email || '').toLowerCase() === (p.email || '').toLowerCase()) ? 'oui' : 'non',
    paiement: p.statut || 'panier'
  }));
  return hautDePage('Tableau de données', 'Recherche, tri par colonne, filtre et pagination — tout est vivant.',
    '<button class="btn" data-faire="exporter-paniers">' + ico('telecharger', 16) + ' Exporter</button>',
    '<span>Tableaux</span>' + ico('fleche', 12) + '<b>Tableau de données</b>') +
    carteSimple('', '', preparerTableau('donnees', [
      { titre: 'Réf.', cle: 'cle', rendu: (v) => '<code>' + echappe(v.cle) + '</code>' },
      { titre: 'Personne', cle: 'prenom', texte: (v) => (v.prenom || '') + ' ' + (v.nom || '') + ' ' + (v.email || ''), rendu: (v) => '<div class="ligne"><span class="avatar petit">' + echappe(initiales(v.prenom, v.nom)) + '</span><div><div class="fort">' + echappe((v.prenom || '') + ' ' + (v.nom || '')) + '</div><div class="mini">' + echappe(v.email || '') + '</div></div></div>' },
      { titre: 'Téléphone', cle: 'telephone', rendu: (v) => '<span class="mini">' + (v.telephone ? '+' + echappe(v.telephone) : '—') + '</span>' },
      { titre: 'Pays', cle: 'pays' },
      { titre: 'Guide', cle: 'produit', rendu: (v) => '<span class="pastille">' + echappe(v.produit || '—') + '</span>' },
      { titre: 'Achat', cle: 'achete', texte: (v) => v.achete, rendu: (v) => v.achete === 'oui' ? '<span class="pastille vert">a acheté</span>' : '<span class="pastille">contact</span>' },
      { titre: 'Date', cle: 'date', rendu: (v) => '<span class="mini">' + dateCourt(v.date) + '</span>' }
    ], ligneClients, {
      parPage: 8, tri: 'date',
      filtres: [{ nom: 'Tous', valeur: 'tous' }, { nom: 'Ont acheté', valeur: 'oui' }, { nom: 'Contacts', valeur: 'non' }],
      champFiltre: 'achete', placeholder: 'Chercher un nom, un email, un pays…'
    }));
}

/* ---------- FORMULAIRES ---------- */

/* ---------- GRAPHIQUES ---------- */
function vueGraphique(type) {
  const st = ETAT.stats[14] || { serie: [], sources: {}, appareils: {}, pages: {} };
  const serie = st.serie.map((j) => ({ jour: j.jour.slice(8) + '/' + j.jour.slice(5, 7), v: j.vues }));
  const pages = Object.keys(st.pages).map((k) => ({ nom: k, v: st.pages[k] })).sort((a, b) => b.v - a.v).slice(0, 6);
  const titres = {
    courbe: ['Graphique en courbe', 'Les visites, jour par jour', graphiqueLigne(serie, { hauteur: 280 })],
    barres: ['Graphique en barres', 'Les visites, en colonnes', barresHtml(serie.length ? serie : [{ jour: '—', v: 0 }], { hauteur: 240 })],
    camembert: ['Graphique en secteurs', 'La part de chaque source',
      '<div style="display:flex;justify-content:center">' + graphiqueDonut(pages.length ? pages.map((p, i) => ({ nom: p.nom, v: p.v, c: ['#a97f36', '#12805c', '#175cd3', '#b42318', '#7d7b72', '#c9a157'][i] })) : [{ nom: '—', v: 1, c: 'var(--line)' }], 220, 26) + '</div>' +
      '<div class="legende" style="justify-content:center">' + pages.map((p, i) => '<span><i style="background:' + ['#a97f36', '#12805c', '#175cd3', '#b42318', '#7d7b72', '#c9a157'][i] + '"></i>' + echappe(p.nom) + ' · ' + nombre(p.v) + '</span>').join('') + '</div>'],
    radar: ['Graphique radar', 'Trois dimensions comparées',
      '<div style="display:flex;justify-content:center">' + graphiqueRadar(['Visites', 'Paniers', 'Ventes', 'Guides', 'Trafic direct'], [
        { valeurs: [1, Math.min(1, (ETAT.leads || []).length / 20), Math.min(1, ventesPayees().length / 10), 0.6, 0.45], c: '#a97f36' }
      ], 280) + '</div>'],
    radial: ['Graphique radial', 'Objectif du mois',
      '<div style="display:flex;justify-content:center;padding:10px 0">' + graphiqueRadial(Number((ETAT.config && ETAT.config.objectif) || 0) ? encaisse() / Number(ETAT.config.objectif) : 0, { taille: 240, epaisseur: 22 }) + '</div>' +
      '<p class="mini" style="text-align:center">' + nombre(encaisse()) + ' FCFA encaissés sur ' + nombre(Number((ETAT.config && ETAT.config.objectif) || 0)) + ' FCFA.</p>']
  };
  const t = titres[type] || titres.courbe;
  return hautDePage(t[0], t[1], '', '<span>Analyse</span>' + ico('fleche', 12) + '<b>' + t[0] + '</b>') +
    carteSimple('', '', t[2]) +
    '<div style="height:18px"></div>' +
    '<div class="grille g3">' +
    ['courbe', 'barres', 'camembert', 'radar', 'radial'].map((k) =>
      '<a class="carte" href="#/graphiques/' + k + '" style="display:block;padding:16px">' +
      '<div class="ligne">' + ico('courbe', 18) + '<b style="font-size:13px">' + (titres[k][0]) + '</b>' +
      (k === type ? '<span class="pastille or" style="margin-left:auto">ici</span>' : ico('fleche', 14, 'pousse')) + '</div></a>').join('') +
    '</div>';
}
