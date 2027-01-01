/* #roles : géométrie, survol, image, icône. Modèle vs nous. */
const { chromium } = require('playwright');

const lire = () => {
  const slots = [...document.querySelectorAll('#roles .role-slot, #roles .roles > *')];
  const cards = [...document.querySelectorAll('#roles .role')];
  const g = (e, prop) => e ? getComputedStyle(e)[prop] : null;
  return {
    slots: slots.map(s => Math.round(s.getBoundingClientRect().width)),
    actifs: document.querySelectorAll('#roles .role--active').length,
    cartes: cards.map(c => {
      const img = c.querySelector('.role__media img, img');
      const media = c.querySelector('.role__media');
      const icon = c.querySelector('.role__icon svg path, .role__icon svg');
      const txt = c.querySelector('.role__text, .role__body p, p');
      const titre = c.querySelector('.role__title, h3, .role__body strong');
      return {
        w: Math.round(c.getBoundingClientRect().width),
        h: Math.round(c.getBoundingClientRect().height),
        radius: g(c, 'borderRadius'),
        bg: g(c, 'backgroundColor'),
        align: g(c, 'alignItems'),
        mediaOp: g(media, 'opacity'),
        imgScale: (g(img, 'transform') || 'none').slice(0, 26),
        imgFilter: (g(img, 'filter') || 'none').slice(0, 22),
        icon: icon ? { dash: (icon.getAttribute('stroke-dashoffset') || getComputedStyle(icon).strokeDashoffset), anim: getComputedStyle(icon).transition.slice(0, 28) } : null,
        txtOp: txt ? g(txt, 'opacity') : null,
        titreOp: titre ? g(titre, 'opacity') : null,
        bodyW: g(c.querySelector('.role__body, .role__content'), 'width')
      };
    })
  };
};

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  for (const [nom, url] of [['MODÈLE', 'https://application-microsite-template-v1.21st.app/'],
                            ['NOUS', 'http://localhost:3000/']]) {
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelector('#roles').scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(1200);
    console.log('### ' + nom + ' — au repos');
    console.log(JSON.stringify(await p.evaluate(lire), null, 1));
    const cibles = await p.$$('#roles .role');
    for (let i = 1; i < cibles.length; i++) {
      await cibles[i].hover();
      await p.waitForTimeout(1100);
      console.log('### ' + nom + ' — survol de la carte ' + (i + 1));
      console.log(JSON.stringify(await p.evaluate(lire)));
    }
  }
  await b.close();
})();
