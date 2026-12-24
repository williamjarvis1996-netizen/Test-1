// The analytics switch: loads by default, off and on again from the Privacy page, and off when the browser sends Global Privacy Control or Do Not Track.
// Needs Playwright and a local preview (npx astro preview --port 4322).
const { chromium } = require('playwright');
const B = 'http://localhost:4322';
(async () => {
  const b = await chromium.launch();
  const mk = async (opts = {}, init) => {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, ...opts });
    if (init) await c.addInitScript(init);
    const p = await c.newPage();
    const hits = [];
    await p.route('**://www.googletagmanager.com/**', (r) => { hits.push(r.request().url()); r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }); });
    const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    return { c, p, hits, errs };
  };
  const out = [];
  // 1 default
  let t = await mk();
  await t.p.goto(B + '/', { waitUntil: 'load' });
  out.push(['default loads analytics', t.hits.length === 1 && t.hits[0].includes('id=G-CBEFPXH6LV'), await t.p.evaluate(() => ({ dl: (window.dataLayer || []).map((a) => a[0] + ':' + a[1]).join(' | '), dis: window['ga-disable-G-CBEFPXH6LV'] }))]);
  // 4 client-side navigation to privacy, then switch off
  await t.p.evaluate(() => { document.cookie = '_ga=GA1.1.1.1; path=/'; document.cookie = '_ga_CBEFPXH6LV=GS1.1; path=/'; });
  await t.p.locator('footer a[href="/privacy/"]').click();
  await t.p.waitForURL('**/privacy/'); await t.p.waitForTimeout(600);
  const btn = t.p.locator('[data-analytics-toggle]');
  out.push(['privacy button label', (await btn.textContent()) === 'Turn analytics off']);
  await btn.click();
  out.push(['after off', await t.p.evaluate(() => ({ ls: localStorage.getItem('analytics'), dis: window['ga-disable-G-CBEFPXH6LV'], cookies: document.cookie, label: document.querySelector('[data-analytics-toggle]').textContent, status: document.querySelector('[data-analytics-status]').textContent }))]);
  const before = t.hits.length;
  await t.p.goto(B + '/work/', { waitUntil: 'load' });
  out.push(['no analytics after off', t.hits.length === before, await t.p.evaluate(() => window['ga-disable-G-CBEFPXH6LV'])]);
  await t.p.goto(B + '/privacy/', { waitUntil: 'load' }); await t.p.waitForTimeout(300);
  out.push(['label when off', await btn.textContent(), await t.p.locator('[data-analytics-status]').textContent()]);
  await btn.click();
  out.push(['after on', await t.p.evaluate(() => ({ ls: localStorage.getItem('analytics'), label: document.querySelector('[data-analytics-toggle]').textContent, status: document.querySelector('[data-analytics-status]').textContent }))]);
  await t.p.goto(B + '/', { waitUntil: 'load' });
  out.push(['analytics back', t.hits.length === before + 1, 'page errors: ' + t.errs.length]);
  await t.c.close();
  // 2 GPC and DNT
  for (const [name, init] of [['GPC', () => Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true })], ['DNT', () => Object.defineProperty(Navigator.prototype, 'doNotTrack', { get: () => '1' })]]) {
    t = await mk({}, init);
    await t.p.goto(B + '/privacy/', { waitUntil: 'load' }); await t.p.waitForTimeout(300);
    out.push([name + ' blocks analytics', t.hits.length === 0, await t.p.evaluate(() => ({ dis: window['ga-disable-G-CBEFPXH6LV'], hidden: document.querySelector('[data-analytics-toggle]').hidden, status: document.querySelector('[data-analytics-status]').textContent })), 'errors ' + t.errs.length]);
    await t.c.close();
  }
  // 5 layout and screenshots
  for (const [n, vp, scheme] of [['d-light', { width: 1280, height: 800 }, 'light'], ['p-dark', { width: 390, height: 844 }, 'dark']]) {
    t = await mk({ viewport: vp, colorScheme: scheme, deviceScaleFactor: 1 });
    await t.p.goto(B + '/privacy/', { waitUntil: 'load' }); await t.p.waitForTimeout(900);
    out.push([n + ' overflow', await t.p.evaluate(() => document.documentElement.scrollWidth - innerWidth), await t.p.evaluate(() => { const r = document.querySelector('[data-analytics-toggle]').getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); })]);
    await t.c.close();
  }
  out.forEach((o) => console.log(JSON.stringify(o)));
  await b.close();
})();
