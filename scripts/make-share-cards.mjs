// Makes the 1200x630 link-preview card for each project: public/images/share/<slug>.jpg
// Usage: node scripts/make-share-cards.mjs [slug]     (no slug = every project)
// Requires Playwright with Chromium (not a dependency of this site; `npm i --no-save playwright` if it is missing)
// and ffmpeg for the projects listed in FRAME_AT.
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

// Stills that are title artwork sit in a frame, so the card's own title does not collide with theirs.
// Stills under 900px wide are framed automatically, because they are too small to fill the card.
const FRAMED = ['break-a-leg', 'steaks', 'the-clockwork-arms', 'brain-drain', 'vidi-guides'];
// Projects whose poster still does not suit the card: take the frame at this many seconds into the clip instead.
// (Manchester City: every frame has a burnt-in subtitle, and on the poster it sits under the title.)
const FRAME_AT = { 'mcfc-ohana': 3.4 };
// Stills with a logo in the top corner, under the card's own name: enlarge from the bottom edge by this much to lose it.
const ZOOM = { 'booking-traveller-review-awards': 1.2 };

const categories = { branded: 'Branded Content', film: 'Film', tv: 'TV Development', other: 'Other Work' };
const source = fs.readFileSync(path.join(root, 'src/content/projects.ts'), 'utf8');
const projects = [];
for (const raw of source.split(/\n  \{\n/).slice(1)) {
  const block = '\n' + raw;
  const field = (key) => {
    const m = block.match(new RegExp("\\n    " + key + ": '((?:[^'\\\\]|\\\\.)*)'"));
    return m ? m[1].replace(/\\'/g, "'") : null;
  };
  if (field('slug') && field('image')) {
    projects.push({ slug: field('slug'), title: field('title'), client: field('client'), category: field('category'), image: field('image') });
  }
}

const only = process.argv[2];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'share-cards-'));
const outDir = path.join(root, 'public/images/share');
fs.mkdirSync(outDir, { recursive: true });
const font = (file) => `file://${root}/public/fonts/${file}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const project of projects) {
  if (only && project.slug !== only) continue;
  const name = path.basename(project.image).replace(/\.(gif|webp)$/, '');
  let still = project.image.endsWith('.gif') ? `${root}/public/images/thumbs/${name}.webp` : `${root}/public/${project.image}`;
  if (FRAME_AT[project.slug] !== undefined) {
    still = path.join(tmp, project.slug + '.png');
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(FRAME_AT[project.slug]), '-i', `${root}/public/video/${name}.mp4`, '-frames:v', '1', still]);
  }
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:'Archivo Black';src:url('${font('archivo-black-latin.woff2')}') format('woff2')}
@font-face{font-family:'Inter';font-weight:300 700;src:url('${font('inter-latin.woff2')}') format('woff2')}
@font-face{font-family:'Space Mono';src:url('${font('space-mono-400-latin.woff2')}') format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0a0a0a;color:#fff;font-family:'Inter',sans-serif;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
body.framed .bg{filter:blur(36px) brightness(.5) saturate(1.15);transform:scale(1.2)}
.inset{display:none}
body.framed .inset{display:block;position:absolute;right:64px;top:112px;height:310px;box-shadow:0 20px 60px rgba(0,0,0,.55)}
.shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.92) 0%,rgba(0,0,0,.62) 34%,rgba(0,0,0,.12) 62%,rgba(0,0,0,.12) 74%,rgba(0,0,0,.6) 100%)}
body.framed .shade{background:linear-gradient(to top,rgba(0,0,0,.8) 0%,rgba(0,0,0,.2) 55%,rgba(0,0,0,.35) 100%)}
.top{position:absolute;top:52px;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center}
.wj{font-family:'Archivo Black',sans-serif;font-size:22px;letter-spacing:.02em;text-transform:uppercase}
.url{font-family:'Space Mono',monospace;font-size:18px;letter-spacing:.04em;opacity:.85}
.text{position:absolute;left:64px;right:64px;bottom:56px}
.label{font-size:17px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;margin-bottom:16px;display:flex;align-items:center;gap:14px}
.label::before{content:'';width:28px;height:3px;background:#d62828}
h1{font-family:'Archivo Black',sans-serif;font-weight:400;text-transform:uppercase;line-height:.92;letter-spacing:-.02em;font-size:104px;text-wrap:balance}
body.framed h1{max-width:1072px}
</style><body>
<img class="bg" style="${ZOOM[project.slug] ? `transform:scale(${ZOOM[project.slug]});transform-origin:50% 100%` : ''}" src="file://${still}"><img class="inset" src="file://${still}"><div class="shade"></div>
<div class="top"><span class="wj">Will Jarvis</span><span class="url">willjarvis.co</span></div>
<div class="text"><div class="label"></div><h1></h1></div></body>`;
  const file = path.join(tmp, 'card.html');
  fs.writeFileSync(file, html);
  await page.goto('file://' + file);
  const framed = await page.evaluate(async ({ title, label, forceFramed }) => {
    document.querySelector('h1').textContent = title;
    document.querySelector('.label').textContent = label;
    const img = document.querySelector('.bg');
    await img.decode();
    await document.fonts.ready;
    const framed = forceFramed || img.naturalWidth < 900;
    if (framed) document.body.classList.add('framed');
    // Shrink the title until it fits its space.
    const h1 = document.querySelector('h1');
    const maxHeight = framed ? 150 : 215;
    let size = 104;
    while (size > 44 && (h1.scrollWidth > h1.clientWidth || h1.getBoundingClientRect().height > maxHeight)) {
      size -= 2;
      h1.style.fontSize = size + 'px';
    }
    return framed;
  }, { title: project.title, label: project.client || categories[project.category], forceFramed: FRAMED.includes(project.slug) });
  await page.waitForTimeout(120);
  await page.screenshot({ path: path.join(outDir, project.slug + '.jpg'), type: 'jpeg', quality: 86 });
  console.log(`${project.slug}${framed ? ' (framed)' : ''}`);
}
await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
