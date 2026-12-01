// Links check (W04, Part 6), against scripts/checks/serve.cjs (which applies vercel.json's redirects): every internal
// link on the five pages (desktop, phone sheet and both menus open) answers 200 and its #fragment exists on the target
// page; every Book a demo opens BOOK in a new tab with a data-cta; /about and friends answer 301 to /company/ in one
// hop; the remaining FLIP pages answer 200.
//
// NODE_PATH=<dir with playwright-core>/node_modules node scripts/checks/links.cjs [base=http://localhost:4180]
const fs = require('fs');
const path = require('path');
const http = require('http');
const pw = require('playwright-core');

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const BASE = args.base || 'http://localhost:4180';
const BOOK = fs.readFileSync(path.join(__dirname, '../../src/lib/links.ts'), 'utf8').match(/BOOK = '([^']+)'/)[1];
const PAGES = ['/', '/product/', '/manufacturing/', '/security/', '/company/'];
const FLIP = ['/flip/', '/how-it-works/', '/samples/', '/samples/engine/', '/samples/bracket/', '/use-cases/', '/resources/', '/resources/pdf-to-step/', '/resources/dwg-to-3d/', '/resources/checking-a-model/', '/privacy/', '/terms/'];
let fails = 0;
const ok = (c, m) => { if (!c) fails++; console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); };
const head = (p) => new Promise((res) => http.request(BASE + p, { method: 'GET' }, (r) => { r.resume(); res({ status: r.statusCode, location: r.headers.location }); }).end());

(async () => {
  const browser = await pw.chromium.launch();
  const links = new Map(); // href -> pages it is on
  const ids = {};
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    for (const p of PAGES) {
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      ids[p] = await page.$$eval('[id]', (els) => els.map((e) => e.id));
      if (w > 800) for (const name of ['Product', 'Industries']) { await page.getByRole('button', { name, exact: true }).focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(250); await collect(page, p); await page.keyboard.press('Escape'); }
      else { await page.getByRole('button', { name: 'Menu' }).click(); await page.waitForTimeout(400); await collect(page, p); await page.keyboard.press('Escape'); }
      await collect(page, p);
      const books = await page.$$eval('a', (as) => as.filter((a) => /Book a demo/.test(a.textContent)).map((a) => ({ href: a.href, target: a.target, rel: a.rel, cta: a.dataset.cta })));
      const bad = books.filter((b) => b.href !== BOOK || b.target !== '_blank' || !/noopener/.test(b.rel) || !b.cta);
      ok(books.length > 0 && bad.length === 0, `${w} ${p}: ${books.length} Book a demo links, each BOOK in a new tab with a data-cta (${[...new Set(books.map((b) => b.cta))].join(', ')})`);
    }
    await page.close();
  }
  async function collect(page, p) {
    for (const href of await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')))) {
      if (!href.startsWith('/') && !href.startsWith('#')) continue;
      const abs = href.startsWith('#') ? p + href : href;
      if (!links.has(abs)) links.set(abs, new Set());
      links.get(abs).add(p);
    }
  }
  for (const [href, on] of links) {
    const [p, frag] = href.split('#');
    const r = await head(p);
    const fragOk = !frag || (ids[p] || []).includes(frag) || frag === 'main';
    ok(r.status === 200 && fragOk, `${href} -> ${r.status}${frag ? (fragOk ? ', #' + frag + ' exists' : ', #' + frag + ' MISSING') : ''} (on ${[...on].join(' ')})`);
  }
  for (const p of ['/about', '/about/', '/about.html', '/landing-pages/about.html']) {
    const r = await head(p);
    ok(r.status === 301 && /\/company\/$/.test(r.location), `${p} -> ${r.status} ${r.location}`);
  }
  for (const p of ['/product', '/manufacturing', '/company', '/security']) {
    const r = await head(p);
    ok([301, 308].includes(r.status) && r.location.endsWith(`${p}/`), `${p} -> ${r.status} ${r.location}`);
  }
  for (const p of FLIP) { const r = await head(p); ok(r.status === 200, `FLIP ${p} -> ${r.status}`); }
  for (const p of ['/sitemap.xml', '/robots.txt', '/og-w05.png', '/icon.svg', '/favicon.ico', '/apple-touch-icon.png']) { const r = await head(p); ok(r.status === 200, `${p} -> ${r.status}`); }
  await browser.close();
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
