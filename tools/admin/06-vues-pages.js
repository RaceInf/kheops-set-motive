/* ==========================================================================
   v94 · les pages : profil, paramètres, journal, intégrations, aide…
   puis les composants (la bibliothèque d'éléments) et l'authentification.
   ========================================================================== */

/* ---------- PROFIL ---------- */
function vueProfil() {
  const s = ETAT.session || {};
  const paniers = tousLesPaniers().length;
  return hautDePage('Mon profil', 'Le propriétaire de la boutique — et l’état de sa session.',
    '', '<span>Pages</span>' + ico('fleche', 12) + '<b>Profil</b>') +
    '<div class="grille g32">' +
    carteSimple('', '',
      '<div style="text-align:center;padding:6px 0 14px"><div class="avatar grand" style="margin:0 auto 12px">R</div>' +
      '<h3 style="font-size:17px">Propriétaire</h3><div class="mini">Kheops Set · raceinferieure@gmail.com</div>' +
      '<div style="margin-top:12px"><span class="pastille ' + (s.stockage === 'redis' ? 'vert' : 'rouge') + '">' + (s.stockage === 'redis' ? 'Stockage connecté' : 'Stockage non branché') + '</span></div></div>' +
      '<div class="separateur"></div>' +
      '<div style="display:grid;gap:10px">' +
      '<div class="ligne" style="justify-content:space-between"><span class="mini">Session</span><b style="font-size:12.5px">' + (s.expire ? 'jusqu’à ' + dateHeure(s.expire) : '8 heures') + '</b></div>' +
      '<div class="ligne" style="justify-content:space-between"><span class="mini">Contacts</span><b style="font-size:12.5px">' + nombre(paniers) + '</b></div>' +
      '<div class="ligne" style="justify-content:space-between"><span class="mini">Ventes payées</span><b style="font-size:12.5px">' + nombre(ventesPayees().length) + '</b></div>' +
      '</div><div class="separateur"></div>' +
      '<button class="btn rouge" style="width:100%" data-faire="sortir">' + ico('sortie', 16) + ' Se déconnecter</button>') +
    carteSimple('Mes informations', 'Ce que le site affiche',
      '<div class="grille g2" style="margin-bottom:16px">' +
      '<div class="champ"><label>Nom de la boutique</label><input type="text" value="Kheops Set" readonly></div>' +
      '<div class="champ"><label>Email de contact</label><input type="email" value="kheopset@gmail.com" readonly></div>' +
      '<div class="champ"><label>WhatsApp</label><input type="tel" value="+237 654 172 703" readonly></div>' +
      '<div class="champ"><label>Adresse du site</label><input type="text" value="kheops-set-raceinferieure-3364s-projects.vercel.app" readonly></div>' +
      '</div>' +
      '<div class="alerte info">' + ico('info', 18) + '<div><b>Champs en lecture seule</b>Ces informations vivent dans le site (index.html). Elles se modifient dans le code, pas ici — un écran qui prétendrait le contraire mentirait.</div></div>' +
      '<div class="separateur"></div><h3 style="font-size:14px;margin-bottom:10px">Sécurité de la porte</h3>' +
      '<div class="grille g2"><div class="alerte succes">' + ico('check', 18) + '<div><b>Mot de passe unique</b>Comparé en temps constant, 5 essais par quart d’heure et par IP.</div></div>' +
      '<div class="alerte succes">' + ico('check', 18) + '<div><b>Cookie signé</b>HMAC-SHA256, HttpOnly, SameSite=Lax, 8 heures.</div></div></div>');
}

/* ---------- PARAMÈTRES ---------- */
function vueReglages() {
  const objectif = Number((ETAT.config && ETAT.config.objectif) || 200000);
  const r = ETAT.reglages || {};
  const emailPret = (ETAT.reglagesEmail || 'absent') === 'configuré';
  return hautDePage('Réglages', 'Réponses aux messages, objectif, apparence et données.',
    '', '<span>Outils</span>' + ico('fleche', 12) + '<b>Réglages</b>') +
    '<div class="grille g2" style="margin-bottom:18px">' +
    carteSimple('Vos réponses', 'Ce que le visiteur voit quand vous lui répondez',
      '<div class="grille g2" style="gap:14px">' +
      '<div class="champ"><label for="r-nom">Votre nom (signature)</label><input id="r-nom" value="' + echappe(r.nom || 'Kheops Set') + '"></div>' +
      '<div class="champ"><label for="r-email">Adresse de réponse</label><input id="r-email" type="email" placeholder="kheopset@gmail.com" value="' + echappe(r.emailReponse || '') + '"></div>' +
      '</div>' +
      '<div class="champ" style="margin-top:12px"><label for="r-signature">Signature ajoutée aux réponses</label>' +
      '<textarea id="r-signature" rows="2" placeholder="Kheops Set · kheopset@gmail.com · +237 654 172 703">' + echappe(r.signature || '') + '</textarea></div>' +
      '<label class="bascule" style="margin-top:12px"><input type="checkbox" id="r-accuse"' + (r.accuserReception ? ' checked' : '') + '><span class="rail"></span>Envoyer un accusé de réception au visiteur</label>' +
      '<div class="ligne" style="justify-content:space-between;gap:10px;margin-top:14px;flex-wrap:wrap">' +
      '<span class="mini">' + (emailPret ? 'E-mail branché : les réponses partent d’ici.' : 'Aucun service d’e-mail : les réponses ouvrent votre messagerie.') + '</span>' +
      '<button class="btn or" data-faire="enregistrer-reglages">Enregistrer</button></div>') +
    carteSimple('Alerte e-mail', 'Recevoir chaque message sur votre adresse',
      (emailPret
        ? '<div class="alerte ok">' + ico('check', 18) + '<div><b>Branchée</b>Chaque message envoyé depuis la page Contact part à l’instant sur ' +
          echappe(ETAT.reglagesDestinataire || 'votre adresse') + ', avec le contenu complet. Vous pouvez y répondre directement depuis votre boîte mail, ou depuis Messages.</div></div>' +
          '<div class="liens-liste mini" style="margin-top:12px">' +
          '<span>· Destinataire : <b>' + echappe(ETAT.reglagesDestinataire || '—') + '</b></span>' +
          '<span>· Service : <b>' + (ETAT.reglagesFournisseur === 'brevo' ? 'Brevo' : 'Resend') + '</b></span>' +
          '<span>· Expéditeur affiché : ' + echappe(ETAT.reglagesExpediteur || '—') + '</span>' +
          '<span>· « Répondre à » : l’adresse du visiteur — un clic sur Répondre dans votre messagerie lui écrit directement.</span></div>' +
          (ETAT.reglagesPeutEcrire
            ? '<div class="alerte ok" style="margin-top:12px">' + ico('check', 18) + '<div><b>Les visiteurs reçoivent vos réponses</b>' +
              'Écrite ici, une réponse part directement à l’adresse du visiteur, signature comprise — sans ouvrir votre messagerie.</div></div>'
            : '<div class="alerte avertir" style="margin-top:12px">' + ico('alerte', 18) + '<div><b>Le visiteur ne reçoit pas encore vos réponses</b>' +
              'Resend, sans domaine vérifié, n’écrit qu’à votre propre adresse : les alertes arrivent, les réponses non. ' +
              'Le plus court, sans domaine : ouvrez un compte <b>Brevo</b> (gratuit, 300 e-mails par jour), vérifiez-y ' + echappe(ETAT.reglagesDestinataire || 'kheopset@gmail.com') +
              ' dans <i>Senders &amp; Domains</i>, créez une clé API, puis posez <code>BREVO_API_KEY</code> dans Vercel et redéployez. ' +
              'Dès cet instant, « Envoyer la réponse » écrit au visiteur. En attendant, le bouton prépare le message dans votre messagerie.</div></div>')
        : '<div class="alerte info">' + ico('info', 18) + '<div><b>Pas encore branchée</b>Les messages arrivent bien dans <b>Messages</b>, mais aucun e-mail ne vous prévient. ' +
          'Créez une clé chez <b>resend.com</b> (gratuit, 100 e-mails par jour), puis ajoutez-la dans Vercel sous le nom <code>RESEND_API_KEY</code> — et <code>CONTACT_EMAIL</code> pour l’adresse qui reçoit. Redéployez : c’est tout.</div></div>') +
      '<div class="separateur"></div>' +
      '<div class="ligne" style="gap:10px;flex-wrap:wrap;align-items:center">' +
      '<button class="btn" data-faire="tester-mail">' + ico('envoyer', 16) + ' Envoyer un e-mail de test</button>' +
      '<span class="mini" id="resultat-mail">Un test tout de suite, sans attendre qu’un visiteur écrive.</span></div>' +
      '<div class="separateur"></div><div class="liens-liste mini">' +
      '<span>· Plusieurs adresses ? Séparez-les par une virgule dans <code>CONTACT_EMAIL</code>.</span>' +
      '<span>· Les messages restent lisibles ici, même sans e-mail.</span>' +
      '<span>· Une réponse écrite ici est conservée dans la conversation.</span>' +
      '<span>· Aucune adresse n’est utilisée pour autre chose que vous répondre.</span></div>') +
    '</div>' +
    carteSimple('Objectif du mois', 'Il pilote la jauge de la vue d’ensemble',
      '<div class="champ" style="margin-bottom:14px"><label for="p-objectif">Montant à encaisser (FCFA)</label>' +
      '<input id="p-objectif" type="number" min="0" step="5000" value="' + objectif + '"></div>' +
      '<button class="btn or" data-faire="enregistrer-objectif">Enregistrer</button>') +
    carteSimple('Apparence', 'Le choix est gardé dans ce navigateur',
      '<div style="display:grid;gap:14px">' +
      '<label class="bascule"><input type="checkbox" data-theme-bascule' + (ETAT.theme === 'dark' ? ' checked' : '') + '><span class="rail"></span>Mode sombre</label>' +
      '<label class="bascule"><input type="checkbox" data-anim-bascule' + (ETAT.anim === false ? '' : ' checked') + '><span class="rail"></span>Animations des graphiques et des cartes</label>' +
      '<div class="champ"><label for="p-ligne">Lignes par page dans les tableaux</label>' +
      '<select id="p-ligne" data-faire="lignes-par-page"><option>8</option><option>12</option><option>20</option></select></div>' +
      '<p class="mini">Le tableau de bord respecte aussi le réglage « réduire les animations » de votre système.</p></div>') +
    '</div><div style="height:18px"></div>' +
    carteSimple('Données', 'Ce qui est stocké, et ce qui ne l’est pas',
      '<div class="grille g2"><div><h3 style="font-size:14px;margin-bottom:8px">Stocké dans Redis</h3>' +
      '<div class="liens-liste mini"><span>· la configuration (prix, promos, objectif)</span><span>· les paniers (formulaire validé)</span>' +
      '<span>· les ventes (passerelle, paiement)</span><span>· les visites par jour, page, source, appareil</span><span>· les messages du formulaire de contact et vos réponses</span><span>· le journal des événements</span></div></div>' +
      '<div><h3 style="font-size:14px;margin-bottom:8px">Jamais stocké</h3>' +
      '<div class="liens-liste mini"><span>· aucune donnée de carte bancaire</span><span>· aucune adresse IP</span>' +
      '<span>· aucun cookie publicitaire</span><span>· aucun mot de passe client</span></div></div></div>' +
      '<div class="separateur"></div>' +
      '<div class="ligne" style="gap:10px;flex-wrap:wrap"><button class="btn" data-faire="exporter-paniers">' + ico('telecharger', 16) + ' Export des paniers</button>' +
      '<button class="btn" data-faire="exporter-ventes">' + ico('telecharger', 16) + ' Export des ventes</button>' +
      '<button class="btn rouge" data-faire="vider-stats">' + ico('poubelle', 16) + ' Rafraîchir les caches</button></div>');
}

/* ---------- JOURNAL ---------- */
function vueJournal() {
  const ev = ETAT.journal || [];
  const genre = { panier: 'bleu', vente: 'vert', catalogue: 'or', message: 'bleu', reglages: '' };
  return hautDePage('Journal', 'Tout ce qui vient de se passer, dans l’ordre.',
    '<button class="btn" data-faire="rafraichir-journal">' + ico('echange', 16) + ' Rafraîchir</button>',
    '<span>Pages</span>' + ico('fleche', 12) + '<b>Journal</b>') +
    carteSimple('', '', ev.length ? '<div style="padding:6px 0">' + ev.map((e) =>
      '<div class="ligne" style="padding:12px 0;border-bottom:1px solid var(--line-2);align-items:flex-start">' +
      '<span class="pastille ' + (genre[e.type] || '') + '">' + echappe(e.type) + '</span>' +
      '<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600">' + echappe(e.texte) + '</div>' +
      '<div class="mini">' + dateHeure(e.date) + '</div></div></div>').join('') + '</div>'
      : vide('Journal vide', 'Les paniers, ventes et publications de prix s’y inscrivent automatiquement.'));
}

/* ---------- INTÉGRATIONS ---------- */
function vueIntegrations() {
  const s = ETAT.session || {};
  const lignes = [
    { nom: 'Upstash Redis', role: 'Stocker les prix, paniers, ventes, visites', etat: s.stockage === 'redis', note: s.stockage === 'redis' ? 'Connecté — les données survivent aux redémarrages' : 'Non connecté — les données vivent en mémoire' },
    { nom: 'Chariow', role: 'Passerelle de paiement et livraison des PDF', etat: (ETAT.ventes && ETAT.ventes.chariow && ETAT.ventes.chariow.ok) || false, note: (ETAT.ventes && ETAT.ventes.chariow && ETAT.ventes.chariow.ok) ? 'Clé lue, ventes accessibles' : ((ETAT.ventes && ETAT.ventes.chariow && ETAT.ventes.chariow.raison === 'droits') ? 'Clé sans le droit « sales »' : 'Clé absente ou refusée — le paiement reste possible') },
    { nom: 'Google Analytics 4', role: 'Mesure d’audience officielle', etat: true, note: 'G-TNY1XY2XXW — actif sur toutes les pages' },
    { nom: 'Compteur maison', role: 'Visites sans cookie, dans ce tableau de bord', etat: true, note: 'Actif — /api/hit' },
    { nom: 'Webhook Chariow Pulse', role: 'Confirmer les ventes payées', etat: true, note: '/api/webhook/chariow — signature vérifiée' }
  ];
  return hautDePage('Clés & intégrations', 'Ce à quoi le site est branché, et ce que ça change.',
    '', '<span>Pages</span>' + ico('fleche', 12) + '<b>Intégrations</b>') +
    '<div class="grille g2">' + lignes.map((l) => carteSimple('', '',
      '<div class="ligne" style="align-items:flex-start"><span class="carre" style="width:44px;background:var(--card-2)">' + ico('cle', 20) + '</span>' +
      '<div style="flex:1"><div class="ligne" style="justify-content:space-between"><b>' + echappe(l.nom) + '</b>' +
      '<span class="pastille ' + (l.etat ? 'vert' : 'rouge') + '">' + (l.etat ? 'actif' : 'inactif') + '</span></div>' +
      '<div class="mini" style="margin-top:2px">' + echappe(l.role) + '</div>' +
      '<p class="mini" style="margin-top:8px">' + echappe(l.note) + '</p></div></div>')).join('') + '</div>';
}

/* ---------- FAQ ---------- */
function vueFaq() {
  const questions = [
    ['Comment changer un prix ?', 'Onglet Prix & promotions, modifiez le montant puis « Publier sur le site ». Le site suit en moins d’une minute.'],
    ['Comment lancer une promotion ?', 'Renseignez le prix promo et allumez la bascule Promo. Le prix normal s’affiche barré avec la remise calculée.'],
    ['Pourquoi une promo est-elle refusée ?', 'Parce qu’elle coûte autant ou plus que le prix normal : le site refuse d’afficher une fausse remise.'],
    ['Où sont mes clients ?', 'Onglet Clients : chaque formulaire validé y apparaît, avec l’indication « a acheté » ou « contact ».'],
    ['Les visites sont-elles fiables ?', 'Le compteur maison compte les chargements réels, sans cookie. GA4 reste la référence pour comparer.'],
    ['Que se passe-t-il si Redis tombe ?', 'Le site retombe sur les prix livrés et le tableau de bord affiche « stockage non branché ». Aucune page ne casse.'],
    ['Comment se déconnecter partout ?', 'Changez ADMIN_PASSWORD dans Vercel puis redéployez : tous les cookies signés deviennent invalides.'],
    ['Puis-je exporter mes données ?', 'Oui : boutons d’export CSV dans Clients, Ventes et Paramètres. Le fichier s’ouvre dans Excel, séparateur point-virgule.']
  ];
  return hautDePage('Questions fréquentes', 'Ce que le propriétaire demande le plus souvent.',
    '', '<span>Pages</span>' + ico('fleche', 12) + '<b>FAQ</b>') +
    '<div>' + questions.map((q) => '<details class="accordeon"><summary>' + echappe(q[0]) + '</summary><div class="corps">' + echappe(q[1]) + '</div></details>').join('') + '</div>';
}

/* ---------- PAGES DE MARQUE ---------- */
function pageMarque(code, titre, texte) {
  return '<div class="marque-page"><div class="gros">' + code + '</div><h2>' + titre + '</h2><p>' + texte + '</p>' +
    '<a class="btn or" href="#/">Retour à la vue d’ensemble</a></div>';
}
const vue404 = () => pageMarque('404', 'Cette page n’existe pas', 'Le lien est peut-être ancien, ou l’adresse mal recopiée. Le menu de gauche mène partout ailleurs.');
const vue500 = () => pageMarque('500', 'Le serveur a eu un souci', 'Quelque chose a cassé de notre côté. Rechargez dans un instant : la boutique, elle, continue de fonctionner.');
const vue503 = () => pageMarque('503', 'Service momentanément indisponible', 'Le paiement est en cours de configuration. Réessayez dans quelques minutes : le site n’a rien perdu.');
const vueBientot = () => pageMarque('', 'Bientôt', 'Cette section arrive. En attendant, tout ce qui compte (prix, clients, trafic) est déjà là.') ;
const vueMaintenance = () => pageMarque('', 'Maintenance', 'La boutique reste ouverte : ce tableau de bord redémarre dans un instant.');
const vueSucces = () => pageMarque('✓', 'C’est fait', 'L’action a réussi. Vous pouvez fermer cet écran.');
const vueVide = () => hautDePage('Page vide', 'Un point de départ, sans rien dessus.',
  '', '<span>Pages</span>' + ico('fleche', 12) + '<b>Page vide</b>') + carteSimple('', '', '<div style="height:320px;display:grid;place-items:center;color:var(--mute)">Rien ici — c’est voulu.</div>');

/* ---------- COMPOSANTS ---------- */

/* ---------- AUTHENTIFICATION ---------- */
function vueConnexion() {
  return '<div style="max-width:420px;margin:6vh auto"><div class="carte" style="padding:28px">' +
    '<div class="ligne" style="gap:10px;margin-bottom:18px"><span class="sigle" style="width:38px;height:38px;border-radius:11px;background:var(--ink);display:grid;place-items:center">' +
    '<span style="display:flex"><i style="display:block;width:3px;height:16px;background:var(--brand-2);margin:0 1.5px;border-radius:2px"></i><i style="display:block;width:3px;height:16px;background:var(--brand-2);margin:0 1.5px;border-radius:2px"></i><i style="display:block;width:3px;height:16px;background:var(--brand-2);margin:0 1.5px;border-radius:2px"></i></span></span>' +
    '<b style="font-size:16px">Se connecter</b></div>' +
    '<p class="mini" style="margin-bottom:16px">Entrez le mot de passe du propriétaire. Cinq essais par quart d’heure.</p>' +
    '<div class="champ" style="margin-bottom:14px"><label for="porte-mdp">Mot de passe</label><input id="porte-mdp" type="password" autocomplete="current-password"></div>' +
    '<p class="mini" id="porte-msg" style="color:var(--rouge);min-height:18px"></p>' +
    '<button class="btn or" style="width:100%" data-faire="entrer">Entrer</button>' +
    '<div class="mini" style="text-align:center;margin-top:14px"><a href="#/" style="color:var(--brand-texte);font-weight:700">← Revenir au site</a></div></div></div>';
}
