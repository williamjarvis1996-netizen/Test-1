// Clicking from page to page: after each click the phone menu, the light and dark switch, the clips, the homepage strip
// and the film player must still work. Opening each page directly does not test this.
// Needs Playwright. BASE sets the site (default a local preview on port 4322).
const { chromium } = require('playwright');
const base = process.env.BASE || 'http://localhost:4322';
const walk = ['/work/', '/about/', '/writing/', '/', '/contact/', '/work/'];
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  const report = (where, name, ok) => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'BAD ', where, name); };
  const theme = (p) => p.evaluate(() => document.documentElement.getAttribute('data-theme'));
  const playing = (p) => p.waitForFunction(() => {
    const seen = [...document.querySelectorAll('video[data-loop]')].filter((v) => { const r = v.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0; });
    return seen.length && seen.every((v) => !v.paused && v.currentTime > 0);
  }, null, { timeout: 6000 }).then(() => true, () => false);
  await Promise.all([['phone', 390, 844], ['desktop', 1440, 900]].map(async ([screen, width, height]) => {
    const p = await b.newPage({ viewport: { width, height } });
    p.setDefaultTimeout(5000);
    // The browser says this when it skips the fade between two pages. The page itself is unaffected.
    p.on('pageerror', (e) => /Transition was (aborted|skipped)/.test(e.message) || report(`${screen} ${new URL(p.url()).pathname}`, 'script error: ' + e.message, false));
    await p.goto(base + '/');
    for (const to of walk) {
      const from = new URL(p.url()).pathname;
      const where = `${screen} ${from} -> ${to}`;
      if (screen === 'phone') {
        await p.click('.nav-toggle');
        const open = await p.waitForFunction(() => document.querySelector('.nav-links').classList.contains('open'), null, { timeout: 1500 }).then(() => true, () => false);
        report(`${screen} ${from}`, 'menu opens', open);
      }
      const link = to === '/' ? '.site-header a[href="/"], header a[href="/"]' : `.nav-links a[href="${to}"]`;
      if (screen === 'phone' && to === '/') await p.keyboard.press('Escape');
      await p.locator(link).first().evaluate((a) => a.click());
      await p.waitForURL(base + to);
      await p.waitForTimeout(700);
      const before = await theme(p);
      await p.click('.theme-toggle');
      report(where, 'light and dark switch', (await theme(p)) !== before);
      if (await p.locator('video[data-loop]').count()) {
        await p.locator('video[data-loop]').first().evaluate((v) => v.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' }));
        report(where, 'clips play', await playing(p));
      }
      if (to === '/') {
        const at = () => p.evaluate(() => document.querySelector('.strip-track, [class*="track"]').getBoundingClientRect().left);
        const a = await at(); await p.waitForTimeout(500);
        report(where, 'strip moves', (await at()) !== a);
      }
    }
    await p.locator('a[href="/work/hamilton-power-up/"]').first().evaluate((a) => a.click());
    await p.waitForURL('**/work/hamilton-power-up/');
    await p.waitForTimeout(700);
    report(`${screen} project page`, 'clips play', await playing(p));
    await p.locator('.film-play, .film-poster, .film button').first().click();
    report(`${screen} project page`, 'film player opens', await p.waitForSelector('iframe[src*="youtube"]', { state: 'attached', timeout: 3000 }).then(() => true, () => false));
    await p.locator('a.next').click();
    await p.waitForTimeout(1500);
    report(`${screen} next project`, 'clips play', !(await p.locator('video[data-loop]').count()) || await playing(p));
    await p.goBack(); await p.waitForTimeout(1200);
    await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); // the browser returns to the foot of the page, below the clips
    const was = await theme(p); await p.click('.theme-toggle');
    report(`${screen} back button`, 'light and dark switch', (await theme(p)) !== was);
    report(`${screen} back button`, 'clips play', await playing(p));
  }));
  await b.close();
  console.log(bad ? `${bad} problems` : 'all fine');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('BAD ', e.message.split('\n')[0]); process.exit(1); });
