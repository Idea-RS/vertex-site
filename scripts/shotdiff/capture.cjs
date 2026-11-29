// The homepage screenshot diff (W02): capture the approved build and this repo's preview the way
// vertex-site-reference/shots was made (start at the top, scroll 85% of the screen height per step, wait 900 ms,
// screenshot), with prefers-reduced-motion: reduce and the animated film grain hidden. See CLAUDE.md for how to run it.
// Usage: NODE_PATH=<dir with playwright-core>/node_modules node scripts/shotdiff/capture.cjs <outDir> approved=<url> mine=<url>
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright-core');

const out = process.argv[2];
const sites = process.argv.slice(3).map((a) => a.split('='));
const VIEWS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'phone', width: 390, height: 844 },
];
const GRAIN = '[class*="pointer-events-none fixed inset-0"]{display:none!important}';

(async () => {
  const browser = await chromium.launch();
  const report = {};
  for (const v of VIEWS) {
    for (const [label, url] of sites) {
      const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      await ctx.addInitScript((css) => {
        document.addEventListener('DOMContentLoaded', () => {
          const s = document.createElement('style');
          s.textContent = css;
          document.head.appendChild(s);
        });
      }, GRAIN);
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
      page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(900);
      const dir = path.join(out, label);
      fs.mkdirSync(dir, { recursive: true });
      let i = 0;
      const heights = [];
      for (;;) {
        const y = Math.round(i * 0.85 * v.height);
        await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
        await page.waitForTimeout(900);
        const st = await page.evaluate(() => ({ y: window.scrollY, h: document.documentElement.scrollHeight, ih: window.innerHeight }));
        heights.push(st.h);
        await page.screenshot({ path: path.join(dir, `${v.name}_${String(i).padStart(2, '0')}.png`) });
        if (st.y + st.ih >= st.h - 1) break;
        i++;
        if (i > 60) break;
      }
      report[`${label}/${v.name}`] = { shots: i + 1, scrollHeight: [...new Set(heights)], errors };
      await ctx.close();
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(out, 'capture.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
})().catch((e) => { console.error(e); process.exit(1); });
