/* Relève, section par section, ce que le modèle anime vraiment :
   les styles posés en ligne par son JS, à trois moments du défilement. */
const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://application-microsite-template-v1.21st.app/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);

  const inventaire = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll('section, footer').forEach((sec) => {
      const nom = sec.id || sec.tagName.toLowerCase();
      const top = sec.getBoundingClientRect().top + window.scrollY;
      sec.querySelectorAll('*').forEach((e) => {
        const st = e.getAttribute('style') || '';
        if (!/transform|opacity|translate/.test(st)) return;
        out.push({
          section: nom, haut: Math.round(top),
          cls: (e.className || e.tagName).toString().slice(0, 46),
          style: st.replace(/\s+/g, ' ').slice(0, 120)
        });
      });
    });
    return out;
  });

  /* regroupement par section, on ne garde que la première occurrence de chaque classe */
  const parSection = {};
  for (const it of inventaire) {
    parSection[it.section] = parSection[it.section] || { haut: it.haut, elements: [], vus: new Set() };
    const cle = it.cls;
    if (parSection[it.section].vus.has(cle)) continue;
    parSection[it.section].vus.add(cle);
    parSection[it.section].elements.push(it);
  }
  Object.values(parSection).forEach((s) => delete s.vus);

  /* combien d'éléments animés par section, et lesquels */
  const resume = Object.entries(parSection).map(([nom, s]) => ({
    section: nom, elements: s.elements.length, exemples: s.elements.slice(0, 6)
  }));

  fs.writeFileSync('ref-sections.json', JSON.stringify(resume, null, 1));
  for (const s of resume) {
    console.log('###', s.section, '—', s.elements, 'éléments animés');
    s.exemples.forEach((e) => console.log('   ', e.cls, '|', e.style.slice(0, 90)));
    console.log();
  }
  await b.close();
})();
