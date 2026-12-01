// Layout check (W04, Part 6): on every page, at 320, 390, 768, 1024 and 1440 px, in Chromium and WebKit, with motion
// on (after scrolling the page through, so every heading has come in) and with reduced motion:
//   - text cut off: any element with its own text whose box runs past the screen's edge, unless an ancestor scrolls
//     or clips it on purpose (the marquee, the tab row);
//   - a single word alone on the last line of a heading (h1, h2, h3).
// Then the page rules (W04), each page scrolled top to bottom in steps of 60% of the screen, at the screens below,
// motion on and off:
//   - nav: nothing sits under the nav. At each step every piece of text (its text's own box) and every 3D layer (the
//     layer stack's plates) that is visible and overlaps the nav's pill is noted; it fails when one is under the nav
//     with the page at its top, or stays under it while the page scrolls (it moved less than half the scroll: pinned,
//     sticky or held). Text scrolling past under a fixed nav is how a fixed nav works and passes.
//   - paintings: never two in a row. Between one painting band's solid part and the next one's there must be text or
//     a control. (A band's solid part: where its fade mask is at least half opaque, MASK_SOLID below.)
//   - empty: no stretch of the page taller than 40% of the screen with nothing in it. Something is text, a control,
//     an image, an svg or canvas, a clip panel ([data-clip]), a 3D layer, a dark filled block (the closing panels) or a
//     painting's solid part; a painting's faded edges and bare paper are
//     empty. The pinned scroll of "How it works" ([data-pin]) doesn't count.
//   - art: text over a painting reads at 4.5:1 or better against the pixels behind it (axe can't see images). At each
//     step, text in view that overlaps a painting (not decorative, aria-hidden text) is made transparent, the screen is captured, and its colour is
//     compared with every pixel under its box; the 5th-percentile pixel must clear 4.5:1.
// Then two rules for single places (W05), motion on (after the hero has finished coming in) and off:
//   - first: home's first screen, at 1440x900, 1280x720, 1024x768 and 390x844. The principle line ([data-principle],
//     a <p> under the page's only <h1>) is whole on the screen, fully opaque, with the page at its top; at 1440x900 and
//     1280x720 the hero's buttons are too.
//   - company: Company's founder cards over the hero painting, measured at rest, scrolled to where the cards first come
//     fully into view (the painting drifts while scrolling). At 1440x900, 1280x720, 1920x1080 and 1024x768: at least
//     half of each card's height over the painting's solid part, and at most 40% of the screen of bare art between the
//     painting's top (or the screen's) and the founders' eyebrow above the cards. At 390x844 the first card starts on
//     the painting's solid part.
//
// NODE_PATH=<dir with playwright-core and pngjs>/node_modules node scripts/checks/layout.cjs
//   [base=http://localhost:4180] [browsers=chromium,webkit] [widths=320,390,768,1024,1440] [pages=/,/product/,...]
//   [checks=text,nav,paintings,empty,art,first,company] [sizes=1440x786,1366x768,1280x720,1024x768,1440x900,1920x1080,1440x640,390x844]
const pw = require('playwright-core');

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const BASE = args.base || 'http://localhost:4180';
const BROWSERS = (args.browsers || 'chromium,webkit').split(',');
const WIDTHS = (args.widths || '320,390,768,1024,1440').split(',').map(Number);
const PAGES = (args.pages || '/,/product/,/manufacturing/,/security/,/company/').split(',');
const CHECKS = (args.checks || 'text,nav,paintings,empty,art,first,company').split(',');
const PAGE_RULES = ['nav', 'paintings', 'empty', 'art'].filter((c) => CHECKS.includes(c));
const SIZES = (args.sizes || '1440x786,1366x768,1280x720,1024x768,1440x900,1920x1080,1440x640,390x844').split(',').map((s) => s.split('x').map(Number));
// where each fade mask (public/art) is at least half opaque, as fractions of the band's height
const MASK_SOLID = { '/art/mask-tb.png': [0.15, 0.85], '/art/mask-tb2.png': [0.10, 0.82], '/art/mask-tb3.png': [0.08, 0.91] };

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

// What overlaps the nav's pill right now: { id, top, what } for each visible text box or 3D layer.
function underNav() {
  const ids = window.__navIds || (window.__navIds = new WeakMap());
  let next = window.__navNext || 1;
  const id = (el) => { if (!ids.has(el)) ids.set(el, next++); window.__navNext = next; return ids.get(el); };
  const nav = document.querySelector('header .pillbar').getBoundingClientRect();
  const over = (r) => r.width > 0 && r.height > 0 && r.bottom > nav.top + 1 && r.top < nav.bottom - 1 && r.right > nav.left + 1 && r.left < nav.right - 1;
  const seen = (el) => {
    let o = 1;
    for (let a = el; a && a !== document.documentElement; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.display === 'none' || s.visibility === 'hidden') return false;
      o *= +s.opacity;
    }
    return o > 0.05;
  };
  const hits = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('header, .sr-only, [role="dialog"]')) continue;
    const layer = /matrix3d/.test(getComputedStyle(el).transform) && el.offsetWidth > 40;
    let box = null;
    if (layer) box = el.getBoundingClientRect();
    else {
      for (const n of el.childNodes) {
        if (n.nodeType !== 3 || !n.data.trim()) continue;
        const range = document.createRange(); range.selectNodeContents(n);
        const r = range.getBoundingClientRect();
        if (over(r)) { box = r; break; }
      }
    }
    if (!box || !over(box) || !seen(el)) continue;
    hits.push({ id: id(el), top: box.top, what: layer ? `layer "${el.textContent.trim().slice(0, 30)}"` : `${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 40)}"` });
  }
  return hits;
}

// The page's layout in page coordinates: paintings (their solid part), and everything that counts as something.
function layoutMap(MASK_SOLID) {
  const sy = window.scrollY;
  const shown = (el) => {
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.display === 'none' || s.visibility === 'hidden' || s.position === 'fixed') return false;
    }
    return !el.closest('.sr-only, header, [role="dialog"]');
  };
  const paintings = [...document.querySelectorAll('[data-painting]')].map((d) => {
    const r = d.getBoundingClientRect();
    const [a, b] = MASK_SOLID[d.dataset.painting] || [0, 1];
    return { top: r.top + sy, bottom: r.bottom + sy, solidTop: r.top + sy + a * r.height, solidBottom: r.top + sy + b * r.height, src: d.querySelector('img')?.getAttribute('src') };
  }).sort((x, y) => x.top - y.top);
  const text = []; const things = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (!shown(el) || el.closest('[data-painting]')) continue;
    const control = el.matches('a[href], button, input, select, textarea, [role="button"]');
    const art = el.matches('img, svg, canvas, video, [data-clip]') || /matrix3d/.test(getComputedStyle(el).transform);
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    let r = null;
    if (own) { const g = document.createRange(); g.selectNodeContents(el); r = g.getBoundingClientRect(); }
    else if (control || art) r = el.getBoundingClientRect();
    if (!r || !r.width || !r.height) continue;
    const box = [r.top + sy, r.bottom + sy];
    if (own || control) text.push(box);
    things.push(box);
  }
  // a filled block (the dark closing panels) is something too, padding and all
  for (const el of document.body.querySelectorAll('section *')) {
    if (!shown(el)) continue;
    const bg = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (!bg || (bg.length > 3 && bg[3] < 0.9) || bg[0] + bg[1] + bg[2] > 3 * 160) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 200 && r.height > 60) things.push([r.top + sy, r.bottom + sy]);
  }
  for (const p of paintings) things.push([p.solidTop, p.solidBottom]);
  for (const pin of document.querySelectorAll('[data-pin]')) { const r = pin.getBoundingClientRect(); things.push([r.top + sy, r.bottom + sy]); }
  return { paintings, text, things, height: document.documentElement.scrollHeight, vh: innerHeight };
}

function paintingsInARow(m) {
  const out = [];
  for (let k = 1; k < m.paintings.length; k++) {
    const a = m.paintings[k - 1]; const b = m.paintings[k];
    if (b.top >= a.bottom + 4000) continue;
    const between = m.text.some(([t, bt]) => bt > a.solidBottom && t < b.solidTop);
    if (!between) out.push(`${a.src} (${Math.round(a.top)}..${Math.round(a.bottom)}) then ${b.src} (${Math.round(b.top)}..${Math.round(b.bottom)}) with nothing between`);
  }
  return out;
}

function emptyStretches(m) {
  const out = [];
  const boxes = m.things.slice().sort((x, y) => x[0] - y[0]);
  let end = 0;
  for (const [t, bt] of boxes) {
    if (t - end > m.vh * 0.4) out.push(`${Math.round(end)}..${Math.round(t)} (${Math.round(t - end)} px, ${Math.round(((t - end) / m.vh) * 100)}% of the screen)`);
    end = Math.max(end, bt);
  }
  if (m.height - end > m.vh * 0.4) out.push(`${Math.round(end)}..${m.height} at the foot`);
  return out;
}

// Text in view (below the nav) that overlaps a painting: its box, colour and a short label. Marks them for hiding.
function textOverArt() {
  const navB = document.querySelector('header .pillbar')?.getBoundingClientRect().bottom ?? 64;
  const arts = [...document.querySelectorAll('[data-painting]')].map((d) => d.getBoundingClientRect());
  const out = [];
  let k = 0;
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('header, .sr-only, [data-painting], [aria-hidden="true"]')) continue; // decorative text isn't read
    for (const n of el.childNodes) {
      if (n.nodeType !== 3 || !n.data.trim()) continue;
      const g = document.createRange(); g.selectNodeContents(n);
      for (const r of g.getClientRects()) {
        if (r.width < 2 || r.top < navB + 2 || r.bottom > innerHeight - 2) continue;
        if (!arts.some((a) => r.left < a.right && r.right > a.left && r.top < a.bottom && r.bottom > a.top)) continue;
        let o = 1; let hidden = false;
        for (let a = el; a && a !== document.documentElement; a = a.parentElement) { const s = getComputedStyle(a); if (s.visibility === 'hidden' || s.display === 'none') hidden = true; o *= +s.opacity; }
        if (hidden || o < 0.95) continue;
        el.setAttribute('data-art-text', '');
        out.push({ x: r.left, y: r.top, w: r.width, h: r.height, color: getComputedStyle(el).color, what: `${el.tagName.toLowerCase()} "${n.data.trim().slice(0, 36)}"`, k: k++ });
      }
    }
  }
  return out;
}

function contrastOf(png, t) {
  const lum = (r, g, b) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const m = t.color.match(/[\d.]+/g).map(Number); const alpha = m.length > 3 ? m[3] : 1;
  const ratios = [];
  const scale = png.width / t.vw;
  for (let y = Math.floor(t.y * scale); y < Math.ceil((t.y + t.h) * scale); y++) {
    for (let x = Math.floor(t.x * scale); x < Math.ceil((t.x + t.w) * scale); x++) {
      if (x < 0 || y < 0 || x >= png.width || y >= png.height) continue;
      const i = (y * png.width + x) * 4;
      const br = png.data[i], bg = png.data[i + 1], bb = png.data[i + 2];
      const tl = lum(alpha * m[0] + (1 - alpha) * br, alpha * m[1] + (1 - alpha) * bg, alpha * m[2] + (1 - alpha) * bb);
      const bl = lum(br, bg, bb);
      ratios.push((Math.max(tl, bl) + 0.05) / (Math.min(tl, bl) + 0.05));
    }
  }
  ratios.sort((a, b) => a - b);
  return ratios.length ? ratios[Math.floor(ratios.length * 0.05)] : 21;
}

async function pageRules(browser, b) {
  let problems = 0;
  const PNG = PAGE_RULES.includes('art') ? require('pngjs').PNG : null;
  for (const reduce of [false, true]) {
    for (const [width, height] of SIZES) {
      const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: reduce ? 'reduce' : 'no-preference' });
      const fails = []; let worst = null;
      for (const p of PAGES) {
        const page = await ctx.newPage();
        await page.goto(BASE + p, { waitUntil: 'networkidle' });
        await page.waitForTimeout(400);
        const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
        let prev = null; let prevY = 0; const found = new Map();
        for (let y = 0; ; y = Math.min(end, y + Math.round(height * 0.6))) {
          await page.evaluate((t) => window.scrollTo({ top: t, behavior: 'instant' }), y); // instant: html's smooth scrolling would leave it mid-way
          await page.waitForTimeout(220);
          const sy = await page.evaluate(() => scrollY);
          if (PAGE_RULES.includes('nav')) {
            const hits = await page.evaluate(underNav);
            for (const h of hits) {
              const before = prev && prev.get(h.id);
              const held = before !== undefined && Math.abs(h.top - before) < (sy - prevY) / 2;
              if (sy === 0 || held) {
                const k = `${p} ${h.what}`;
                if (!found.has(k)) found.set(k, `UNDER NAV ${p} at ${sy} px ${sy === 0 ? 'at the top' : 'held'}: ${h.what} (top ${Math.round(h.top)})`);
              }
            }
            prev = new Map(hits.map((h) => [h.id, h.top])); prevY = sy;
          }
          if (PNG) {
            await page.waitForTimeout(500); // the painting's drift and any entrance have settled
            const texts = await page.evaluate(textOverArt);
            if (texts.length) {
              // through the CSSOM: the site's CSP blocks an injected <style>; the grain overlay is hidden too, so the
              // pixels are the painting and the page, not the film grain over them
              await page.evaluate(() => {
                document.querySelectorAll('[data-art-text]').forEach((e) => { e.style.setProperty('color', 'transparent', 'important'); e.style.setProperty('-webkit-text-fill-color', 'transparent', 'important'); });
                document.querySelectorAll('canvas').forEach((c) => { const g = c.parentElement; if (getComputedStyle(g).position === 'fixed') { g.dataset.artGrain = ''; g.style.visibility = 'hidden'; } });
              });
              await page.waitForTimeout(80);
              const png = PNG.sync.read(await page.screenshot());
              await page.evaluate(() => {
                document.querySelectorAll('[data-art-text]').forEach((e) => { e.style.removeProperty('color'); e.style.removeProperty('-webkit-text-fill-color'); e.removeAttribute('data-art-text'); });
                document.querySelectorAll('[data-art-grain]').forEach((c) => { c.style.visibility = ''; c.removeAttribute('data-art-grain'); });
              });
              for (const t of texts) {
                const c = contrastOf(png, { ...t, vw: width });
                const k = `${p} ${t.what}`;
                if (!worst || c < worst.c) worst = { c, what: `${p} ${t.what}` };
                if (c < 4.5 && !found.has(k)) found.set(k, `TEXT OVER ART ${p} at ${sy} px: ${t.what} ${c.toFixed(2)}:1`);
              }
            }
          }
          if (y >= end) break;
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(200);
        const m = await page.evaluate(layoutMap, MASK_SOLID);
        if (PAGE_RULES.includes('paintings')) for (const f of paintingsInARow(m)) found.set(`pp ${f}`, `TWO PAINTINGS ${p}: ${f}`);
        if (PAGE_RULES.includes('empty')) for (const f of emptyStretches(m)) found.set(`e ${f}`, `EMPTY ${p}: ${f}`);
        fails.push(...found.values());
        await page.close();
      }
      await ctx.close();
      const tag = `${b}${reduce ? ' reduced' : ''} ${width}x${height}`;
      if (fails.length) { problems += fails.length; for (const f of fails) console.log(`${tag} ${f}`); }
      else console.log(`${tag} pass: ${PAGE_RULES.join(', ')} (${PAGES.length} pages)${worst ? `; text over art at ${worst.c.toFixed(1)}:1 or better (lowest: ${worst.what})` : ''}`);
    }
  }
  return problems;
}

/** W05: home's first screen and Company's cards over the painting (see the top of this file) */
async function placeRules(browser, b) {
  let problems = 0;
  const say = (ok, msg) => { if (!ok) problems++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); };
  for (const reduce of [false, true]) {
    const tag = `${b}${reduce ? ' reduced' : ''}`;
    if (CHECKS.includes('first')) for (const [w, h] of [[1440, 900], [1280, 720], [1024, 768], [390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduce ? 'reduce' : 'no-preference' });
      const page = await ctx.newPage();
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(reduce ? 600 : 4500); // the headline's words, then the line, have landed
      const m = await page.evaluate(() => {
        const p = document.querySelector('#top [data-principle]');
        const r = p.getBoundingClientRect();
        const lines = [...p.children].map((c) => +getComputedStyle(c).opacity);
        const btns = [...document.querySelectorAll('#top .btn')].map((x) => x.getBoundingClientRect().bottom);
        return { tag: p.tagName, h1s: document.querySelectorAll('h1').length, top: r.top, bottom: r.bottom, opacity: Math.min(+getComputedStyle(p).opacity, ...lines), btns: Math.max(...btns), y: scrollY };
      });
      const lineOk = m.tag === 'P' && m.h1s === 1 && m.y === 0 && m.top >= 0 && m.bottom <= h && m.opacity === 1;
      const btnOk = !(w >= 1280) || m.btns <= h;
      say(lineOk && btnOk, `${tag} ${w}x${h} first screen: principle line ${Math.round(m.top)}-${Math.round(m.bottom)} px of ${h}, opacity ${m.opacity}${w >= 1280 ? `, buttons end ${Math.round(m.btns)}` : ''}${m.tag !== 'P' || m.h1s !== 1 ? ` (${m.tag}, ${m.h1s} h1)` : ''}`);
      await ctx.close();
    }
    if (CHECKS.includes('company')) for (const [w, h] of [[1440, 900], [1280, 720], [1920, 1080], [1024, 768], [390, 844]]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduce ? 'reduce' : 'no-preference' });
      const page = await ctx.newPage();
      await page.goto(BASE + '/company/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      // where the cards first come fully into view (on phones, the first card), twice: the cards rise into place
      for (let i = 0; i < 2; i++) {
        await page.evaluate((phone) => {
          const cards = [...document.querySelectorAll('main article')].slice(0, phone ? 1 : 2);
          const bottom = Math.max(...cards.map((c) => c.getBoundingClientRect().bottom)) + scrollY;
          window.scrollTo({ top: Math.max(0, Math.ceil(bottom - innerHeight)), behavior: 'instant' });
        }, w < 768);
        await page.waitForTimeout(1600);
      }
      const m = await page.evaluate((solid) => {
        const band = document.querySelector('#top [data-painting]');
        const r = band.getBoundingClientRect();
        const [a, z] = solid[band.dataset.painting] || [0.15, 0.85];
        const s0 = r.top + a * r.height, s1 = r.top + z * r.height;
        const cards = [...document.querySelectorAll('main article')].map((c) => c.getBoundingClientRect());
        const eyebrow = band.closest('section').nextElementSibling.querySelector('[data-eyebrow]').getBoundingClientRect();
        return { band: [r.top, r.bottom], solid: [s0, s1], cards: cards.map((c) => [c.top, c.bottom]), over: cards.map((c) => Math.max(0, Math.min(c.bottom, s1) - Math.max(c.top, s0)) / c.height), bare: eyebrow.top - Math.max(0, r.top), share: (cards[0].top - r.top) / r.height };
      }, MASK_SOLID);
      if (w >= 768) {
        const ok = m.over.every((o) => o >= 0.5) && m.bare <= 0.4 * h;
        say(ok, `${tag} ${w}x${h} company: cards' tops at ${(m.share * 100).toFixed(0)}% of the painting; over its solid part ${m.over.map((o) => `${Math.round(o * 100)}%`).join(', ')} of each card; bare art above them ${Math.round(m.bare)} px (${Math.round((m.bare / h) * 100)}% of the screen)`);
      } else {
        const ok = m.cards[0][0] >= m.solid[0] && m.cards[0][0] < m.solid[1];
        say(ok, `${tag} ${w}x${h} company: first card starts at ${(m.share * 100).toFixed(0)}% of the painting (solid part ends at ${Math.round(m.solid[1] - m.band[0])} of ${Math.round(m.band[1] - m.band[0])} px)`);
      }
      await ctx.close();
    }
  }
  return problems;
}

(async () => {
  let problems = 0;
  for (const b of BROWSERS.filter(() => CHECKS.includes('first') || CHECKS.includes('company'))) {
    const browser = await pw[b].launch();
    problems += await placeRules(browser, b);
    await browser.close();
  }
  for (const b of BROWSERS.filter(() => PAGE_RULES.length)) {
    const browser = await pw[b].launch();
    problems += await pageRules(browser, b);
    await browser.close();
  }
  for (const b of BROWSERS.filter(() => CHECKS.includes('text'))) {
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
  console.log(problems ? `${problems} problems` : `no problems (${CHECKS.join(', ')})`);
  process.exit(problems ? 1 : 0);
})();
