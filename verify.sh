#!/usr/bin/env bash
# Les portes de vérification du site Kheops Set v200 — page unique, trois
# fiches, un tunnel, une page légale. Le paiement est celui de la v102, intact.
# Usage : ./verify.sh   (depuis le dossier kheops-v200/)
# Sort en 1 dès qu'une porte échoue, en affichant laquelle.
set -u
cd "$(dirname "$0")" || exit 1
PORT_CTRL=3000
ok(){ printf '  \033[32m✓\033[0m %s\n' "$1"; }
ko(){ printf '  \033[31m✗\033[0m %s\n' "$1"; }

echo "1. Syntaxe"
node --check assets/js/app.js  || { ko "assets/js/app.js"; exit 1; }
node --check tools/server.js || { ko "tools/server.js"; exit 1; }
for f in check.js check-top.js check-frame.js check-pay.js check-form.js check-secu.js check-seo.js check-copie.js check-analytics.js check-admin.js check-mail.js check-dist.js check-dashboard.js build-prerendu.js chariow.config.js; do
  node --check "$f" || { ko "$f"; exit 1; }
done
for f in api/_chariow.js api/_store.js api/_auth.js api/_mail.js api/admin.js api/contact.js api/config.js api/hit.js api/pay.js api/checkout.js api/webhook/chariow.js; do
  node --check "$f" || { ko "$f"; exit 1; }
done
ok "site, serveur, contrôles et routes de paiement passent node --check"

echo "2. Doublons de définitions"
for fn in accueil ficheGuide commande legal introuvable initCheckout poserMeta; do
  n=$(grep -c "^function $fn(" assets/js/app.js)
  [ "$n" -le 1 ] || { ko "$fn() est défini $n fois"; exit 1; }
done
ok "aucune fonction de page définie deux fois"

echo "3. Version cohérente"
v=$(grep -o 'assets/js/app\.js?v=[0-9]*' index.html | head -1 | grep -o '[0-9]*$')
grep -q "v=$v" README.md || { ko "README ne mentionne pas ?v=$v"; exit 1; }
ok "index.html et README sont sur ?v=$v"

echo "4. Rendu, débordement, erreurs JS (serveur de contrôle sur :$PORT_CTRL)"
PORT=$PORT_CTRL node tools/server.js >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
for _ in $(seq 1 20); do
  node -e "require('http').get({host:'127.0.0.1',port:$PORT_CTRL,path:'/'},r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))" >/dev/null 2>&1 && break
  sleep 0.3
done
out=$(node check.js 2>&1)
if echo "$out" | grep -q "TOUT EST OK"; then
  ok "check.js : TOUT EST OK ($(echo "$out" | grep -c ' ok$') lignes de contrôle)"
else
  ko "check.js a échoué"
  echo "$out" | grep -v " ok$" | tail -20
  exit 1
fi

echo "5. Ouverture en haut de page"
out2=$(node check-top.js 2>&1)
if echo "$out2" | grep -q "TOUT EST OK"; then
  ok "check-top.js : chaque page s'ouvre en haut ($(echo "$out2" | grep -c ' ok$') contrôles)"
else
  ko "check-top.js a échoué — une page s'ouvre au milieu"
  echo "$out2" | grep -v " ok$" | tail -12
  exit 1
fi

echo "6. Cadre identique partout (en-tête et pied de page)"
out3=$(node check-frame.js 2>&1)
if echo "$out3" | grep -q "TOUT EST OK"; then
  ok "check-frame.js : même cadre sur les cinq pages ($(echo "$out3" | grep -c ' ok$') contrôles)"
else
  ko "check-frame.js a échoué — le cadre bouge d'une page à l'autre"
  echo "$out3" | grep -v " ok$" | tail -12
  exit 1
fi

echo "7. Paiement Chariow (passerelle, API, Pulse signé)"
out4=$(node check-pay.js 2>&1)
if echo "$out4" | grep -q "paiement Chariow vérifié"; then
  ok "check-pay.js : $(echo "$out4" | grep -c '✓') contrôles de paiement"
else
  ko "check-pay.js a échoué — le paiement ne mène pas à la passerelle"
  echo "$out4" | grep '✗' | tail -12
  exit 1
fi

echo "8. Google Analytics 4 (G-TNY1XY2XXW)"
out5=$(node check-analytics.js 2>&1)
if echo "$out5" | grep -q "Google Analytics vérifié"; then
  ok "check-analytics.js : $(echo "$out5" | grep -c '✓') contrôles de mesure d'audience"
else
  ko "check-analytics.js a échoué — la mesure est cassée ou absente"
  echo "$out5" | grep '✗' | tail -12
  exit 1
fi

echo "9. Tableau de bord assemblé (tools/admin → admin.html)"
python3 build-admin.py | tail -1
[ -s admin.html ] || { ko "admin.html manquant"; exit 1; }
grep -q 'id="vue"' admin.html || { ko "admin.html n'a pas de zone de rendu"; exit 1; }
node -e "const fs=require('fs');const s=fs.readFileSync('admin.html','utf8');const js=s.slice(s.indexOf('<script>')+8,s.lastIndexOf('</script>'));try{new Function(js);}catch(e){console.log('JS admin : '+e.message);process.exit(1);}" || { ko "le JavaScript assemblé ne se lit pas"; exit 1; }
ok "admin.html est construit à partir de ses morceaux"

echo "10. Formulaire d'achat (vérification du remplissage, 390 px)"
out9=$(node check-form.js 2>&1)
if echo "$out9" | grep -q "formulaire vérifié"; then
  ok "check-form.js : remplissage vérifié ($(echo "$out9" | grep -c '✓') contrôles)"
else
  ko "check-form.js a échoué — le formulaire laisserait passer une saisie fausse"
  echo "$out9" | grep '✗' | tail -12
  exit 1
fi

echo "11. Tableau de bord (API : prix, promotions, paniers, visites)"
out10=$(node check-admin.js 2>&1)
if echo "$out10" | grep -q "tableau de bord vérifié"; then
  ok "check-admin.js : $(echo "$out10" | grep -c '✓') contrôles du SaaS"
else
  ko "check-admin.js a échoué — le tableau de bord ne tient pas ses promesses"
  echo "$out10" | grep '✗' | tail -12
  exit 1
fi

echo "12. Tableau de bord complet (chaque page, chaque option)"
out11=$(node check-dashboard.js 2>&1)
if echo "$out11" | grep -q "tableau de bord complet vérifié"; then
  ok "check-dashboard.js : $(echo "$out11" | grep -c '✓') contrôles d'interface"
else
  ko "check-dashboard.js a échoué — une page ou une option ne fonctionne pas"
  echo "$out11" | grep '✗' | tail -12
  exit 1
fi

echo "13. Chaîne e-mail (alerte, réponse, accusé, refus)"
out12=$(node check-mail.js 2>&1)
if echo "$out12" | grep -q "chaîne e-mail vérifiée"; then
  ok "check-mail.js : $(echo "$out12" | grep -c '✓') contrôles d'e-mail"
else
  ko "check-mail.js a échoué — une alerte ou une réponse se perdrait"
  echo "$out12" | grep '✗' | tail -10
  exit 1
fi

echo "14. Pré-rendu des pages (contenu lisible sans JavaScript)"
out_pre=$(node build-prerendu.js 2>&1)
if echo "$out_pre" | grep -q "6 pages écrites"; then
  ok "build-prerendu.js : les six pages sont écrites en HTML complet"
else
  ko "build-prerendu.js a échoué — les robots des IA ne verraient rien"
  echo "$out_pre" | tail -8
  exit 1
fi

echo "15. Dossier de déploiement Vercel"
python3 build-deploy.py | head -1
out6=$(node check-dist.js 2>&1)
if echo "$out6" | grep -q "dossier de déploiement vérifié"; then
  ok "check-dist.js : ce qui sera servi est vérifié ($(echo "$out6" | grep -c '✓') contrôles)"
else
  ko "check-dist.js a échoué — le déploiement ne servirait pas le site"
  echo "$out6" | grep -E '✗|·' | tail -12
  exit 1
fi

echo "16. Le texte : simple, clair, cohérent"
out13=$(node check-copie.js 2>&1)
if echo "$out13" | grep -q "contrôles de copie"; then
  ok "check-copie.js : $(echo "$out13" | grep -c '✓') contrôles de copie"
else
  ko "check-copie.js a échoué — une phrase est trop longue ou un mot est interdit"
  echo "$out13" | grep -E '✗|à corriger' | tail -12
  exit 1
fi

echo "17. Référencement et partage (robots, sitemap, tête de page, données structurées)"
out14=$(node check-seo.js 2>&1); printf '%s\n' "$out14" > /tmp/out14.log
if echo "$out14" | grep -q "contrôles de référencement"; then
  ok "check-seo.js : $(echo "$out14" | grep -c '✓') contrôles de référencement et de partage"
else
  ko "check-seo.js a échoué — Google ou WhatsApp ne verrait pas le site correctement"
  echo "$out14" | grep -E '✗|!' | head -12
  exit 1
fi

echo "18. Sécurité (en-têtes, politique de contenu, porte, secrets)"
out15=$(node check-secu.js 2>&1)
if echo "$out15" | grep -q "contrôles de sécurité"; then
  ok "check-secu.js : $(echo "$out15" | grep -c '✓') contrôles de sécurité"
else
  ko "check-secu.js a échoué — une protection manque"
  echo "$out15" | grep -E '✗|!' | head -12
  exit 1
fi

echo
printf '\033[32mLivrable OK\033[0m — rendu, cadre, paiement, tunnel, tableau de bord, copie, référencement, sécurité.\n'
echo "Reste à faire à la main : captures (1440 + 390 px) et déploiement (check-live.js)."
