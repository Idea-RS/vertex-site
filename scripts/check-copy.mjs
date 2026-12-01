// The copy check (W04): every word docs/copy.md gives a page is on that page, word for word, and no "[" placeholder
// shows (an eyebrow's "[01]" aside). It reads the copy from docs/copy.md itself (not from src/content/), opens each page in Chromium against a
// running `vite preview`, opens both nav menus, every tab and every FAQ item, and reads document.body.innerText after
// each. Comparison ignores case (eyebrows and labels are set in capitals by CSS), runs of white space, and curly
// against straight quotes. It also checks each page's <title> and meta description against the copy's table.
//
// Usage: npm run build && npx vite preview --port 4174 --strictPort   (in another terminal), then
//        NODE_PATH=<dir with playwright-core>/node_modules node scripts/check-copy.mjs [http://localhost:4174]
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');
const BASE = process.argv[2] || 'http://localhost:4174';
const md = readFileSync(new URL('../docs/copy.md', import.meta.url), 'utf8');

// ---------- reading docs/copy.md ----------
const clean = (s) => s
  .replace(/`[^`]*`/g, '')            // link targets and code
  .replace(/\*\*|__/g, '')            // bold
  .replace(/(^|[\s(])_([^_]+)_/g, '$1$2') // italics
  .replace(/\s*→\s*$/, '')            // a link's arrow
  .replace(/\s+/g, ' ')
  .trim();
const stripParen = (s) => s.replace(/\s*\([^)]*\)\s*$/, '').trim();

/** level-2 sections, then level-3 sections inside each: { [h2]: { [h3]: lines[] } } */
function sections(text) {
  const out = {};
  let h2 = null;
  let h3 = '_';
  for (const line of text.split('\n')) {
    const m2 = line.match(/^## (.+)$/);
    const m3 = line.match(/^### (.+)$/);
    if (m2) { h2 = m2[1].trim(); h3 = '_'; out[h2] = { _: [] }; continue; }
    if (m3 && h2) { h3 = m3[1].trim(); out[h2][h3] = []; continue; }
    if (h2) out[h2][h3].push(line);
  }
  return out;
}

/** bullets with their continuation lines joined; numbered steps count as bullets */
function bullets(lines) {
  const out = [];
  for (const raw of lines) {
    const b = raw.match(/^(\s*)(?:-|\d+\.)\s+(.*)$/);
    if (b) out.push({ depth: b[1].length, text: b[2] });
    else if (/^\s{2,}\S/.test(raw) && out.length) out[out.length - 1].text += ` ${raw.trim()}`;
  }
  return out;
}

/** a markdown table's body rows, as arrays of cells */
const tableRows = (lines) => lines.filter((l) => /^\|/.test(l)).slice(2).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));

const LIST_KEYS = new Set(['Buttons', 'Where it answers', 'Example questions', 'Dark bar', 'Three beats', 'Category line', 'Row under the grid', 'Links', 'Button', 'Panel lines']);
const SLASH_KEYS = new Set(['Subline, as four short lines', 'Heading, one beat per line', 'Heading', 'Line under the headline']);
const PLAIN_KEYS = new Set(['Headline', 'Subline', 'Label', 'Then', 'Kicker', 'Line', 'Rollout heading', 'Rollout line', 'Footnote', 'Example prompt', 'Link', 'Brand line', 'Bottom line']);

/** the strings one level-3 section gives, plus the references it makes to other sections */
function strings(lines) {
  const want = [];
  const refs = [];
  const add = (s) => { const c = clean(s); if (c && !c.startsWith('[')) want.push(c); };
  for (const { text } of bullets(lines)) {
    if (/^\[/.test(text)) continue; // nothing in [brackets] ships
    const bold = text.match(/^\*\*(.+?)\*\*\s*(.*)$/);
    if (bold) { add(bold[1].replace(/^\d+\s+/, '')); if (bold[2]) add(bold[2]); continue; }
    const kv = text.match(/^([A-Z][^:]{0,40}):\s+(.*)$/);
    if (kv && kv[1] === 'Panels (as now)') {
      for (const p of kv[2].split(' · ')) { const [label, has] = p.split(/:\s+/); add(label); add(has); }
      continue;
    }
    if (kv && kv[1] === 'Browser clip') {
      const h = kv[2].match(/heading \*\*(.+?)\*\*/); const s = kv[2].match(/Subline:\s+(.*)$/);
      if (h) add(h[1]); if (s) add(s[1]);
      continue;
    }
    if (kv && kv[1] === 'Heading and subline') { refs.push('heading+subline'); continue; }
    if (kv && kv[1] === 'Six cards') { refs.push(`jobs:${kv[2]}`); continue; }
    if (kv && SLASH_KEYS.has(kv[1])) { for (const p of kv[2].split(' / ')) add(stripParen(p)); continue; }
    if (kv && LIST_KEYS.has(kv[1])) { for (const p of kv[2].split(' · ')) add(stripParen(p)); continue; }
    if (kv && PLAIN_KEYS.has(kv[1])) { const b = kv[2].match(/^\*\*(.+?)\*\*/); add(b ? b[1] : stripParen(kv[2])); continue; }
    if (kv && /^(Layers|Steps|Points|Four cells|Three cards)$/.test(kv[1])) continue;
    if (/^(Layers|Steps|Points|Four cells|Three cards.*):?$/.test(text)) continue;
    if (/^The three cards/.test(text)) { refs.push('security-cards'); continue; }
    if (/^(A row of|A grid of logo tiles|The logo grid)/.test(text)) continue;
    add(text);
  }
  // tables: every cell but the "Goes to" column
  const rows = tableRows(lines);
  for (const r of rows) r.forEach((c, i) => { if (!/^`/.test(c)) add(stripParen(c.replace(/\(wide card\)/, ''))); });
  // prose lines
  const prose = lines.filter((l) => l.trim() && !/^\s*(-|\d+\.|\|)/.test(l) && !/^\s{2,}/.test(l)).join(' ');
  const faq = prose.match(/FAQ items ([\d, and]+)/);
  if (faq) refs.push(`faq:${faq[1].match(/\d+/g).join(',')}`);
  if (/^As on home/.test(prose.trim())) refs.push('as-home');
  if (/^As on Product/.test(prose.trim())) refs.push('as-product');
  if (/^Heading \*\*/.test(prose.trim())) {
    for (const b of prose.matchAll(/\*\*(.+?)\*\*/g)) add(b[1].replace(/,$/, ''));
    if (/the subline from home/.test(prose)) refs.push('closing-sub');
  }
  if (/founder cards/.test(prose)) refs.push('founders');
  return { want, refs };
}

const S = sections(md);
const pageKey = (name) => Object.keys(S).find((k) => k.startsWith(name));
const FAQ = Object.fromEntries(bullets(S['FAQ items']._).map(({ text }, i) => {
  const m = text.match(/^\*\*(.+?)\*\*\s+(.*)$/);
  return [i + 1, [clean(m[1]), clean(m[2])]];
}));
const JOB_ROWS = tableRows(S[pageKey('Manufacturing')]['01 · The jobs (`#jobs`)']);
const SEC_CARDS = strings(S[pageKey('Security')]['01 · Control']).want.slice(1);

function resolve(page, h3, seen = new Set()) {
  const key = `${page}/${h3}`;
  if (seen.has(key)) return [];
  seen.add(key);
  const { want, refs } = strings(S[page][h3]);
  const out = [...want];
  const home = pageKey('Home');
  const product = pageKey('Product');
  for (const r of refs) {
    if (r.startsWith('faq:')) for (const n of r.slice(4).split(',')) out.push(...FAQ[n]);
    else if (r.startsWith('jobs:')) {
      const labels = r.slice(5).split(',').map((s) => s.replace(/\(.*?\)/g, '').replace(/[.\s]+$/, '').trim()).filter(Boolean);
      for (const row of JOB_ROWS) if (labels.includes(row[0].replace(/\(wide card\)/, '').trim())) out.push(...row.map((c) => clean(c.replace(/\(wide card\)/, ''))));
    } else if (r === 'security-cards') out.push(...SEC_CARDS);
    else if (r === 'as-home') {
      const name = h3.replace(/^\d+ · /, '').replace(/\s*\(.*$/, '');
      const twin = Object.keys(S[home]).find((k) => k.includes(name));
      out.push(...resolve(home, twin, seen));
    } else if (r === 'as-product') {
      const name = h3.replace(/^\d+ · /, '').replace(/\s*\(.*$/, '');
      const twin = Object.keys(S[product]).find((k) => k.replace(/^\d+ · /, '').startsWith(name));
      out.push(...resolve(product, twin, seen));
    } else if (r === 'heading+subline') {
      const twin = Object.keys(S[home]).find((k) => k.includes('company brain'));
      out.push(...strings(S[home][twin]).want.slice(0, 2));
    } else if (r === 'closing-sub') {
      const twin = Object.keys(S[home]).find((k) => k.startsWith('Closing'));
      out.push(strings(S[home][twin]).want[1]);
    } else if (r === 'founders') out.push('Shubh Patel', 'Raahil Desai');
  }
  return out;
}

const PAGES = [
  { name: 'Home', path: '/' },
  { name: 'Product', path: '/product/' },
  { name: 'Manufacturing', path: '/manufacturing/' },
  { name: 'Security', path: '/security/' },
  { name: 'Company', path: '/company/' },
];
const NAV = tableRows(S.Nav._).flatMap((r) => [clean(r[1]), clean(r[2])]);
const FOOTER = strings(S['Footer (every page)']._).want.filter((s) => !/^The painted/.test(s));
const TITLES = Object.fromEntries(tableRows(S['Titles and descriptions']._).map((r) => [r[0], { title: r[1], description: r[2] }]));

for (const p of PAGES) {
  const key = pageKey(p.name);
  p.want = [...new Set(Object.keys(S[key]).filter((h) => h !== '_').flatMap((h) => resolve(key, h)).concat(NAV, FOOTER))];
}

// ---------- checking the pages ----------
const norm = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/ /g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

const browser = await chromium.launch();
let failed = 0;
for (const p of PAGES) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(BASE + p.path, { waitUntil: 'networkidle' });
  const seen = [];
  const read = async () => seen.push(await page.evaluate(() => document.body.innerText));
  await read();
  for (const name of ['Product', 'Industries']) {
    await page.getByRole('button', { name, exact: true }).first().focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    await read();
    await page.keyboard.press('Escape');
  }
  for (const tab of await page.getByRole('tab').all()) { await tab.click(); await page.waitForTimeout(250); await read(); }
  for (const q of await page.locator('[data-slot=accordion-trigger]').all()) {
    if ((await q.getAttribute('data-state')) !== 'open') await q.click();
    await page.waitForTimeout(350);
    await read();
  }
  const text = norm(seen.join('\n'));
  const missing = p.want.filter((w) => !text.includes(norm(w)));
  // an eyebrow's number ("[01]") is the approved style; any other "[" is a placeholder that shipped
  const brackets = seen.some((t) => t.replace(/\[\d{2}\]/g, '').includes('['));
  const head = await page.evaluate(() => ({ title: document.title, description: document.querySelector('meta[name=description]')?.getAttribute('content') }));
  const t = TITLES[p.name];
  const headOk = norm(head.title) === norm(t.title) && norm(head.description) === norm(t.description);
  const ok = !missing.length && !brackets && headOk;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${p.path}: ${p.want.length - missing.length}/${p.want.length} strings found${brackets ? '; a "[" shows' : ''}${headOk ? '' : `; title/description differ (${JSON.stringify(head)})`}`);
  for (const m of missing) console.log(`  missing: ${m}`);
  await ctx.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
