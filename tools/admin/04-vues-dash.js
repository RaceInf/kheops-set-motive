/* ==========================================================================
   v94 · les tableaux de bord : vue d'ensemble, ventes, trafic, marketing,
   clients, guides, prix, commandes, transactions, factures, calendrier.
   ========================================================================== */

/* ---------- petites briques de mise en page ---------- */
function hautDePage(titre, sous, actions, fil) {
  return (fil ? '<div class="fil">' + fil + '</div>' : '') +
    '<div class="haut"><div><h1>' + titre + '</h1>' + (sous ? '<p>' + sous + '</p>' : '') + '</div>' +
    (actions ? '<div class="actions">' + actions + '</div>' : '') + '</div>';
}
function carteSimple(titre, sous, corps, options) {
  const o = options || {};
  return '<section class="carte' + (o.serre ? ' serre' : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + '>' +
    (titre ? '<div class="entete-carte"><div><h3>' + titre + '</h3>' + (sous ? '<div class="sous" style="margin:0">' + sous + '</div>' : '') + '</div>' +
      (o.outils ? '<div class="pousse">' + o.outils + '</div>' : '') + '</div>' : '') + corps + '</section>';
}
function metrique(m) {
  return '<div class="metrique"><div class="icone">' + ico(m.icone, 22) + '</div>' +
    '<div class="bas"><div><div class="libelle">' + m.libelle + '</div><div class="valeur">' + m.valeur + '</div></div>' +
    (m.spark ? sparkline(m.spark, m.couleur) : '') + '</div>' +
    '<div class="ligne" style="margin-top:10px">' + (m.tendance != null
      ? '<span class="tendance ' + (m.tendance > 0 ? 'haut' : (m.tendance < 0 ? 'bas' : 'plat')) + '">' +
        (m.tendance > 0 ? '▲' : (m.tendance < 0 ? '▼' : '■')) + ' ' + pct(Math.abs(m.tendance)) + '</span>'
      : '') + (m.note ? '<span class="mini">' + m.note + '</span>' : '') + '</div></div>';
}
function pastilleEtat(v) {
  if (v.paye) return '<span class="pastille vert">Payée</span>';
  if (v.source === 'passerelle') return '<span class="pastille orange">Passerelle</span>';
  return '<span class="pastille">En attente</span>';
}

/* ---------- données calculées ---------- */
function tousLesPaniers() { return ETAT.leads || []; }
function toutesLesVentes() { return (ETAT.ventes && ETAT.ventes.locales) || []; }
function ventesPayees() { return toutesLesVentes().filter((v) => v.paye); }
function encaisse() { return ventesPayees().reduce((s, v) => s + (Number(v.montant) || 0), 0); }
function parProduit(lignes, cle) {
  const out = {};
  lignes.forEach((l) => { const k = l[cle] || '—'; out[k] = (out[k] || 0) + 1; });
  return out;
}
function serieMois(lignes, champ) {
  const out = [];
  const d = new Date();
  for (let i = 11; i >= 0; i--) {
    const m = new Date(d.getFullYear(), d.getMonth() - i, 1);
    const cle = m.toISOString().slice(0, 7);
    const v = lignes.filter((l) => String(l[champ] || '').slice(0, 7) === cle);
    out.push({ jour: moisCourt(m.getMonth()), court: moisCourt(m.getMonth()).replace('.', ''), v: v.length, mois: cle });
  }
  return out;
}
function serieJours(depuisJours) {
  const s = ETAT.stats[depuisJours] && ETAT.stats[depuisJours].serie;
  return (s || []).map((j) => ({ jour: j.jour.slice(8) + '/' + j.jour.slice(5, 7), court: j.jour.slice(8), v: j.vues }));
}
function visitesTotales() {
  const s = ETAT.stats[14] && ETAT.stats[14].serie || [];
  return s.reduce((a, j) => a + j.vues, 0);
}
function tauxConversion() {
  const vues = visitesTotales();
  return vues ? (ventesPayees().length / vues) * 100 : 0;
}

/* ==========================================================================
   v98 · la vue d'ensemble, calquée sur le démo TailAdmin
   Deux tuiles et une jauge en haut, les ventes de l'année au milieu, la courbe
   des statistiques en pleine largeur, puis la démographie et les commandes.
   ========================================================================== */

/* une carte au dessin du démo */
function carteTa(titre, sous, corps, outils) {
  return '<section class="ta">' +
    ((titre || outils) ? '<div class="ta-tete"><div style="min-width:0"><h3>' + titre + '</h3>' +
      (sous ? '<div class="ta-sous">' + sous + '</div>' : '') + '</div>' +
      (outils ? '<div class="pousse">' + outils + '</div>' : '') + '</div>' : '') + corps + '</section>';
}

/* ---------- la carte du monde, faite de points et de continents ---------- */
const CONTINENTS = [
  [[72, -165], [70, -110], [62, -78], [47, -52], [25, -80], [18, -95], [30, -117], [48, -125], [58, -140], [68, -160]],
  [[82, -40], [70, -22], [60, -45], [68, -55], [78, -58]],
  [[12, -77], [8, -60], [0, -50], [-10, -37], [-25, -48], [-40, -62], [-55, -70], [-35, -73], [-15, -76], [-2, -80]],
  [[70, 10], [68, 30], [60, 30], [45, 28], [36, 22], [38, 10], [44, -9], [55, -8], [62, 5]],
  [[37, -17], [32, 10], [31, 32], [15, 40], [0, 42], [-15, 40], [-34, 20], [-30, 15], [-5, 8], [5, -8], [15, -17], [28, -13], [35, -6]],
  [[75, 60], [72, 140], [60, 160], [45, 145], [35, 140], [22, 120], [10, 105], [8, 78], [22, 60], [35, 45], [45, 40], [60, 30], [70, 40]],
  [[-11, 132], [-20, 150], [-38, 148], [-35, 118], [-20, 115]],
  [[-13, 49], [-25, 47], [-22, 44], [-15, 45]],
];
/* les coordonnées des pays qui nous écrivent le plus */
const COORD_PAYS = {
  CM: [4, 12], CI: [7.5, -5.5], SN: [14.5, -14.5], GA: [-1, 11.8], CG: [-1, 15],
  CD: [-3, 23], TD: [15, 19], ML: [17, -4], BF: [13, -1.5], TG: [8, 1.2],
  BJ: [9.3, 2.3], NE: [17, 9], GN: [10.5, -11], MA: [32, -6], DZ: [28, 3],
  TN: [34, 9], NG: [10, 8], GH: [8, -1], KE: [0, 37], ZA: [-29, 24],
  FR: [46.5, 2.5], BE: [50.5, 4.5], CH: [46.8, 8.2], CA: [56, -106], US: [39, -98],
  GB: [54, -2], DE: [51, 10], ES: [40, -4], IT: [42.5, 12.5], PT: [39.5, -8],
  NL: [52, 5.5], LU: [49.8, 6.1], HT: [19, -72], BR: [-10, -52], IN: [22, 79],
  AE: [24, 54], SA: [24, 45], TR: [39, 35], CN: [35, 104],
};
function dansContinent(lat, lon, poly) {
  let dedans = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [la1, lo1] = poly[i], [la2, lo2] = poly[j];
    if ((lo1 > lon) !== (lo2 > lon) && lat < ((la2 - la1) * (lon - lo1)) / (lo2 - lo1) + la1) dedans = !dedans;
  }
  return dedans;
}
function carteMonde(paysListe) {
  const w = 420, h = 190, cols = 62, lignes = 29;
  const xDe = (lon) => ((lon + 180) / 360) * w;
  const yDe = (lat) => ((78 - lat) / 150) * h;
  let points = '';
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < lignes; j++) {
      const lon = -180 + (i + 0.5) * (360 / cols);
      const lat = 78 - (j + 0.5) * (150 / lignes);
      const terre = CONTINENTS.some((poly) => dansContinent(lat, lon, poly));
      if (!terre) continue;
      points += '<circle cx="' + xDe(lon).toFixed(1) + '" cy="' + yDe(lat).toFixed(1) + '" r="1.5"/>';
    }
  }
  const maxV = Math.max(1, ...paysListe.map((p) => p.v));
  const marques = paysListe.map((p, i) => {
    const c = COORD_PAYS[p.code];
    if (!c) return '';
    const r = 2.6 + (p.v / maxV) * 3.4;
    return '<g class="ta-marque" style="--d:' + (i * 120) + 'ms">' +
      '<circle class="ta-halo" cx="' + xDe(c[1]).toFixed(1) + '" cy="' + yDe(c[0]).toFixed(1) + '" r="' + (r + 5).toFixed(1) + '"/>' +
      '<circle cx="' + xDe(c[1]).toFixed(1) + '" cy="' + yDe(c[0]).toFixed(1) + '" r="' + r.toFixed(1) + '"/>' +
      '<title>' + echappe(p.nom) + ' · ' + nombre(p.v) + '</title></g>';
  }).join('');
  return '<div class="ta-carte-monde"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Carte des pays">' +
    '<g class="ta-points-monde">' + points + '</g>' + marques + '</svg></div>';
}

/* ---------- les chiffres ---------- */
function caDuJour(ventes) {
  const jour = new Date().toISOString().slice(0, 10);
  return (ventes || []).filter((v) => v.paye && String(v.date || '').slice(0, 10) === jour)
    .reduce((n, v) => n + (Number(v.montant) || 0), 0);
}
function caDeLaVeille(ventes) {
  const j = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  return (ventes || []).filter((v) => v.paye && String(v.date || '').slice(0, 10) === j)
    .reduce((n, v) => n + (Number(v.montant) || 0), 0);
}
function clientsUniques() {
  const vus = {};
  const ajoute = (email, tel) => {
    const k = String(email || '').trim().toLowerCase() || String(tel || '').replace(/\D/g, '');
    if (k) vus[k] = 1;
  };
  (ETAT.leads || []).forEach((l) => ajoute(l.email, l.telephone));
  ((ETAT.ventes && ETAT.ventes.locales) || []).forEach((v) => ajoute(v.email, v.telephone));
  (((ETAT.ventes && ETAT.ventes.chariow) || {}).ventes || []).forEach((v) => ajoute(v.email, v.telephone));
  return Object.keys(vus).length;
}
function joursDepuis(date, n) {
  const d = new Date(date);
  if (isNaN(d)) return false;
  return (Date.now() - d.getTime()) / 86400000 <= n;
}
function parJour(liste, jours) {
  const out = [];
  const parCle = {};
  liste.forEach((x) => {
    const k = String(x.date || '').slice(0, 10);
    if (k) parCle[k] = (parCle[k] || 0) + 1;
  });
  const s = (ETAT.stats[jours] && ETAT.stats[jours].serie) || [];
  return s.map((j) => ({ jour: j.jour, vues: j.vues, paniers: parCle[j.jour] || 0 }));
}

/* ---------- VUE D'ENSEMBLE ---------- */
function vueEnsemble() {
  const paniers = tousLesPaniers();
  const ventes = toutesLesVentes();
  const payees = ventesPayees();
  const ca = encaisse();
  const objectif = Number((ETAT.config && ETAT.config.objectif) || 200000);
  const part = objectif ? ca / objectif : 0;
  const periode = Number(ETAT.periodeStats) || 14;
  const stats = ETAT.stats[periode] || { serie: [], pays: {} };
  const clients = clientsUniques();

  /* les variations : les 7 derniers jours contre les 7 d'avant */
  const leads = ETAT.leads || [];
  const recents = leads.filter((l) => joursDepuis(l.date, 7)).length;
  const avant = leads.filter((l) => { const d = new Date(l.date); const a = (Date.now() - d.getTime()) / 86400000; return a > 7 && a <= 14; }).length;
  const varClients = avant ? ((recents - avant) / avant) * 100 : (recents ? 100 : null);
  const cmdRecentes = ventes.filter((v) => joursDepuis(v.date, 7)).length + paniers.filter((p) => joursDepuis(p.date, 7)).length;
  const cmdAvant = ventes.filter((v) => { const a = (Date.now() - new Date(v.date).getTime()) / 86400000; return a > 7 && a <= 14; }).length +
    paniers.filter((p) => { const a = (Date.now() - new Date(p.date).getTime()) / 86400000; return a > 7 && a <= 14; }).length;
  const varCmd = cmdAvant ? ((cmdRecentes - cmdAvant) / cmdAvant) * 100 : (cmdRecentes ? 100 : null);

  /* douze mois de ventes, en barres pilule */
  const serieM = serieMois(ventes.concat(paniers.map((p) => ({ date: p.date }))), 'date')
    .map((m) => ({ libelle: m.jour, court: m.court, v: m.v }));

  /* la courbe des statistiques : visites et paniers, jour par jour */
  const parJourListe = parJour(paniers.map((p) => ({ date: p.date })), periode);
  const labels = parJourListe.map((j) => j.jour.slice(8) + '/' + j.jour.slice(5, 7));
  const aire = aireDouble({
    hauteur: 268,
    titre: 'visites et paniers',
    labels: labels.length ? labels : ['—', '—'],
    series: [
      { nom: 'Visites', couleur: '#465fff', valeurs: parJourListe.length ? parJourListe.map((j) => j.vues) : [0, 0] },
      { nom: 'Paniers', couleur: '#a97f36', valeurs: parJourListe.length ? parJourListe.map((j) => j.paniers) : [0, 0] },
    ],
  });

  /* la démographie : les clients d'abord, les visites ensuite */
  const compte = {};
  paniers.forEach((p) => { const c = String(p.pays || '').toUpperCase(); if (/^[A-Z]{2}$/.test(c)) compte[c] = (compte[c] || 0) + 1; });
  let paysSource = 'clients';
  if (!Object.keys(compte).length) {
    paysSource = 'visites';
    Object.keys(stats.pays || {}).forEach((c) => { if (/^[A-Z]{2}$/.test(c)) compte[c] = (compte[c] || 0) + stats.pays[c]; });
  }
  const paysTotal = Object.keys(compte).reduce((n, k) => n + compte[k], 0) || 1;
  const paysListe = Object.keys(compte).map((c) => Object.assign({ code: c, v: compte[c], part: (compte[c] / paysTotal) * 100 }, paysDit(c)))
    .sort((a, b) => b.v - a.v).slice(0, 4);

  /* les commandes récentes, avec la couverture du guide */
  const couv = (produit) => {
    const p = String(produit || '').toLowerCase();
    if (/capital|bâtisseur/.test(p) && /capital/.test(p)) return './assets/web/capital.webp';
    if (/code/.test(p)) return './assets/web/code.webp';
    if (/protocole|isolation/.test(p)) return './assets/web/protocole.webp';
    if (/capital/.test(p)) return './assets/web/capital.webp';
    return '';
  };
  const recentes = regroupeVentes(ventes).slice(0, 5);
  const lignesCmd = recentes.map((v) => {
    const e = etatDeVente(v.statut, v.paye);
    const ton = /Payée/.test(e.texte) ? 'payee' : (/Rembours/.test(e.texte) ? 'neutre' : (/Échouée/.test(e.texte) ? 'annulee' : 'attente'));
    const img = couv(v.produit);
    return '<tr><td><div class="ta-produit"><span class="ta-vignette">' +
      (img ? '<img src="' + img + '" alt="" loading="lazy">' : ico('livre', 18)) + '</span>' +
      '<span style="min-width:0"><b>' + echappe(v.produit || 'Guide') + '</b><small>' + echappe(v.nom || v.email || '—') + '</small></span></div></td>' +
      '<td class="mini" data-col="Date">' + dateCourt(v.date) + '</td>' +
      '<td class="ta-prix" data-col="Montant">' + (v.montant ? nombre(v.montant) + ' ' + echappe(v.devise || 'FCFA') : '—') + '</td>' +
      '<td data-col="État"><span class="ta-etat ' + ton + '">' + echappe(e.texte) + '</span></td></tr>';
  }).join('');

  const aujourdhui = caDuJour(ventes);
  const hier = caDeLaVeille(ventes);
  const varJour = hier ? ((aujourdhui - hier) / hier) * 100 : (aujourdhui ? 100 : 0);

  return hautDePage('Vue d’ensemble',
    'Tout ce qui s’est passé sur la boutique — ' + dateLongue(new Date()),
    '<button class="btn" data-faire="rafraichir">' + ico('echange', 16) + ' Rafraîchir</button>' +
    '<a class="btn or" href="#/prix">' + ico('etiquettes', 16) + ' Prix & promotions</a>',
    '<span>Tableau de bord</span>' + ico('fleche', 12) + '<b>Vue d’ensemble</b>') +

    '<div class="ta-grille ta-haut" style="margin-bottom:20px">' +
      '<div class="ta-duo">' +
        tuileKpi({
          icone: 'personnes', libelle: 'Clients', valeur: nombre(clients),
          variation: variationPilule(varClients), note: nombre(recents) + (recents > 1 ? ' nouveaux clients' : ' nouveau client') + ' cette semaine',
        }) +
        tuileKpi({
          icone: 'panier', libelle: 'Commandes', valeur: nombre(ventes.length + paniers.length),
          variation: variationPilule(varCmd), note: nombre(cmdRecentes) + (cmdRecentes > 1 ? ' commandes' : ' commande') + ' cette semaine',
        }) +
        '<div class="ta-pleine">' + carteTa('Ventes sur 12 mois', 'Paniers et ventes, mois par mois',
          serieM.some((m) => m.v > 0) ? barresPilule(serieM, { hauteur: 200 })
            : vide('Rien à dessiner pour l’instant', 'Les barres apparaissent dès le premier panier ou la première vente.'),
          '<button class="ta-points" aria-label="Plus d’options">⋯</button>') + '</div>' +
      '</div>' +
      '<section class="ta ta-jauge-carte">' +
        '<div class="ta-jauge-haut"><div class="ta-tete" style="margin-bottom:6px"><div><h3>Objectif du mois</h3>' +
        '<div class="ta-sous">L’objectif que vous vous êtes fixé</div></div>' +
        '<button class="ta-points" aria-label="Plus d’options">⋯</button></div>' +
        '<div class="ta-jauge">' + jaugeDemi(part) +
        '<div class="ta-centre"><div class="ta-pourcent">' + pct(part * 100) + '</div>' +
        variationPilule(varJour) + '</div></div>' +
        '<p class="ta-message">' + (ca >= objectif
          ? 'Objectif atteint : ' + nombre(ca) + ' FCFA encaissés. Continuez comme ça !'
          : 'Il vous reste ' + nombre(Math.max(0, objectif - ca)) + ' FCFA pour l’atteindre. ' +
            (aujourdhui ? 'Aujourd’hui : ' + nombre(aujourdhui) + ' FCFA.' : 'Aucune vente aujourd’hui pour l’instant.')) + '</p>' +
        '</div>' +
        '<div class="ta-jauge-bas">' +
          '<div><small>Objectif</small><b>' + nombreCourt(objectif) + '</b></div>' +
          '<div><small>Encaissé</small><b class="monte">' + nombreCourt(ca) + '</b></div>' +
          '<div><small>Aujourd’hui</small><b class="' + (varJour >= 0 ? 'monte' : 'descend') + '">' + nombreCourt(aujourdhui) + '</b></div>' +
        '</div>' +
      '</section>' +
    '</div>' +

    carteTa('Statistiques',
      nombre((stats.serie && stats.serie.length ? stats.serie[stats.serie.length - 1].vues : 0)) + ' visite(s) aujourd’hui · ' +
      nombre((stats.serie || []).reduce((n, j) => n + j.vues, 0)) + ' sur ' + periode + ' jours', aire,
      '<div class="ta-segments">' +
        [7, 14, 30].map((n) => '<button type="button" data-faire="periode-stats" data-jours="' + n + '"' +
          (n === periode ? ' class="actif"' : '') + '>' + n + ' j</button>').join('') +
      '</div><button class="ta-bouton-doux" data-faire="rafraichir">' + ico('echange', 15) + ' Actualiser</button>') +

    '<div class="ta-grille ta-bas" style="margin-top:20px">' +
      carteTa('Clients par pays', paysSource === 'clients' ? 'D’après le pays donné au formulaire' : 'D’après le pays des visites',
        carteMonde(paysListe) + (paysListe.length
          ? '<div class="ta-demographie">' + paysListe.map((p) =>
              '<div class="ta-pays"><span class="ta-drapeau">' + p.drapeau + '</span>' +
              '<span class="ta-nom"><b>' + echappe(p.nom) + '</b><small>' + nombre(p.v) + (paysSource === 'clients' ? ' client(s)' : ' visite(s)') + '</small></span>' +
              '<span class="ta-part">' + pct(p.part) + '</span></div>').join('') + '</div>'
          : vide('Aucun pays pour l’instant', 'Le pays apparaît dès le premier formulaire validé ou la première visite.')),
        '<button class="ta-points" aria-label="Plus d’options">⋯</button>') +
      carteTa('Commandes récentes', 'Vos ventes les plus récentes',
        recentes.length
          ? '<div style="overflow-x:auto"><table class="ta-table"><thead><tr><th>Guide</th><th>Date</th><th>Montant</th><th>État</th></tr></thead><tbody>' + lignesCmd + '</tbody></table></div>'
          : vide('Aucune commande', 'Les ventes apparaîtront ici, payées ou non.'),
        '<a class="ta-bouton-doux" href="#/ventes">Tout voir</a>') +
    '</div>';
}

function tableCommandes(ventes) {
  if (!ventes.length) return vide('Aucune commande', 'Les ventes apparaîtront ici, payées ou non.');
  return '<div class="tableau"><table><thead><tr><th>Client</th><th>Guide</th><th>Date</th><th class="num">Montant</th><th>État</th></tr></thead><tbody>' +
    ventes.map((v) => '<tr><td data-col="Client"><div class="ligne"><span class="avatar petit">' + echappe(initiales(v.nom, v.nom)) + '</span>' +
      '<div><div class="fort">' + echappe(v.nom || v.email || '—') + '</div><div class="mini">' + echappe(v.email || '') + '</div></div></div></td>' +
      '<td data-col="Guide"><span class="pastille">' + echappe(v.produit || '—') + '</span></td>' +
      '<td class="mini" data-col="Date">' + dateCourt(v.date) + '</td>' +
      '<td class="num fort" data-col="Montant">' + (v.montant ? nombre(v.montant) + ' ' + echappe(v.devise || '') : '—') + '</td>' +
      '<td data-col="État">' + pastilleEtat(v) + '</td></tr>').join('') + '</tbody></table></div>';
}

/* ---------- VENTES ---------- */
function vueVentes() {
  const ventes = toutesLesVentes();
  const payees = ventesPayees();
  const chariow = (ETAT.ventes && ETAT.ventes.chariow) || { ok: false };
  const ca = encaisse();
  const parGuide = parProduit(ventes, 'produit');
  const exemplaires = Object.keys(parGuide).reduce((n, k) => n + parGuide[k], 0);
  return hautDePage('Ventes', 'Chaque ouverture de passerelle et chaque paiement confirmé.',
    '<a class="btn" href="#/api/admin/export?type=ventes" data-export="ventes">' + ico('telecharger', 16) + ' Exporter (CSV)</a>' +
    '<button class="btn" data-faire="rafraichir" title="Rafraîchir les données" aria-label="Rafraîchir les données">' + ico('echange', 16) + '</button>',
    '<span>Tableau de bord</span>' + ico('fleche', 12) + '<b>Ventes</b>') +
    '<div class="grille g4" style="margin-bottom:18px">' +
    metrique({ icone: 'billet', libelle: 'Paiements confirmés', valeur: nombre(payees.length), note: ventes.length + ' commande(s) au total' }) +
    metrique({ icone: 'cible', libelle: 'Encaissé', valeur: montantCourt(ca), note: payees.length ? 'panier moyen ' + nombre(Math.round(ca / payees.length)) + ' FCFA' : '—' }) +
    metrique({ icone: 'livre', libelle: 'Guides vendus', valeur: nombre(exemplaires), note: Object.keys(parGuide).length + ' guide(s) différent(s) · ' + (Object.keys(parGuide).map((k) => k + ' : ' + parGuide[k]).join(' · ') || '—') }) +
    metrique({ icone: 'cle', libelle: 'Chariow', valeur: chariow.ok ? '<small style="font-size:14px">connecté</small>' : '<small style="font-size:14px">non lu</small>', note: chariow.ok ? ((chariow.ventes || []).length + ' vente(s) côté Chariow') : (chariow.raison === 'droits' ? 'la clé n’a pas le droit « sales »' : 'clé absente ou refusée') }) +
    '</div>' +
    carteSimple('Nos commandes', 'Ouvertures de passerelle et paiements', tableCommandes(ventes), { serre: true }) +
    (chariow.ok && (chariow.ventes || []).length ? '<div style="height:18px"></div>' + carteSimple('Côté Chariow', 'Lues directement dans votre boutique',
      '<div class="tableau"><table><thead><tr><th>Client</th><th>Guide</th><th>Date</th><th class="num">Montant</th><th>État</th></tr></thead><tbody>' +
      regroupeVentes(chariow.ventes).map((v) => '<tr><td data-col="Client"><div class="fort">' + echappe(v.nom || v.email || '—') + '</div>' +
        (v.telephone ? '<div class="mini">' + echappe(telephoneDit(v.telephone)) + '</div>' : (v.email ? '<div class="mini">' + echappe(v.email) + '</div>' : '')) + '</td>' +
        '<td data-col="Guide"><span class="coupe" title="' + echappe(v.produit || '') + '">' + echappe(v.produit || '—') + '</span></td>' +
        '<td class="mini" data-col="Date">' + dateCourt(v.date) + foisDit(v.fois) + '</td>' +
        '<td class="num" data-col="Montant">' + montantDit(v.montant, v.devise, v.paye ? 'gratuit' : 'panier vide') + '</td>' +
        '<td data-col="État">' + pastilleStatut(v.statut, v.paye) + '</td></tr>').join('') +
      '</tbody></table></div>', { serre: true }) : '');
}

/* ---------- TRAFIC ---------- */
function vueTrafic() {
  const st = ETAT.stats[14] || { serie: [], pages: {}, sources: {}, appareils: {} };
  const st30 = ETAT.stats[30] || st;
  const serie = st.serie.map((j) => ({ jour: j.jour.slice(8) + '/' + j.jour.slice(5, 7), v: j.vues }));
  const total = st.serie.reduce((a, j) => a + j.vues, 0);
  const sessions = st.serie.reduce((a, j) => a + j.sessions, 0);
  const parPage = Object.keys(st.pages).map((k) => ({ nom: k, v: st.pages[k] })).sort((a, b) => b.v - a.v).slice(0, 8);
  const parSource = Object.keys(st.sources).map((k) => ({ nom: k, v: st.sources[k] })).sort((a, b) => b.v - a.v);
  const parAppareil = Object.keys(st.appareils).map((k) => ({ nom: k, v: st.appareils[k] }));
  return hautDePage('Trafic', 'Le compteur maison : pages, provenance, appareils. GA4 reste la référence officielle.',
    '<select class="btn" id="periode-trafic" style="padding-right:12px">' +
    [7, 14, 30, 90].map((n) => '<option value="' + n + '"' + (n === 14 ? ' selected' : '') + '>' + n + ' jours</option>').join('') + '</select>' +
    '<button class="btn" data-faire="rafraichir" title="Rafraîchir les données" aria-label="Rafraîchir les données">' + ico('echange', 16) + '</button>',
    '<span>Tableau de bord</span>' + ico('fleche', 12) + '<b>Trafic</b>') +
    '<div class="grille g4" style="margin-bottom:18px">' +
    metrique({ icone: 'oeil', libelle: 'Pages vues', valeur: nombre(total), note: 'sur ' + (ETAT.periodeTrafic || 14) + ' jours', spark: st.serie.map((j) => j.vues) }) +
    metrique({ icone: 'personnes', libelle: 'Visites distinctes', valeur: nombre(sessions) || '—', note: sessions ? pct((sessions / Math.max(1, total)) * 100) + ' des pages vues' : 'identifiant de session anonyme' }) +
    metrique({ icone: 'lien', libelle: 'Sources', valeur: nombre(Object.keys(st.sources).length), note: parSource.slice(0, 2).map((s) => s.nom).join(' · ') || '—' }) +
    metrique({ icone: 'groupe', libelle: 'Appareils', valeur: nombre(Object.keys(st.appareils).length), note: parAppareil.map((a) => a.nom + ' ' + a.v).join(' · ') || '—' }) +
    '</div>' +
    carteSimple('Pages vues', 'Jour par jour', graphiqueLigne(serie, { hauteur: 240 })) +
    '<div style="height:18px"></div>' +
    '<div class="grille g3">' +
    carteSimple('Pages les plus vues', '', barresListe(parPage, 'Aucune visite comptée')) +
    carteSimple('Provenance', '', barresListe(parSource, 'Aucune provenance')) +
    carteSimple('Appareils', '', barresListe(parAppareil, 'Aucun appareil')) +
    '</div>';
}
function barresListe(paires, messageVide) {
  if (!paires.length) return vide(messageVide || 'Rien à afficher');
  const max = Math.max.apply(null, paires.map((p) => p.v));
  return '<div style="display:grid;gap:11px">' + paires.slice(0, 8).map((p) =>
    '<div><div class="ligne" style="justify-content:space-between;margin-bottom:4px">' +
    '<span style="font-size:12.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + echappe(p.nom) + '</span>' +
    '<b style="font-size:12px">' + nombre(p.v) + '</b></div>' +
    '<div class="jauge"><i style="width:' + Math.max(3, Math.round((p.v / max) * 100)) + '%"></i></div></div>').join('') + '</div>';
}

/* ---------- MARKETING ---------- */
function vueMarketing() {
  const st = ETAT.stats[14] || { sources: {}, series: [] };
  const parSource = Object.keys(st.sources).map((k) => ({ nom: k, v: st.sources[k] })).sort((a, b) => b.v - a.v);
  const total = parSource.reduce((a, p) => a + p.v, 0) || 1;
  const paniers = tousLesPaniers().length;
  const vues = st.serie.reduce((a, j) => a + j.vues, 0);
  const payees = ventesPayees().length;
  const entonnoir = [
    { nom: 'Visites', v: vues, c: 'var(--brand)' },
    { nom: 'Paniers', v: paniers, c: 'var(--bleu)' },
    { nom: 'Ventes', v: payees, c: 'var(--vert)' }
  ];
  const maxE = Math.max(1, vues);
  return hautDePage('Marketing', 'Qui vient, d’où, et où les gens s’arrêtent.',
    '<a class="btn" href="#/trafic">Trafic détaillé</a>', '<span>Tableau de bord</span>' + ico('fleche', 12) + '<b>Marketing</b>') +
    '<div class="grille g23" style="margin-bottom:18px">' +
    carteSimple('Entonnoir', 'De la visite au paiement', '<div style="display:grid;gap:14px">' + entonnoir.map((e) =>
      '<div><div class="ligne" style="justify-content:space-between;margin-bottom:5px"><b style="font-size:13px">' + e.nom + '</b>' +
      '<span class="mini">' + nombre(e.v) + (e.nom !== 'Visites' ? ' · ' + pct((e.v / maxE) * 100) + ' des visites' : '') + '</span></div>' +
      '<div class="jauge" style="height:12px"><i style="width:' + Math.max(2, (e.v / maxE) * 100) + '%;background:' + e.c + '"></i></div></div>').join('') + '</div>') +
    carteSimple('Parts de trafic', 'Sur 14 jours', '<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center">' +
      graphiqueDonut(parSource.length ? parSource.slice(0, 6).map((p, i) => ({ nom: p.nom, v: p.v, c: ['#a97f36', '#12805c', '#175cd3', '#b42318', '#7d7b72', '#c9a157'][i] })) : [{ nom: '—', v: 1, c: 'var(--line)' }], 160) +
      '<div style="flex:1;min-width:120px">' + parSource.slice(0, 6).map((p) => '<div class="ligne" style="justify-content:space-between;padding:4px 0"><span class="mini">' + echappe(p.nom) + '</span><b style="font-size:12px">' + pct((p.v / total) * 100) + '</b></div>').join('') + '</div></div>') +
    '</div>' +
    carteSimple('Rendement par source', 'Visites, paniers et ventes comparés',
      '<div class="tableau"><table><thead><tr><th>Source</th><th class="num">Visites</th><th class="num">Part</th><th>Poids</th></tr></thead><tbody>' +
      (parSource.length ? parSource.map((p) => '<tr><td class="fort" data-col="Source">' + echappe(p.nom) + '</td><td class="num" data-col="Visites">' + nombre(p.v) + '</td>' +
        '<td class="num" data-col="Part">' + pct((p.v / total) * 100) + '</td><td data-col="Poids" style="min-width:140px"><div class="jauge"><i style="width:' + Math.max(2, (p.v / total) * 100) + '%"></i></div></td></tr>').join('')
        : '<tr><td colspan="4">' + vide('Aucune source enregistrée') + '</td></tr>') + '</tbody></table></div>', { serre: true });
}

/* ---------- CLIENTS ---------- */
function vueClients() {
  const paniers = tousLesPaniers();
  const acheteurs = new Set(ventesPayees().map((v) => (v.email || '').toLowerCase()));
  const parPays = parProduit(paniers, 'pays');
  const liste = paniers.map((p) => Object.assign({}, p, { achete: acheteurs.has((p.email || '').toLowerCase()) }));
  return hautDePage('Clients', 'Les personnes qui ont laissé leurs coordonnées — avec ou sans achat.',
    '<button class="btn" data-faire="exporter-paniers">' + ico('telecharger', 16) + ' Exporter (CSV)</button>',
    '<span>Tableau de bord</span>' + ico('fleche', 12) + '<b>Clients</b>') +
    '<div class="grille g4" style="margin-bottom:18px">' +
    metrique({ icone: 'personnes', libelle: 'Contacts', valeur: nombre(paniers.length), note: 'paniers enregistrés' }) +
    metrique({ icone: 'check', libelle: 'Ont acheté', valeur: nombre(acheteurs.size), note: pct(paniers.length ? (acheteurs.size / paniers.length) * 100 : 0) + ' des contacts' }) +
    metrique({ icone: 'question', libelle: 'À relancer', valeur: nombre(Math.max(0, paniers.length - acheteurs.size)), note: 'contact sans paiement' }) +
    metrique({ icone: 'groupe', libelle: 'Pays', valeur: nombre(Object.keys(parPays).length), note: Object.keys(parPays).slice(0, 3).join(' · ') || '—' }) +
    '</div>' +
    carteSimple('Tous les contacts', 'Recherche, tri et pagination comme dans un vrai tableau',
      preparerTableau('clients', [
        { titre: 'Personne', cle: 'prenom', texte: (v) => (v.prenom || '') + ' ' + (v.nom || '') + ' ' + (v.email || ''), rendu: (v) => '<div class="ligne"><span class="avatar petit">' + echappe(initiales(v.prenom, v.nom)) + '</span><div><div class="fort">' + echappe((v.prenom || '') + ' ' + (v.nom || '')) + '</div><div class="mini">' + echappe(v.email || '') + '</div></div></div>' },
        { titre: 'Téléphone', cle: 'telephone', rendu: (v) => '<span class="mini">' + (v.telephone ? '+' + echappe(v.telephone) : '—') + '</span>' },
        { titre: 'Pays', cle: 'pays' },
        { titre: 'Guide', cle: 'produit', rendu: (v) => '<span class="pastille">' + echappe(v.produit || '—') + '</span>' },
        { titre: 'Achat', cle: 'achete', texte: (v) => v.achete, rendu: (v) => v.achete === 'oui' ? '<span class="pastille vert">a acheté</span>' : '<span class="pastille">contact</span>' },
        { titre: 'Date', cle: 'date', rendu: (v) => '<span class="mini">' + dateCourt(v.date) + '</span>' }
      ], liste, { parPage: 8, tri: 'date', filtres: [{ nom: 'Tous', valeur: 'tous' }, { nom: 'Ont acheté', valeur: 'oui' }, { nom: 'Contacts', valeur: 'non' }], champFiltre: 'achete', placeholder: 'Chercher un contact…' }));
}
