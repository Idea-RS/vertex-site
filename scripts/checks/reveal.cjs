// Scroll-reveal check (W04, Part 6): for each of the four ScrollRevealLines blocks, three screenshots (before, halfway
// and done) and each line's colour at each step; the done colours must meet WCAG AA against --paper (4.5:1).
//
// NODE_PATH=<dir with playwright-core>/node_modules node scripts/checks/reveal.cjs <outdir> [base=http://localhost:4180]
//   [browser=chromium|webkit]
const fs = require('fs');
const path = require('path');
const pw = require('playwright-core');

const OUT = process.argv[2];
const args = Object.fromEntries(process.argv.slice(3).map((a) => a.split('=')));
const BASE = args.base || 'http://localhost:4180';
const BROWSER = args.browser || 'chromium';
const BLOCKS = [
  { name: 'home-problem', path: '/', text: 'The PO is in the ERP.' },
  { name: 'home-meet', path: '/', text: 'It remembers.' },
  { name: 'product-brain', path: '/product/', text: 'this supplier, that order,' },
  { name: 'security-details', path: '/security/', text: 'Email is data, never orders.' },
];

const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => m - n); return (y + 0.05) / (x + 0.05); };
const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
const PAPER = [0xee, 0xea, 0xe3];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await pw[BROWSER].launch();
  let fails = 0;
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    for (const blk of BLOCKS) {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      await page.goto(BASE + blk.path, { waitUntil: 'networkidle' });
      await page.waitForTimeout(600);
      // the block: the parent of the line holding the text
      const where = async () => page.evaluate((t) => {
        const line = [...document.querySelectorAll('span.block')].find((s) => s.textContent.startsWith(t));
        const block = line.parentElement;
        const r = block.getBoundingClientRect();
        return { top: r.top + scrollY, height: r.height, colors: [...block.children].map((c) => getComputedStyle(c).color) };
      }, blk.text);
      let b = await where();
      // scroll in steps up to just before the trigger (top at 85% of the screen), so the block arms as a reader's would
      for (let y = 0; y < b.top - h; y += 300) { await page.evaluate((t) => window.scrollTo(0, t), y); await page.waitForTimeout(60); }
      // progress runs from the block's top at 85% to its bottom at 40%: scrollY = top - 0.85h ... top + height - 0.4h
      const at = (p) => b.top - 0.85 * h + p * (b.height + 0.45 * h);
      const steps = { before: -0.08, halfway: 0.5, done: 1.05 };
      const seen = {};
      for (const [k, p] of Object.entries(steps)) {
        await page.evaluate((t) => window.scrollTo(0, t), at(p));
        await page.waitForTimeout(500);
        seen[k] = (await where()).colors;
        await page.screenshot({ path: path.join(OUT, `${blk.name}_${w}_${k}.jpg`), type: 'jpeg', quality: 75 });
      }
      const done = seen.done.map((c) => ratio(rgb(c), PAPER));
      const before = seen.before.map((c) => ratio(rgb(c), PAPER));
      const ok = done.every((r) => r >= 4.5) && before.every((r) => r < 2);
      if (!ok) fails++;
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${blk.name} ${w}: before ${seen.before.join(' ')} (${before.map((r) => r.toFixed(2)).join(', ')}:1); halfway ${seen.halfway.join(' ')}; done ${seen.done.join(' ')} (${done.map((r) => r.toFixed(2)).join(', ')}:1)`);
      await page.close();
    }
  }
  await browser.close();
  process.exit(fails ? 1 : 0);
})();
