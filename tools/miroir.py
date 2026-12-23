#!/usr/bin/env python3
"""Copie le livrable dans le miroir GitHub `deploy-repo/`.

Le dépôt est la source que Vercel construit : il lui faut donc les fichiers
tels quels (images comprises), pas le `dist/` où elles sont encodées en base64.
On ne copie que ce qui a changé, fichier par fichier — `rsync` n'existe pas ici.

Usage : python3 tools/miroir.py
"""
import pathlib
import shutil

src = pathlib.Path('/home/user/kheops')
dst = pathlib.Path('/home/user/deploy-repo')

_TEXTES = ['admin.html', 'index.html', 'style.css', 'vercel.json',
           'chariow.config.js', 'README.md', 'TABLEAU-DE-BORD.md', 'AGENTS.md',
           'CHARIOW.md', 'COMPTE-RENDU-v94.md', 'COMPTE-RENDU-v95.md',
           'COMPTE-RENDU-v96.md', 'COMPTE-RENDU-v97.md', 'SKILLS.md',
           'build.py', 'build-deploy.py', 'verify.sh',
           'build-admin.py', 'check.js', 'check-top.js', 'check-frame.js',
           'check-pay.js', 'check-analytics.js', 'check-form.js',
           'check-admin.js', 'check-dashboard.js', 'check-dist.js',
           'check-live.js', 'tools/fake-redis.js', 'tools/server.js',
           'tools/miroir.py', 'data/config.json',
           'api/admin.js', 'api/_store.js', 'api/_auth.js', 'api/config.js',
           'api/hit.js', 'api/pay.js', 'api/checkout.js', 'api/diag.js',
           'api/webhook/chariow.js', 'api/_mail.js', 'api/contact.js']

# les dossiers copiés en entier : une image ou un module oublié ne partirait pas
_DOSSIERS = ['assets', 'api', 'data']

copies, manquants = [], []
for rel in _TEXTES:
    s, d = src / rel, dst / rel
    if not s.exists():
        manquants.append(rel)
        continue
    d.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(s, d)
    copies.append(rel)

for dossier in _DOSSIERS:
    racine = src / dossier
    if not racine.is_dir():
        manquants.append(dossier + '/')
        continue
    for f in sorted(racine.rglob('*')):
        if not f.is_file():
            continue
        rel = f.relative_to(src)
        d = dst / rel
        d.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(f, d)
        copies.append(str(rel))

print(str(len(copies)) + ' fichiers copiés')
if manquants:
    print('absents de kheops/ (laissés tels quels) : ' + ', '.join(manquants))
