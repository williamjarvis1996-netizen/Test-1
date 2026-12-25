// Makes public/favicon.ico (16, 32 and 48px) and public/apple-touch-icon.png (180px): "WJ" in Archivo Black, as in the site header.
// Needs Playwright and ImageMagick (convert). Run from the repo root: node scripts/make-icons.mjs
import { chromium } from 'playwright';
import { readFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const font = readFileSync('public/fonts/archivo-black-latin.woff2').toString('base64');
const dir = mkdtempSync(join(tmpdir(), 'wj-icon-'));
const big = join(dir, '512.png');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
await page.setContent(`<style>
  @font-face { font-family: AB; src: url(data:font/woff2;base64,${font}) format("woff2"); }
  html, body { margin: 0; width: 512px; height: 512px; background: #0a0a0a; display: grid; place-items: center; }
  div { font-family: AB; font-size: 236px; line-height: 1; letter-spacing: -0.03em; color: #f5f5f5; }
</style><div>WJ</div>`);
await page.evaluate(() => document.fonts.load('236px AB'));
await page.screenshot({ path: big });
await browser.close();

execFileSync('convert', [big, '-resize', '180x180', '-define', 'png:color-type=2', 'public/apple-touch-icon.png']);
execFileSync('convert', [big, '-define', 'icon:auto-resize=48,32,16', 'public/favicon.ico']);
console.log('Wrote public/favicon.ico and public/apple-touch-icon.png');
