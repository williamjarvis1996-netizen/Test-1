// Accessibility scan (axe-core) of the main pages in light and dark, desktop and phone, plus the homepage's first-load weight on a phone.
// Needs Playwright and axe-core (npm i --no-save axe-core). BASE sets the site, default the live one.
const { chromium } = require('playwright');
const axeSrc = require('fs').readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
(async () => {
  const b = await chromium.launch();
  const base = process.env.BASE || 'https://willjarvis.co';
  const pages = ['/', '/work/', '/about/', '/writing/', '/contact/', '/privacy/', '/work/booking-traveller-review-awards/', '/work/dinner-diamonds-and-death/', '/work/brain-drain/', '/404.html'];
  const tally = {};
  for (const scheme of ['light', 'dark']) for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp, colorScheme: scheme, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    for (const u of pages) {
      await p.goto(base + u); await p.waitForTimeout(700);
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
      await p.waitForTimeout(500);
      await p.evaluate(axeSrc);
      const r = await p.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }));
      for (const v of r.violations) { const k = v.id + ' [' + v.impact + ']'; (tally[k] = tally[k] || []).push(`${scheme} ${vp.width} ${u}: ${v.nodes.length} | ${v.nodes.slice(0, 2).map(n => n.target.join(' ') + (n.any[0]?.data?.contrastRatio ? ' ratio ' + n.any[0].data.contrastRatio + ' fg ' + n.any[0].data.fgColor + ' bg ' + n.any[0].data.bgColor : '')).join(' ; ')}`); }
    }
    await ctx.close();
  }
  for (const [k, v] of Object.entries(tally)) { console.log('\n' + k + ' x' + v.length); v.slice(0, 6).forEach(x => console.log('  ' + x)); }
  if (!Object.keys(tally).length) console.log('no violations');
  // page weight, fresh phone load of home
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
  const reqs = []; p.on('response', async r => { try { const h = r.headers(); reqs.push([r.url().replace(base, ''), +(h['content-length'] || 0), r.request().resourceType()]); } catch {} });
  await p.goto(base + '/', { waitUntil: 'load' }); await p.waitForTimeout(3000);
  const byType = {}; reqs.forEach(([u, s, t]) => { byType[t] = (byType[t] || 0) + s; });
  console.log('\nHOME phone first load:', reqs.length, 'requests', Math.round(reqs.reduce((a, r) => a + r[1], 0) / 1024), 'KB', JSON.stringify(Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024) + 'KB']))));
  reqs.sort((a, b) => b[1] - a[1]).slice(0, 8).forEach(r => console.log('  ', Math.round(r[1] / 1024) + 'KB', r[2], r[0].slice(0, 90)));
  const nav = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; const lcp = performance.getEntriesByType('largest-contentful-paint'); return { ttfb: Math.round(n.responseStart), dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd), imgsNoSize: [...document.images].filter(i => !i.getAttribute('width') && !i.style.aspectRatio).length, imgs: document.images.length }; });
  console.log(nav);
  await b.close();
})();
