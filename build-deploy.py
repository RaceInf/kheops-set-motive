#!/usr/bin/env python3
"""Construit le dossier `dist/` prêt à téléverser sur Vercel.

Le connecteur Vercel n'accepte que du **texte** : aucun fichier binaire
(webp, png, jpg, ico) ne peut être téléversé. Les images sont donc embarquées
en base64 dans une fonction `api/img.js`, et `vercel.json` réécrit
`/assets/...` vers cette fonction. Les URL publiques ne changent pas :
`/assets/web/capital-hi.webp` reste `/assets/web/capital-hi.webp`, avec un
en-tête de cache immuable en plus.

Usage : python3 build-deploy.py   →   dist/
"""
import base64
import json
import pathlib
import shutil

root = pathlib.Path(__file__).resolve().parent
dist = root / 'dist'
if dist.exists():
    shutil.rmtree(dist)
dist.mkdir()

# --- fichiers texte servis tels quels -------------------------------------
for name in ('index.html', 'style.css', 'chariow.config.js', 'admin.html'):
    shutil.copy(root / name, dist / name)
# la configuration livrée : sans elle, le tableau de bord n'aurait aucun prix de départ
for name in ('robots.txt', 'sitemap.xml'):
    shutil.copy(root / name, dist / name)
(dist / 'data').mkdir()
shutil.copy(root / 'data' / 'config.json', dist / 'data' / 'config.json')
# les pages pré-rendues : ce que servent /, /livre/:id, /commande et /legal
(dist / 'prerendu').mkdir()
for f in (root / 'prerendu').glob('*.html'):
    shutil.copy(f, dist / 'prerendu' / f.name)
(dist / 'assets' / 'js').mkdir(parents=True)
for name in ('app.js', 'covers.js', 'ga.js', 'scroll-top.js'):
    shutil.copy(root / 'assets' / 'js' / name, dist / 'assets' / 'js' / name)
# GSAP et ScrollTrigger : auto-hébergés, servis comme le reste (jamais de CDN)
(dist / 'assets' / 'js' / 'vendor').mkdir(parents=True, exist_ok=True)
for f in sorted((root / 'assets' / 'js' / 'vendor').glob('*.js')):
    shutil.copy(f, dist / 'assets' / 'js' / 'vendor' / f.name)

# --- fonctions ------------------------------------------------------------
(dist / 'api' / 'webhook').mkdir(parents=True)
for src, dst in (('_chariow.js', 'api/_chariow.js'),
                 ('_store.js', 'api/_store.js'),
                 ('_auth.js', 'api/_auth.js'),
                 ('config.js', 'api/config.js'),
                 ('hit.js', 'api/hit.js'),
                 ('admin.js', 'api/admin.js'),
                 ('pay.js', 'api/pay.js'),
                 ('checkout.js', 'api/checkout.js'),
                 ('webhook/chariow.js', 'api/webhook/chariow.js')):
    shutil.copy(root / 'api' / src, dist / dst)

# --- images embarquées ----------------------------------------------------
referenced = """capital.webp code.webp protocole.webp og-kheops.jpg
apple-touch-icon.png favicon.ico favicon-192.png icon-maskable-512.png""".split()

types = {'.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon',
         '.woff2': 'font/woff2'}
images = {}
for name in referenced:
    f = root / 'assets' / 'web' / name
    assert f.exists(), f
    images['web/' + name] = {
        'type': types[f.suffix],
        'b64': base64.b64encode(f.read_bytes()).decode(),
    }
# les polices aussi : elles sont binaires, donc elles voyagent dans la même table
for name in sorted(x.name for x in (root / 'assets' / 'fonts').glob('*.woff2')):
    f = root / 'assets' / 'fonts' / name
    assert f.exists(), f
    images['fonts/' + name] = {
        'type': types[f.suffix],
        'b64': base64.b64encode(f.read_bytes()).decode(),
    }

total = sum(len(v['b64']) for v in images.values())
print(f'{len(images)} fichiers binaires embarqués (images + polices) — {total // 1024} Ko de base64')

img_js = """'use strict';
/* ==========================================================================
   GET /api/img?p=web/<fichier>
   Sert les images du site depuis une table base64 : le connecteur de
   déploiement n'accepte que des fichiers texte, donc les binaires voyagent
   dans ce module et vercel.json réécrit /assets/... ici.
   Les URL publiques restent /assets/web/<fichier>, avec un cache immuable.
   ========================================================================== */

const IMAGES =
""" + json.dumps(images, ensure_ascii=False, separators=(',', ':')) + """;

module.exports = function img(req, res) {
  if ((req.method || 'GET') !== 'GET' && (req.method || 'GET') !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    return res.end();
  }
  const q = req.query || {};
  let p = String(q.p || '').replace(/^\\/+/, '');
  if (p.startsWith('assets/')) p = p.slice('assets/'.length);
  const hit = IMAGES[p];
  if (!hit) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    return res.end('Not found');
  }
  const body = Buffer.from(hit.b64, 'base64');
  res.statusCode = 200;
  res.setHeader('Content-Type', hit.type);
  res.setHeader('Content-Length', body.length);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(body);
};
"""
(dist / 'api' / 'img.js').write_text(img_js)

# --- configuration Vercel -------------------------------------------------
# la configuration du dépôt : une seule source de vérité pour les en-têtes
vercel_source = json.loads((root / 'vercel.json').read_text())
vercel = {
    'rewrites': [
        {'source': '/assets/web/:path*', 'destination': '/api/img?p=web/:path*'},
        # le tableau de bord et sa configuration, en adresses courtes
        {'source': '/admin', 'destination': '/admin.html'},
        {'source': '/api/config', 'destination': '/api/config.js'},
        {'source': '/api/admin/:path*', 'destination': '/api/admin.js'},
    ],
    # les en-têtes de sécurité sont ceux du dépôt : une seule source de vérité.
    # Ils vivent dans la route fourre-tout de vercel.json (avec « routes »,
    # Vercel ignore la clé « headers » du haut du fichier).
    'headers': [
        {'source': source, 'headers': [{'key': k, 'value': v} for k, v in (bloc.get('headers') or {}).items()]}
        for source, bloc in (
            ('/admin', next(r for r in vercel_source['routes'] if r.get('src') == '/admin')),
            ('/(.*)', next(r for r in vercel_source['routes'] if r.get('src') == '/(.*)')),
        )
    ] + [
        {'source': '/assets/(.*)', 'headers': [{'key': 'Cache-Control',
          'value': 'public, max-age=86400, stale-while-revalidate=604800'}]},
    ],
}
(dist / 'vercel.json').write_text(json.dumps(vercel, indent=2) + '\n')

print('dist/ prêt :', len(list(dist.rglob('*'))), 'entrées')
for f in sorted(dist.rglob('*')):
    if f.is_file():
        print(f'  {f.stat().st_size:>9} {f.relative_to(dist)}')
