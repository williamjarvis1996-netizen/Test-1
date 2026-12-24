// Homepage brands grid: column and row counts, centring, logos scaled to fit, broken images, overflow. Screenshots at five sizes.
// Needs Playwright. BASE sets the site (default a local preview on port 4322); OUT sets the screenshot folder (default the current one).
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const base = process.env.BASE || 'http://localhost:4322';
  for (const [n, vp, scheme, dsf] of [['d-dark', { width: 1440, height: 900 }, 'dark', 2], ['d-light', { width: 1440, height: 900 }, 'light', 1], ['t-dark', { width: 820, height: 1180 }, 'dark', 1], ['p-dark', { width: 390, height: 844 }, 'dark', 2], ['s-dark', { width: 320, height: 640 }, 'dark', 1]]) {
    const ctx = await b.newContext({ viewport: vp, colorScheme: scheme, deviceScaleFactor: dsf }); const p = await ctx.newPage();
    await p.goto(base + '/?g=' + Date.now(), { waitUntil: 'load' }); const el = p.locator('.clients'); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(2500);
    await el.screenshot({ path: `${process.env.OUT || '.'}/brands-${n}.png` });
    const r = await p.evaluate(() => { const ul = document.querySelector('.clients-list').getBoundingClientRect(); const lis = [...document.querySelectorAll('.clients-list li')];
      const cols = new Set(), rows = new Set(); let maxOff = 0, squashed = [];
      for (const li of lis) { const c = li.getBoundingClientRect(); cols.add(Math.round(c.left + c.width / 2)); rows.add(Math.round(c.top + c.height / 2)); const k = li.firstElementChild; if (k) { const i = k.getBoundingClientRect(); maxOff = Math.max(maxOff, Math.abs((i.left + i.width / 2) - (c.left + c.width / 2))); if (k.tagName === 'IMG' && i.width < k.naturalWidth * (i.height / k.naturalHeight) - 1) squashed.push(k.alt + ':' + Math.round(i.width)); } }
      return { cols: cols.size, rows: rows.size, listCentreOff: Math.round((ul.left + ul.width / 2) - innerWidth / 2), maxLogoOffCentre: +maxOff.toFixed(1), scaledToFit: squashed, broken: [...document.querySelectorAll('.clients img')].filter(i => !i.naturalWidth).length, overflow: document.documentElement.scrollWidth - innerWidth }; });
    console.log(n, JSON.stringify(r)); await ctx.close(); }
  await b.close(); })();
