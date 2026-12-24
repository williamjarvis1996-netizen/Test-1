// Homepage lower half: section order, overflow, broken images, which clips the six small cards load. Screenshots at four sizes.
// Needs Playwright. BASE sets the site (default a local preview on port 4322); OUT sets the screenshot folder (default the current one).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const base = process.env.BASE || 'http://localhost:4322';
  for (const [n, vp, scheme, dsf] of [['desk-dark', { width: 1440, height: 900 }, 'dark', 1], ['desk-light', { width: 1440, height: 900 }, 'light', 1], ['phone-dark', { width: 390, height: 844 }, 'dark', 2], ['tablet-dark', { width: 820, height: 1180 }, 'dark', 1]]) {
    const ctx = await b.newContext({ viewport: vp, colorScheme: scheme, deviceScaleFactor: dsf }); const p = await ctx.newPage();
    await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(800);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 180)); } });
    await p.waitForTimeout(1200);
    const info = await p.evaluate(() => { const top = s => Math.round(document.querySelector(s).getBoundingClientRect().top + scrollY); const h = s => Math.round(document.querySelector(s).getBoundingClientRect().height);
      return { order: ['.hero', '.cta', '.clients', '.featured'].map(s => s + '@' + top(s)), heights: { cta: h('.cta'), clients: h('.clients'), featured: h('.featured') }, overflow: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src), cards: document.querySelectorAll('.featured .project-card').length, vids: [...document.querySelectorAll('.featured video')].map(v => v.currentSrc.split('/').slice(-2).join('/')) }; });
    console.log(n, JSON.stringify(info));
    const y = await p.evaluate(() => document.querySelector('.cta').getBoundingClientRect().top + scrollY - 40);
    const H = await p.evaluate(() => document.body.scrollHeight);
    await p.screenshot({ path: `${process.env.OUT || '.'}/home-${n}.png`, clip: { x: 0, y, width: vp.width, height: Math.min(H - y, n.startsWith('phone') ? 2400 : 1900) }, fullPage: true });
    await ctx.close();
  }
  await b.close();
})();
