const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:3000/', { waitUntil: 'load' });
  await p.waitForTimeout(2200);
  await p.evaluate(() => document.querySelector('#roles').scrollIntoView({ block: 'center' }));
  await p.waitForTimeout(900);
  const classes = () => p.evaluate(() => [...document.querySelectorAll('#roles .role')].map(e => e.className));
  console.log('repos        :', await classes());
  const cartes = await p.$$('#roles .role');
  await cartes[1].hover(); await p.waitForTimeout(400);
  console.log('survol carte2:', await classes());
  await cartes[2].hover(); await p.waitForTimeout(400);
  console.log('survol carte3:', await classes());
  await p.mouse.move(10, 10); await p.waitForTimeout(900);
  console.log('souris partie:', await classes());
  await cartes[1].click(); await p.mouse.move(10, 10); await p.waitForTimeout(900);
  console.log('clic carte2  :', await classes());
  // le focus clavier
  await p.evaluate(() => document.querySelectorAll('#roles .role')[2].focus()); await p.waitForTimeout(400);
  console.log('focus carte3 :', await classes());
  await b.close();
})();
