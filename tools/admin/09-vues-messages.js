/* ==========================================================================
   v95 · la boîte de réception : les messages du formulaire de contact.
   Chaque message arrive ici, qu'il y ait ou non un e-mail configuré.
   On peut le lire, le marquer lu, y répondre (l'e-mail part si Resend est
   branché, sinon la messagerie du propriétaire s'ouvre, texte déjà écrit),
   et le supprimer.
   ========================================================================== */

function jourLisible(date) {
  const d = new Date(date || Date.now());
  const auj = new Date();
  const memeJour = d.toDateString() === auj.toDateString();
  const heure = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  if (memeJour) return 'aujourd’hui ' + heure;
  const hier = new Date(Date.now() - 86400000);
  if (d.toDateString() === hier.toDateString()) return 'hier ' + heure;
  return dateCourt(date) + ' ' + heure;
}

function vueMessages() {
  const messages = ETAT.messages || [];
  const ouverts = ETAT.messageOuvert;
  const choisi = (ouverts && messages.find((m) => String(m.id) === String(ouverts))) || null;
  const enAttente = messages.filter((m) => !m.lu).length;
  const repondus = messages.filter((m) => m.statut === 'repondu').length;
  const aEnvoyer = messages.filter((m) => m.statut === 'a_envoyer').length;
  const emailPret = (ETAT.messagesEmail || 'absent') === 'configuré';
  const envoiDirect = emailPret && !!ETAT.messagesPeutEcrire;

  const liste = messages.length
    ? messages.map((m) => {
      const actif = choisi && String(choisi.id) === String(m.id);
      return '<button class="message-ligne' + (m.lu ? '' : ' non-lu') + (actif ? ' choisi' : '') + '" data-faire="ouvrir-message" data-id="' + echappe(m.id) + '">' +
        '<span class="avatar petit">' + echappe(initiales(String(m.nom || '').split(' ')[0], String(m.nom || '').split(' ')[1] || '')) + '</span>' +
        '<span class="message-texte"><span class="ligne" style="gap:8px"><b>' + echappe(m.nom || '—') + '</b>' +
        (m.lu ? '' : '<span class="point-non-lu" aria-label="non lu"></span>') +
        (m.statut === 'repondu' ? '<span class="pastille vert">répondu</span>' : '') +
        (m.statut === 'a_envoyer' ? '<span class="pastille orange">à envoyer</span>' : '') + '</span>' +
        '<span class="mini">' + echappe(m.sujet || 'sans sujet') + ' — ' + echappe(String(m.texte || '').slice(0, 70)) + '</span></span>' +
        '<span class="mini pousse" style="text-align:right">' + jourLisible(m.date) + '</span></button>';
    }).join('')
    : vide('Aucun message pour l’instant', 'Chaque message envoyé depuis la page Contact du site arrive ici.');

  const panneau = choisi
    ? '<div class="message-panneau">' +
      '<div class="ligne" style="justify-content:space-between;align-items:flex-start;gap:12px">' +
      '<div><h3 style="font-size:17px">' + echappe(choisi.sujet || 'Sans sujet') + '</h3>' +
      '<div class="mini">' + echappe(choisi.nom || '—') + ' · <a href="mailto:' + echappe(choisi.email || '') + '">' + echappe(choisi.email || '—') + '</a> · ' + jourLisible(choisi.date) + '</div></div>' +
      '<div class="ligne" style="gap:8px;flex-wrap:wrap">' +
      '<button class="btn petit" data-faire="marquer-message" data-id="' + echappe(choisi.id) + '" data-lu="' + (choisi.lu ? '0' : '1') + '">' + ico(choisi.lu ? 'oeil' : 'check', 14) + ' ' + (choisi.lu ? 'Marquer non lu' : 'Marquer lu') + '</button>' +
      '<button class="btn petit" data-faire="supprimer-message" data-id="' + echappe(choisi.id) + '">' + ico('poubelle', 14) + ' Supprimer</button>' +
      '</div></div>' +
      '<div class="separateur"></div>' +
      '<p class="message-corps">' + echappe(choisi.texte || '').replace(/\n/g, '<br>') + '</p>' +
      ((choisi.reponses || []).length
        ? '<div class="separateur"></div><div class="mini" style="margin-bottom:6px">Vos réponses</div>' +
          choisi.reponses.map((r) => '<div class="message-reponse"><div class="mini">' + jourLisible(r.date) + (r.envoye ? ' · envoyé par e-mail' : ' · non envoyé (copié dans votre messagerie)') + '</div>' +
            '<p class="message-corps" style="margin:4px 0 0">' + echappe(r.texte || '').replace(/\n/g, '<br>') + '</p></div>').join('')
        : '') +
      '<div class="separateur"></div>' +
      '<div class="champ"><label>Répondre à ' + echappe(choisi.nom || 'cette personne') + '</label>' +
      '<textarea id="reponse-texte" rows="4" placeholder="Bonjour ' + echappe(String(choisi.nom || '').split(' ')[0]) + ', merci de votre message…"></textarea>' +
      '<div class="mini" style="margin-top:6px">' + (envoiDirect
        ? 'La réponse part directement au visiteur par e-mail, et s’ajoute à la conversation.'
        : (emailPret
          ? 'Le service d’e-mail actuel n’écrit pas encore aux visiteurs : votre messagerie s’ouvrira avec ce texte, adressé à la bonne personne, et la réponse restera notée ici.'
          : 'Aucun service d’e-mail n’est branché : le bouton ouvrira votre messagerie avec le texte déjà écrit, et la réponse restera notée ici.')) + '</div></div>' +
      '<div class="ligne" style="justify-content:flex-end;gap:8px;margin-top:10px">' +
      '<button class="btn nuit" data-faire="repondre-message" data-id="' + echappe(choisi.id) + '">' + ico('envoyer', 15) + ' ' + (envoiDirect ? 'Envoyer la réponse' : 'Préparer la réponse') + '</button></div>' +
      '</div>'
    : carteSimple('Choisissez un message', 'La conversation s’ouvre ici.',
      '<div class="vide">' + ico('mail', 30) + '<b>Rien de sélectionné</b><span>Cliquez sur un message à gauche pour le lire et y répondre.</span></div>');

  return hautDePage('Messages', 'Le formulaire de contact du site, directement ici — lire, répondre, archiver.',
    '<button class="btn" data-faire="rafraichir">' + ico('echange', 16) + ' Rafraîchir</button>',
    '<span>Clients</span>' + ico('fleche', 12) + '<b>Messages</b>') +
    '<div class="grille g4" style="margin-bottom:18px">' +
    metrique({ icone: 'mail', libelle: 'Messages reçus', valeur: nombre(messages.length), note: messages.length ? 'depuis le formulaire' : 'aucun pour l’instant' }) +
    metrique({ icone: 'cloche', libelle: 'Non lus', valeur: nombre(enAttente), note: enAttente ? 'à traiter' : 'tout est lu' }) +
    metrique({ icone: 'envoyer', libelle: 'Répondus', valeur: nombre(repondus), note: aEnvoyer ? aEnvoyer + (aEnvoyer > 1 ? ' réponses à envoyer' : ' réponse à envoyer') : 'rien en attente' }) +
    metrique({ icone: 'cle', libelle: 'Alerte e-mail', valeur: '<small style="font-size:14px">' + (emailPret ? 'branchée' : 'non branchée') + '</small>', note: emailPret ? (envoiDirect ? 'vous et le visiteur' : 'les alertes arrivent — pas encore les réponses') : 'les messages restent ici — voir Réglages' }) +
    '</div>' +
    (emailPret && !envoiDirect
      ? '<div class="alerte avertir" style="margin-bottom:18px">' + ico('alerte', 18) + '<div><b>Le visiteur ne peut pas encore recevoir vos réponses par e-mail.</b>' +
        'Vos alertes arrivent bien (' + echappe(ETAT.messagesFournisseur === 'resend' ? 'Resend' : 'le service d’e-mail') + ' n’écrit, sans domaine vérifié, qu’à votre propre adresse). ' +
        'Pour que la réponse arrive au visiteur en un clic : ajoutez une clé <b>Brevo</b> (<code>BREVO_API_KEY</code>) — gratuit, 300 e-mails par jour, et il suffit de valider une adresse d’expéditeur, sans domaine. ' +
        'En attendant, le bouton prépare le message dans votre messagerie : rien n’est perdu.</div></div>'
      : '') +
    (emailPret ? '' : '<div class="alerte info" style="margin-bottom:18px">' + ico('info', 18) + '<div><b>Les messages arrivent ici, mais aucun e-mail ne vous prévient encore.</b>' +
      'Pour recevoir chaque message sur votre adresse — et répondre depuis ce tableau de bord — ajoutez la variable <code>RESEND_API_KEY</code> dans Vercel (Resend, gratuit jusqu’à 100 e-mails par jour), puis redéployez. ' +
      'En attendant, une réponse écrite ici ouvre votre messagerie avec le texte déjà prêt.</div></div>') +
    '<div class="grille g32">' +
    carteSimple('Boîte de réception', messages.length + (messages.length > 1 ? ' messages' : ' message'), '<div class="liste-messages">' + liste + '</div>') +
    panneau +
    '</div>';
}

/* ---------- ajouter un contact à la main ---------- */
function vueAjouterContact() {
  const produits = (ETAT.config && ETAT.config.produits) || {};
  return hautDePage('Ajouter un contact', 'Quelqu’un vous a écrit sur WhatsApp ou vous a donné ses coordonnées : gardez-le ici, il rejoint les clients et l’export.',
    '', '<span>Clients</span>' + ico('fleche', 12) + '<b>Ajouter un contact</b>') +
    '<div class="grille g32">' +
    carteSimple('Ses coordonnées', 'Mêmes champs que le formulaire du site',
      '<div class="grille g2" style="gap:14px">' +
      '<div class="champ"><label>Prénom</label><input id="c-prenom" placeholder="Awa"></div>' +
      '<div class="champ"><label>Nom</label><input id="c-nom" placeholder="Diallo"></div>' +
      '</div>' +
      '<div class="champ" style="margin-top:12px"><label>Email</label><input id="c-email" type="email" placeholder="awa.diallo@exemple.com"></div>' +
      '<div class="grille g2" style="gap:14px;margin-top:12px">' +
      '<div class="champ"><label>Téléphone</label><input id="c-tel" inputmode="tel" placeholder="690112233"></div>' +
      '<div class="champ"><label>Pays</label><input id="c-pays" placeholder="CM"></div>' +
      '</div>' +
      '<div class="champ" style="margin-top:12px"><label>Guide qui l’intéresse</label><select id="c-produit">' +
      Object.keys(produits).map((id) => '<option value="' + id + '">' + echappe(produits[id].titre) + '</option>').join('') +
      '</select></div>' +
      '<div class="champ" style="margin-top:12px"><label>Note interne</label><textarea id="c-note" rows="3" placeholder="Ce qu’il faut retenir : demandé un devis, rappeler lundi…"></textarea></div>' +
      '<div class="ligne" style="justify-content:flex-end;margin-top:12px"><button class="btn nuit" data-faire="ajouter-contact">' + ico('plus', 15) + ' Ajouter ce contact</button></div>') +
    carteSimple('À quoi ça sert', 'Trois usages concrets',
      '<div style="display:grid;gap:12px">' +
      '<div class="ligne" style="gap:10px;align-items:flex-start"><span class="pastille vert">1</span><div><b>Il apparaît dans Clients</b><div class="mini">Avec les visiteurs du site, au même endroit.</div></div></div>' +
      '<div class="ligne" style="gap:10px;align-items:flex-start"><span class="pastille vert">2</span><div><b>Il sort dans l’export CSV</b><div class="mini">Une seule liste à ouvrir dans Excel.</div></div></div>' +
      '<div class="ligne" style="gap:10px;align-items:flex-start"><span class="pastille vert">3</span><div><b>Il entre dans les compteurs</b><div class="mini">Contacts, guides demandés, pays : les chiffres restent justes.</div></div></div>' +
      '<div class="separateur"></div><p class="mini">Un contact ajouté ici ne déclenche aucun e-mail et ne crée aucune vente : c’est votre carnet, pas une commande.</p></div>') +
    '</div>';
}
