// Layout check (W04, Part 6): on every page, at 320, 390, 768, 1024 and 1440 px, in Chromium and WebKit, with motion
// on (after scrolling the page through, so every heading has come in) and with reduced motion:
//   - text cut off: any element with its own text whose box runs past the screen's edge, unless an ancestor scrolls
//     or clips it on purpose (the marquee, the tab row);
//   - a single word alone on the last line of a heading (h1, h2, h3).
//
// NODE_PATH=<dir with playwright-core>/node_modules node scripts/checks/layout.cjs [base=http://localhost:4180]
//   [browsers=chromium,webkit] [widths=320,390,768,1024,1440] [pages=/,/product/,...]
const pw = require('playwright-core');

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const BASE = args.base || 'http://localhost:4180';
const BROWSERS = (args.browsers || 'chromium,webkit').split(',');
const WIDTHS = (args.widths || '320,390,768,1024,1440').split(',').map(Number);
const PAGES = (args.pages || '/,/product/,/manufacturing/,/security/,/company/').split(',');

function inspect() {
  const vw = document.documentElement.clientWidth;
  const out = { cut: [], widows: [] };
  const clipped = (el) => {
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (/(auto|scroll|hidden|clip)/.test(s.overflowX)) {
        const r = a.getBoundingClientRect();
        if (r.left >= -1 && r.right <= vw + 1) return true; // a box on screen that clips or scrolls its own content
      }
    }
    return false;
  };
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('.sr-only')) continue;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    if (!own) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if ((r.right > vw + 1 || r.left < -1) && !clipped(el)) out.cut.push(`${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 50)}" ${Math.round(r.left)}..${Math.round(r.right)} of ${vw}`);
  }
  for (const h of document.querySelectorAll('h1, h2, h3')) {
    const words = [];
    const walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest('.sr-only') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      for (const m of n.data.matchAll(/[^\s ]+/g)) {
        const range = document.createRange();
        range.setStart(n, m.index);
        range.setEnd(n, m.index + m[0].length);
        const rect = range.getClientRects()[0];
        const glued = words.length > 0 && /^[.,;:!?’”)]+$/.test(m[0]); // a "." in a text node of its own
        if (rect && rect.width) { if (glued) words[words.length - 1].w += m[0]; else words.push({ w: m[0], top: rect.top, h: rect.height }); }
      }
    }
    if (words.length < 3) continue;
    const lines = [];
    for (const w of words) {
      const line = lines.find((l) => Math.abs(l.top - w.top) < w.h * 0.5);
      if (line) line.words.push(w.w); else lines.push({ top: w.top, words: [w.w] });
    }
    lines.sort((a, b) => a.top - b.top);
    const last = lines[lines.length - 1];
    if (lines.length > 1 && last.words.length === 1) out.widows.push(`${h.tagName.toLowerCase()} "${h.textContent.trim().slice(0, 60)}": last line "${last.words[0]}"`);
  }
  return out;
}

(async () => {
  let problems = 0;
  for (const b of BROWSERS) {
    const browser = await pw[b].launch();
    for (const reduce of [false, true]) {
      for (const width of WIDTHS) {
        const ctx = await browser.newContext({ viewport: { width, height: width < 700 ? 844 : 900 }, reducedMotion: reduce ? 'reduce' : 'no-preference' });
        for (const p of PAGES) {
          const page = await ctx.newPage();
          await page.goto(BASE + p, { waitUntil: 'networkidle' });
          if (!reduce) {
            // scroll through so every heading has armed and come in, then come back up
            const h = await page.evaluate(() => document.documentElement.scrollHeight);
            for (let y = 0; y < h; y += 500) { await page.evaluate((t) => window.scrollTo(0, t), y); await page.waitForTimeout(120); }
            await page.waitForTimeout(1500);
          }
          const r = await page.evaluate(inspect);
          const tag = `${b}${reduce ? ' reduced' : ''} ${width} ${p}`;
          for (const c of r.cut) { problems++; console.log(`${tag} CUT ${c}`); }
          for (const w of r.widows) { problems++; console.log(`${tag} WIDOW ${w}`); }
          await page.close();
        }
        await ctx.close();
      }
    }
    await browser.close();
  }
  console.log(problems ? `${problems} problems` : 'no text cut off, no single-word last lines');
  process.exit(problems ? 1 : 0);
})();
