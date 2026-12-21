import re, base64, pathlib
root = pathlib.Path('/home/user/kheops')
html = (root/'index.html').read_text()
css  = (root/'style.css').read_text()
app  = (root/'assets/js/app.js').read_text().replace('index.html?page=','?page=')
cov  = (root/'assets/js/covers.js').read_text()
html = re.sub(r'<link[^>]*style\.css[^>]*>', lambda m:'<style>'+css+'</style>', html)
html = re.sub(r'<script src="assets/js/covers\.js[^"]*"[^>]*></script>', lambda m:'<script>'+cov+'</script>', html)
html = re.sub(r'<script src="assets/js/app\.js[^"]*"[^>]*></script>', lambda m:'<script>'+app+'</script>', html)
def datauri(m):
    p = root / m.group(0).lstrip('./')
    return 'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode()
html = re.sub(r'\.?/?assets/web/[a-z0-9\-]+\.webp', datauri, html)
out = root.parent/'kheops-set-autonome.html'
out.write_text(html)
print(out, len(html)//1024, 'Ko')

# Onze fichiers autonomes : chacun s'ouvre sur sa page, mais les liens internes
# continuent de fonctionner (sinon toute fiche cliquée afficherait celle figée).
needle = "routes.get('page')||'accueil'"
assert html.count(needle) == 1
pages = {'livres':'boutique','comment-acheter':'aide','communaute':'communaute',
         'notre-histoire':'apropos','contact':'contact','mentions-legales':'legal',
         'page-introuvable':'inexistant'}
for slug, route in pages.items():
    (out.parent/f'kheops-{slug}.html').write_text(html.replace(needle, f"routes.get('page')||'{route}'"))
assert html.count("id=routes.get('id')") == 1
for bid in ('capital','code','protocole'):
    h = html.replace(needle, "routes.get('page')||'livre'")
    h = h.replace("id=routes.get('id')", f"id=routes.get('id')||'{bid}'")
    (out.parent/f'kheops-fiche-{bid}.html').write_text(h)
print('onze fichiers autonomes écrits')
