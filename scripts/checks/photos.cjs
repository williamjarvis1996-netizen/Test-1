// Photography on project pages, at thirteen widths: rows are flush with both edges, nothing overflows, every picture loads.
// Prints each row as <pictures>x<height>, so a lone oversized picture is easy to spot.
// Needs Playwright. BASE sets the site (default a local preview on port 4322).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const base = process.env.BASE || 'http://localhost:4322';
const source = fs.readFileSync(path.join(__dirname, '../../src/content/projects.ts'), 'utf8');
const slugs = source.split(/\n    slug: '/).slice(1).filter((p) => /\n    photos: \{/.test(p)).map((p) => p.split("'")[0]);
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  await Promise.all(slugs.map(async (slug) => {
    const p = await b.newPage();
    for (const width of [320, 390, 430, 600, 768, 820, 960, 1024, 1180, 1280, 1366, 1440, 1920]) {
      await p.setViewportSize({ width, height: 900 });
      await p.goto(`${base}/work/${slug}/`);
      for (const img of await p.locator('.photos img').all()) await img.scrollIntoViewIfNeeded();
      await p.waitForFunction(() => [...document.querySelectorAll('.photos img')].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {});
      const r = await p.evaluate(() => {
        const rows = {};
        for (const i of document.querySelectorAll('.photos img')) { const q = i.getBoundingClientRect(); (rows[Math.round(q.top + scrollY)] ||= []).push(q); }
        const all = Object.values(rows), box = document.querySelector('.photo-rows').getBoundingClientRect();
        const single = document.querySelectorAll('.photos img').length === 1;
        return {
          rows: all.map((a) => `${a.length}x${Math.round(a[0].height)}`).join(' '),
          flush: all.every((a) => Math.abs(a[0].left - box.left) < 1.5 && (single || Math.abs(a.at(-1).right - box.right) < 1.5)),
          broken: [...document.querySelectorAll('.photos img')].filter((i) => !i.naturalWidth).length,
          overflow: document.documentElement.scrollWidth - innerWidth,
        };
      });
      const ok = r.flush && !r.broken && r.overflow <= 0;
      if (!ok) bad++;
      console.log(ok ? 'ok  ' : 'BAD ', slug, width, r.rows, ok ? '' : JSON.stringify(r));
    }
  }));
  await b.close();
  console.log(bad ? `${bad} problems` : 'all fine');
  process.exit(bad ? 1 : 0);
})();
