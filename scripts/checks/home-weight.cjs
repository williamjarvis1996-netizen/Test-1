// What the live homepage downloads (video, images, fonts) on a standard laptop, a high-density laptop and a phone.
// Needs Playwright.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const base = 'https://willjarvis.co';
  for (const [n, vp, dsf] of [['laptop 1440@1x', { width: 1440, height: 900 }, 1], ['retina 1440@2x', { width: 1440, height: 900 }, 2], ['phone 390@3x', { width: 390, height: 844 }, 3]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dsf, colorScheme: 'dark' }); const p = await ctx.newPage(); const t = {}; const vids = [];
    p.on('response', async r => { try { const u = new URL(r.url()); if (u.host !== 'willjarvis.co') return; const len = +(r.headers()['content-length'] || 0); const k = u.pathname.startsWith('/video/') ? 'video' : u.pathname.startsWith('/images/') ? 'image' : u.pathname.startsWith('/fonts/') ? 'font' : 'other'; t[k] = (t[k] || 0) + len; if (k === 'video') vids.push(u.pathname.replace('/video/', '') + ':' + Math.round(len / 1024)); } catch {} });
    await p.goto(base + '/?w=' + Date.now(), { waitUntil: 'load' }); await p.waitForTimeout(1500);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 250) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 250)); } }); await p.waitForTimeout(4000);
    const errs = await p.evaluate(() => [...document.querySelectorAll('video')].filter(v => v.error).length);
    console.log(n, Object.entries(t).map(([k, v]) => k + ' ' + Math.round(v / 1024) + 'KB').join(', '), '| videos', vids.length, '| errors', errs); console.log('   ', vids.sort().join(' '));
    await ctx.close(); }
  await b.close(); })();
