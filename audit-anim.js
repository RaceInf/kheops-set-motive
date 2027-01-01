/* Mesure les animations réelles d'une page, section par section.
   node audit-anim.js <url> <sortie.json>
   Aucune modification : on observe seulement. */
const { chromium } = require('playwright');
const fs = require('fs');

const URL_ = process.argv[2];
const SORTIE = process.argv[3] || 'audit.json';

const SECTIONS = {
  hero: ['.hero', 'h1', '.intro-statement > *', '.eyebrow', '.hero__facts span'],
  roles: ['#roles', '#roles h2', '#roles .reveal', '.role'],
  work: ['#work', '#work h2', '.work-slide', '.work-slide .reveal'],
  methode: ['#methode', '#methode h2', '#methode .reveal', '.step'],
  pourquoi: ['#pourquoi', '#pourquoi .reveal', '.observation'],
  outils: ['#outils', '.tool-chip', '.tool-chip__inner'],
  parcours: ['#parcours', '.chrono', '.chrono-stop', '.chrono-stop__dot'],
  regles: ['#regles', '#regles .reveal'],
  questions: ['#questions', '.faq-row'],
  ecrire: ['#ecrire', '#ecrire .reveal'],
  pied: ['footer', 'footer h2', '.blur-letters__char', '.closing__actions']
};

const lire = (sel) => {
  const els = [...document.querySelectorAll(sel)];
  if (!els.length) return null;
  return els.slice(0, 3).map((e) => {
    const s = getComputedStyle(e);
    return {
      op: +Number(s.opacity).toFixed(2),
      tr: s.transform === 'none' ? 'none' : s.transform.replace(/matrix\(1, 0, 0, 1, 0, /, 'Y=').slice(0, 40),
      tl: s.translate,
      fl: s.filter,
      an: s.animationName + ' ' + s.animationDelay + ' ' + s.animationDuration,
      cls: (e.className || '').toString().slice(0, 60)
    };
  });
};

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(URL_, { waitUntil: 'networkidle' });
  await p.waitForTimeout(3000); /* le rideau d'ouverture a le temps de partir */

  const rapport = { url: URL_, sections: {} };

  /* 1. état au chargement, sans avoir défilé */
  for (const [nom, sels] of Object.entries(SECTIONS)) {
    rapport.sections[nom] = { auRepos: {}, apresDefilement: {} };
    for (const sel of sels) {
      const v = await p.evaluate(lire, sel);
      if (v) rapport.sections[nom].auRepos[sel] = v;
    }
  }

  /* 2. on descend jusqu'à la section, on attend, on relit */
  for (const [nom, sels] of Object.entries(SECTIONS)) {
    const ancre = sels[0];
    const existe = await p.evaluate((s) => !!document.querySelector(s), ancre);
    if (!existe) continue;
    await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'start' }),
      ancre.endsWith('span') ? '.hero' : ancre);
    await p.waitForTimeout(1500);
    for (const sel of sels) {
      rapport.sections[nom].apresDefilement[sel] = await p.evaluate(lire, sel);
    }
  }

  /* 3. le nombre d'éléments révélés et le mécanisme */
  rapport.mecanisme = await p.evaluate(() => ({
    reveal: document.querySelectorAll('.reveal').length,
    visible: document.querySelectorAll('.is-visible').length,
    sections: [...document.querySelectorAll('main section')].map((s) => s.id || '(sans id)'),
    observateur: typeof IntersectionObserver,
    motionReduit: matchMedia('(prefers-reduced-motion: reduce)').matches
  }));

  fs.writeFileSync(SORTIE, JSON.stringify(rapport, null, 1));
  console.log(SORTIE, '→', Object.keys(rapport.sections).length, 'sections mesurées');
  await b.close();
})();
