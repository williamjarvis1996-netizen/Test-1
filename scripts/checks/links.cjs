// Every internal link on every page in the sitemap: the page or file exists, and so does the part of the page it jumps to.
// Also checks that the structured data on each page is valid JSON.
// Needs Node 18 or later. BASE sets the site (default a local preview on port 4322).
const base = process.env.BASE || 'http://localhost:4322';
(async () => {
  const get = async (path) => {
    const r = await fetch(base + path);
    return { status: r.status, html: /html/.test(r.headers.get('content-type') || '') ? await r.text() : '' };
  };
  const map = await (await fetch(`${base}/sitemap-0.xml`)).text();
  const pages = [...map.matchAll(/<loc>https:\/\/willjarvis\.co([^<]*)/g)].map((m) => m[1]);
  const seen = new Map();
  let bad = pages.length ? 0 : 1;
  for (const page of pages) {
    const { status, html } = await get(page);
    if (status !== 200) { bad++; console.log('BAD page', page, status); }
    for (const [, href] of html.matchAll(/href="(\/(?!\/)[^"]*)"/g)) {
      const [path, id] = href.split('#');
      if (!seen.has(path)) seen.set(path, await get(path));
      const target = seen.get(path);
      if (target.status !== 200 || (id && !target.html.includes(`id="${id}"`))) { bad++; console.log('BAD link', page, '->', href, target.status); }
    }
    for (const [, json] of html.matchAll(/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
      try { JSON.parse(json); } catch (e) { bad++; console.log('BAD structured data', page, e.message); }
    }
  }
  console.log(`${pages.length} pages, ${seen.size} internal addresses, ${bad ? `${bad} problems` : 'all fine'}`);
  process.exit(bad ? 1 : 0);
})();
