'use strict';
/* Une page s'ouvre toujours en haut.
   Ce fichier est chargé dans la tête, sans « defer » : c'est le seul moyen
   pour que le navigateur l'entende avant de restaurer l'ancienne position.
   Le même réglage est repris dans app.js, par sécurité. */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
