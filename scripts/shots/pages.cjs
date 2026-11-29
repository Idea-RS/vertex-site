// Screenshots of every page, top to bottom (W04, Part 6): 1440x900 and 390x844, scrolling 85% of the screen per step
// and waiting 900 ms. Logs console errors and failed or 4xx/5xx requests for each page.
//
// NODE_PATH=<dir with playwright-core>/node_modules node scripts/shots/pages.cjs <outdir> [base=http://localhost:4174]
//   [browser=chromium|webkit] [reduce=1] [pages=/,/product/] [sizes=desktop,phone]
const fs = require('fs');
const path = require('path');
const pw = require('playwright-core');

const args = Object.fromEntries(process.argv.slice(3).map((a) => a.split('=')));
const OUT = process.argv[2];
const BASE = args.base || 'http://localhost:4174';
const BROWSER = args.browser || 'chromium';
const REDUCE = args.reduce === '1';
const PAGES = (args.pages || '/,/product/,/manufacturing/,/security/,/company/').split(',');
const SIZES = { desktop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
const WANT = (args.sizes || 'desktop,phone').split(',');
const slug = (p) => (p === '/' ? 'home' : p.replace(/\//g, ''));

(async () => {
  const browser = await pw[BROWSER].launch();
  const problems = [];
  for (const size of WANT) {
    for (const p of PAGES) {
      const ctx = await browser.newContext({ viewport: SIZES[size], deviceScaleFactor: 1, reducedMotion: REDUCE ? 'reduce' : 'no-preference', isMobile: false });
      const page = await ctx.newPage();
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push(`${size} ${p} console.${m.type()}: ${m.text()}`); });
      page.on('pageerror', (e) => problems.push(`${size} ${p} pageerror: ${e.message}`));
      page.on('requestfailed', (r) => problems.push(`${size} ${p} failed: ${r.url()} ${r.failure()?.errorText}`));
      page.on('response', (r) => { if (r.status() >= 400) problems.push(`${size} ${p} ${r.status()}: ${r.url()}`); });
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      await page.waitForTimeout(1500);
      const dir = path.join(OUT, `${BROWSER}${REDUCE ? '-reduced' : ''}`, slug(p));
      fs.mkdirSync(dir, { recursive: true });
      const vh = SIZES[size].height;
      let y = 0;
      let i = 0;
      for (;;) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
        await page.waitForTimeout(900);
        await page.screenshot({ path: path.join(dir, `${size}_${String(i).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 70 });
        const max = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
        if (y >= max) break;
        y = Math.min(max, y + Math.round(vh * 0.85));
        i++;
      }
      console.log(`${BROWSER}${REDUCE ? ' reduced' : ''} ${size} ${p}: ${i + 1} shots`);
      await ctx.close();
    }
  }
  await browser.close();
  console.log(problems.length ? `PROBLEMS\n${problems.join('\n')}` : 'no console errors, no failed requests');
})();
