import re, base64, pathlib
root = pathlib.Path('/home/user/kheops')
html = (root/'index.html').read_text()
css  = (root/'style.css').read_text()
app  = (root/'assets/js/app.js').read_text().replace('index.html?page=','?page=')
cov  = (root/'assets/js/covers.js').read_text()
ga   = (root/'assets/js/ga.js').read_text()
html = re.sub(r'<link[^>]*style\.css[^>]*>', lambda m:'<style>'+css+'</style>', html)
# v100 : les adresses des fichiers sont absolues (/assets/js/…)
html = re.sub(r'<script src="/?assets/js/covers\.js[^"]*"[^>]*></script>', lambda m:'<script>'+cov+'</script>', html)
html = re.sub(r'<script src="/?assets/js/app\.js[^"]*"[^>]*></script>', lambda m:'<script>'+app+'</script>', html)
html = re.sub(r'<script src="/?assets/js/ga\.js[^"]*"[^>]*></script>', lambda m:'<script>'+ga+'</script>', html)
def datauri(m):
    p = root / m.group(0).lstrip('./')
    return 'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode()
html = re.sub(r'\.?/?assets/web/[a-z0-9\-]+\.webp', datauri, html)

def fonturi(m):
    p = root / 'assets/web/fonts' / m.group(1)
    return 'data:font/woff2;base64,'+base64.b64encode(p.read_bytes()).decode()
html = re.sub(r'\.?/?assets/web/fonts/([a-z0-9\-]+\.woff2)', fonturi, html)
html = re.sub(r'<link rel="preload" as="font"[^>]*>', '', html)
out = root.parent/'kheops-set-autonome.html'
out.write_text(html)
print(out, len(html)//1024, 'Ko')

# Onze fichiers autonomes : chacun s'ouvre sur sa page, mais les liens internes
# continuent de fonctionner (sinon toute fiche cliquée afficherait celle figée).
needle = "routes.get('page')||PAGES_PAR_CHEMIN[cheminBrut]||livreDansLeChemin||(morceaux.length?'introuvable':'accueil')"
assert html.count(needle) == 1
pages = {'livres':'boutique','comment-acheter':'aide','communaute':'communaute',
         'notre-histoire':'apropos','contact':'contact','mentions-legales':'legal',
         'page-introuvable':'inexistant'}
for slug, route in pages.items():
    (out.parent/f'kheops-{slug}.html').write_text(html.replace(needle, f"routes.get('page')||'{route}'"))
needleId = "routes.get('id')||(morceaux[0]==='livre'?morceaux[1]:null)"
assert html.count(needleId) == 1
for bid in ('capital','code','protocole'):
    h = html.replace(needle, "routes.get('page')||'livre'")
    h = h.replace(needleId, f"'{bid}'")
    (out.parent/f'kheops-fiche-{bid}.html').write_text(h)
print('onze fichiers autonomes écrits')
