// Analytics check (W04; W02's method in BUILD_LOG): a build with a fake key, served under the hostname
// www.tryvertex.tech (Chromium maps it to 127.0.0.1), with every /ingest request answered here and every other
// outside request refused, so no real event is sent. posthog-js drops browsers that look automated, so the run clears
// navigator.webdriver and uses a plain Chrome user agent. On each page it checks one $pageview, then clicks every
// [data-cta] link (navigation prevented) and checks one cta_clicked with the right name per click; and that no URL
// keeps anything but utm_*/ref, no $set is sent, and nothing is stored (cookies, localStorage, sessionStorage).
//
//   NEXT_PUBLIC_POSTHOG_KEY=phc_fake_w04check npx vite build --outDir <scratch>/dist-key --emptyOutDir
//   node scripts/checks/serve.cjs 4181 <scratch>/dist-key
//   NODE_PATH=<dir with playwright-core>/node_modules node scripts/checks/analytics.cjs [port=4181]
const zlib = require('zlib');
const pw = require('playwright-core');

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const PORT = args.port || '4181';
const ORIGIN = `http://www.tryvertex.tech:${PORT}`;
const PAGES = ['/', '/product/', '/manufacturing/', '/security/', '/company/'];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36';
let fails = 0;
const ok = (c, m) => { if (!c) fails++; console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); };

function decode(req) {
  const raw = req.postDataBuffer();
  if (!raw) return [];
  let text;
  if (raw[0] === 0x1f && raw[1] === 0x8b) text = zlib.gunzipSync(raw).toString('utf8'); // gzip, whatever the URL says
  else {
    text = raw.toString('utf8');
    if (text.startsWith('data=')) text = Buffer.from(decodeURIComponent(text.slice(5)), 'base64').toString('utf8');
  }
  const body = JSON.parse(text);
  return Array.isArray(body) ? body : body.batch || [body];
}

(async () => {
  const browser = await pw.chromium.launch({ args: [`--host-resolver-rules=MAP www.tryvertex.tech 127.0.0.1`, '--disable-blink-features=AutomationControlled'] });
  for (const p of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA });
    await ctx.addInitScript(() => {
      Object.defineProperty(navigator, 'webdriver', { get: () => false });
      if (navigator.userAgentData) Object.defineProperty(navigator, 'userAgentData', { get: () => ({ brands: [{ brand: 'Google Chrome', version: '141' }], mobile: false, platform: 'macOS' }) });
      // keep the page here when a CTA is clicked; posthog's own click listener still runs
      window.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('a[data-cta]')) e.preventDefault(); }, true);
    });
    const events = [];
    const outside = [];
    await ctx.route('**/*', async (route) => {
      const u = new URL(route.request().url());
      if (u.hostname !== 'www.tryvertex.tech') { outside.push(u.origin); return route.abort(); }
      if (u.pathname.startsWith('/ingest')) {
        try { events.push(...decode(route.request())); } catch { /* config and flags requests carry no events */ }
        return route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":"Ok"}' });
      }
      return route.continue();
    });
    const page = await ctx.newPage();
    await page.goto(`${ORIGIN}${p}?utm_source=w04check&gclid=DROPME&email=x#frag`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);
    const ctas = await page.$$eval('a[data-cta]', (as) => as.filter((a) => a.getClientRects().length && getComputedStyle(a).visibility !== 'hidden').map((a) => a.getAttribute('data-cta')));
    const links = await page.locator('a[data-cta]').all();
    for (const l of links) { if (await l.isVisible()) { await l.scrollIntoViewIfNeeded(); await l.click(); await page.waitForTimeout(150); } }
    await page.waitForTimeout(3500); // posthog sends in batches
    const views = events.filter((e) => e.event === '$pageview');
    const clicks = events.filter((e) => e.event === 'cta_clicked').map((e) => e.properties.cta);
    const urls = events.flatMap((e) => Object.entries(e.properties || {}).filter(([k, v]) => /url|referrer/i.test(k) && typeof v === 'string' && v.includes('tryvertex')).map(([, v]) => v));
    const store = await page.evaluate(() => ({ cookie: document.cookie, local: localStorage.length, session: sessionStorage.length }));
    ok(views.length === 1, `${p}: ${views.length} $pageview`);
    ok(JSON.stringify(clicks) === JSON.stringify(ctas), `${p}: ${clicks.length} cta_clicked for ${ctas.length} CTA clicks (${clicks.join(', ')})`);
    ok(urls.length > 0 && urls.every((u) => !/gclid|email|#/.test(u) && /utm_source=w04check/.test(u)), `${p}: URLs keep only utm_source (${[...new Set(urls)].join(' ')})`);
    ok(events.every((e) => !e.$set && !e.$set_once && !(e.properties || {}).$set), `${p}: no $set`);
    ok(!store.cookie && !store.local && !store.session, `${p}: nothing stored (${JSON.stringify(store)})`);
    ok(outside.length === 0, `${p}: no request left the machine${outside.length ? ` (${[...new Set(outside)].join(' ')})` : ''}`);
    await ctx.close();
  }
  await browser.close();
  console.log(fails ? `${fails} failed` : 'all passed');
  process.exit(fails ? 1 : 0);
})();
