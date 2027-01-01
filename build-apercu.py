#!/usr/bin/env python3
"""
Construit UN seul fichier HTML autonome, pour l'aperçu.

    python3 build-apercu.py  →  apercu-site.html

Rien à charger : le CSS, les huit polices, les huit images, la configuration
des prix et les trois scripts sont écrits dans le fichier. On l'ouvre, il
s'affiche, il bouge — même sans réseau, même dans un cadre fermé.
"""
import base64
import json
import pathlib
import re
import subprocess

RACINE = pathlib.Path(__file__).parent
SORTIE = RACINE / "apercu-site.html"

TYPES = {".woff2": "font/woff2", ".webp": "image/webp", ".png": "image/png",
         ".jpg": "image/jpeg", ".ico": "image/x-icon"}


def data_uri(chemin: pathlib.Path) -> str:
    mime = TYPES.get(chemin.suffix, "application/octet-stream")
    return f"data:{mime};base64," + base64.b64encode(chemin.read_bytes()).decode()


def config_js() -> str:
    """La configuration des prix, telle que le serveur la sert."""
    code = (
        "const c=require('./api/config');"
        "const res={statusCode:200,setHeader(){},end(b){process.stdout.write(String(b))}};"
        "Promise.resolve(c({url:'/api/config.js',headers:{}},res)).catch(()=>{});"
    )
    sortie = subprocess.run(["node", "-e", code], cwd=RACINE,
                            capture_output=True, text=True, timeout=120)
    js = sortie.stdout.strip()
    if "__KH_CONFIG" not in js:
        raise SystemExit("configuration des prix introuvable : " + sortie.stderr[-400:])
    return js


AMORCE = """<script>
/* Aperçu hors serveur : le chemin de la page vit en mémoire, sinon le routeur
   du site lirait /home/user/.../apercu-site.html et répondrait « introuvable ».
   Rien de tout cela n'existe dans le site publié. */
window.__CHEMIN = { pathname: '/', search: '', hash: '' };
window.__v = function (k) { return window.__CHEMIN ? window.__CHEMIN[k] : location[k]; };
(function () {
  function poser(u) {
    try {
      var x = new URL(u, 'http://kheops.local');
      window.__CHEMIN.pathname = x.pathname;
      window.__CHEMIN.search = x.search;
      window.__CHEMIN.hash = x.hash;
    } catch (e) {}
  }
  history.pushState = function (s, t, u) { if (u != null) poser(u); };
  history.replaceState = function (s, t, u) { if (u != null) poser(u); };
})();
</script>"""


def app_js() -> str:
    src = (RACINE / "assets/js/app.js").read_text(encoding="utf-8")
    for champ in ("pathname", "search", "hash"):
        src = src.replace(f"location.{champ}", f"__v('{champ}')")
    src = src.replace("(location.origin + __v('pathname'))",
                      "(location.origin + __v('pathname'))")
    return src


def main() -> None:
    html = (RACINE / "prerendu" / "accueil.html").read_text(encoding="utf-8")
    css = (RACINE / "style.css").read_text(encoding="utf-8")

    # 1. les polices, dans le CSS
    for police in sorted((RACINE / "assets" / "fonts").glob("*.woff2")):
        css = css.replace(f"url(/assets/fonts/{police.name})", f"url({data_uri(police)})")
    if "url(/assets/fonts/" in css:
        raise SystemExit("une police n'a pas été embarquée")

    # 2. la feuille de style en place
    html = html.replace('<link rel="stylesheet" href="/style.css?v=201">',
                        "<style>\n" + css + "\n</style>")

    # 3. les preloads, favicons et préconnexions : plus rien à charger
    html = re.sub(r'<link rel="(preload|icon|apple-touch-icon|preconnect|dns-prefetch)"[^>]*>\n?',
                  "", html)

    # 4. les scripts, embarqués dans l'ordre du document
    remplacements = [
        ('<script src="/api/config.js?v=201"></script>',
         "<script>\n" + config_js() + "\n</script>"),
        ('<script src="/assets/js/covers.js?v=201"></script>',
         "<script>\n" + (RACINE / "assets/js/covers.js").read_text(encoding="utf-8") + "\n</script>"),
        ('<script src="/assets/js/app.js?v=201" defer=""></script>',
         AMORCE + "\n<script>\n" + app_js() + "\n</script>"),
    ]
    for avant, apres in remplacements:
        if avant not in html:
            raise SystemExit("balise introuvable : " + avant)
        html = html.replace(avant, apres)

    # 5. la mesure d'audience ne sert à rien hors du site : elle part
    html = re.sub(r'<script src="/assets/js/ga\.js[^"]*"></script>\n?', "", html)

    # 6. plus aucune adresse absolue ne doit rester dans une balise de ressource
    restes = re.findall(r'(?:src|href)="(/[^"]*)"', html)
    restes = [r for r in restes if not r.startswith(("/#", "/livre", "/legal", "/commande", "/"))]
    if restes:
        raise SystemExit("ressource encore sur le réseau : " + ", ".join(restes[:5]))

    SORTIE.write_text(html, encoding="utf-8")
    print(f"apercu-site.html — {SORTIE.stat().st_size / 1024:.0f} Ko, "
          f"{len(re.findall(r'data:font/woff2', html))} polices, "
          f"{len(re.findall(r'data:image/webp', html))} images embarquées")


if __name__ == "__main__":
    main()
