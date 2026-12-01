// Makes the site's favicon set and Open Graph card from the real Vertex logo (W03).
//
// The logo's shapes come from the logo file itself (default: ../Startup-IDEA/Vertex-logos/vertex_avatar_logo.svg, the
// same 10 shapes as Vertex_D9.svg, in the avatar's #111111 and #f15a29): the first four shapes are the mark, the other
// six the letters of the VERTEX wordmark. Chromium (playwright-core) measures and renders them; the headline uses the site's own
// Geist font file (public/fonts/geist.woff2) and the hero's type settings.
//
// Writes into public/: icon.svg (the mark; white instead of #111111 in dark mode), favicon.ico (16, 32 and 48 px PNGs),
// apple-touch-icon.png (180 px, the mark on white, as the avatar), og-w05.png (1200 x 630: the logo, the home headline
// and under it the principle line, W05). Sites cache the share card by URL, so a new card gets a new name (the five
// heads' og:image point at it).
//
// Usage: NODE_PATH=<dir with playwright-core>/node_modules node scripts/brand/render.cjs [logo.svg]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');

const ROOT = path.resolve(__dirname, '../..');
const PUB = path.join(ROOT, 'public');
const LOGO = process.argv[2] || path.resolve(ROOT, '../Startup-IDEA/Vertex-logos/vertex_avatar_logo.svg');

// The home headline, as in src/content/sections.ts (HEROES.home), one string per line; {braces} mark the words in the
// light shade (--ink-light, #8a847b), as "lights-out" is on the page
const HEADLINE = ['The back office,', 'running {lights-out}.'];
// the principle line under it (HEROES.home.principle), smaller and lighter, one sentence per line
const PRINCIPLE = ['Autonomy for the work.', 'Augmentation for the person.'];
const CARD = 'og-w05.png';
const LIGHT = '#8a847b';

const svg = fs.readFileSync(LOGO, 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/, '');
const colours = Object.fromEntries([...svg.matchAll(/\.(cls-\d)\{fill:(#[0-9a-fA-F]{3,6});\}/g)].map((m) => [m[1], m[2]]));
const shapes = [...svg.matchAll(/<(polygon|path)\b([^>]*)>/g)].map((m) => {
  const cls = m[2].match(/\bclass="(cls-\d)"/)?.[1];
  const [, attr, v] = m[2].match(/\s(points|d)="([^"]+)"/) || [];
  return { tag: m[1], cls, attr, v };
});
if (shapes.length !== 10 || shapes.some((s) => !s.cls || !s.v)) throw new Error(`expected the logo's 10 shapes, found ${shapes.length}`);
const INK = colours['cls-1'];
const ORANGE = colours['cls-2'];
const MARK = shapes.slice(0, 4);
const WORD = shapes.slice(4);
const el = (s, fill) => `<${s.tag} ${s.attr}="${s.v}" fill="${fill(s)}"/>`;
const markInk = (s) => (s.cls === 'cls-1' ? INK : ORANGE);
const wordInk = () => INK;

function ico(pngs) {
  // ICO with PNG entries (read by every current browser and by Windows since Vista)
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, data }, i) => {
    const o = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, o); head.writeUInt8(size >= 256 ? 0 : size, o + 1);
    head.writeUInt8(0, o + 2); head.writeUInt8(0, o + 3);
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(data.length, o + 8); head.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.data)]);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

  // tight boxes of the mark and the wordmark, in the logo's own units
  await page.setContent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><g id="m">${MARK.map((s) => el(s, markInk)).join('')}</g><g id="w">${WORD.map((s) => el(s, wordInk)).join('')}</g></svg>`);
  const box = await page.evaluate(() => Object.fromEntries(['m', 'w'].map((id) => { const b = document.getElementById(id).getBBox(); return [id, { x: b.x, y: b.y, w: b.width, h: b.height }]; })));
  const r = (n) => Math.round(n * 100) / 100;

  // icon.svg: the mark in a square, 6% clear space around its longer side
  const side = Math.max(box.m.w, box.m.h) * 1.12;
  const cx = box.m.x + box.m.w / 2, cy = box.m.y + box.m.h / 2;
  const iconBox = `${r(cx - side / 2)} ${r(cy - side / 2)} ${r(side)} ${r(side)}`;
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${iconBox}"><style>.i{fill:${INK}}.o{fill:${ORANGE}}@media (prefers-color-scheme:dark){.i{fill:#ffffff}}</style>${MARK.map((s) => `<${s.tag} class="${s.cls === 'cls-1' ? 'i' : 'o'}" ${s.attr}="${s.v}"/>`).join('')}</svg>\n`;
  fs.writeFileSync(path.join(PUB, 'icon.svg'), icon);

  // favicon.ico from the light-mode mark, transparent around it
  const markOnly = (size, bg, scale) => `<!doctype html><html><body style="margin:0;width:${size}px;height:${size}px;background:${bg};display:grid;place-items:center"><svg xmlns="http://www.w3.org/2000/svg" viewBox="${iconBox}" width="${size * scale}" height="${size * scale}">${MARK.map((s) => el(s, markInk)).join('')}</svg></body></html>`;
  const pngs = [];
  for (const size of [16, 32, 48]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(markOnly(size, 'transparent', 1));
    pngs.push({ size, data: await page.screenshot({ omitBackground: true }) });
  }
  fs.writeFileSync(path.join(PUB, 'favicon.ico'), ico(pngs));

  // apple-touch-icon.png: the mark on white at the avatar's proportion (vertex_avatar.png: the mark is ~56% of the square)
  await page.setViewportSize({ width: 180, height: 180 });
  await page.setContent(markOnly(180, '#ffffff', 0.62));
  fs.writeFileSync(path.join(PUB, 'apple-touch-icon.png'), await page.screenshot());

  // the share card: paper, the site's column rules, the logo (mark and wordmark as in the nav), the home headline and
  // the principle line
  const font = (f) => fs.readFileSync(path.join(PUB, 'fonts', f)).toString('base64');
  const markH = 60, wordH = 26;
  const card = `<!doctype html><html><head><style>
    @font-face { font-family: Geist; src: url(data:font/woff2;base64,${font('geist.woff2')}) format('woff2'); font-weight: 100 900; }
    html, body { margin: 0; }
    body { width: 1200px; height: 630px; background: #eeeae3; position: relative; overflow: hidden; font-family: Geist, sans-serif; -webkit-font-smoothing: antialiased; }
    .rules { position: absolute; inset: 0 72px; display: grid; grid-template-columns: repeat(6, 1fr); }
    .rules i { border-left: 1px solid rgba(20, 18, 16, 0.075); }
    .rules i:last-child { border-right: 1px solid rgba(20, 18, 16, 0.075); }
    .logo { position: absolute; left: 72px; top: 68px; display: flex; align-items: center; gap: 22px; }
    .logo svg { display: block; }
    .text { position: absolute; left: 72px; right: 72px; bottom: 64px; }
    h1 { margin: 0; font-weight: 400; font-size: 76px; line-height: 0.96; letter-spacing: -0.045em; color: #141210; }
    h1 > span, p > span { display: block; white-space: nowrap; width: max-content; }
    h1 .lo { color: ${LIGHT}; }
    p { margin: 28px 0 0; font-weight: 300; font-size: 38px; line-height: 1.12; letter-spacing: -0.03em; color: #141210; }
  </style></head><body>
    <div class="rules"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="logo">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(box.m.x)} ${r(box.m.y)} ${r(box.m.w)} ${r(box.m.h)}" height="${markH}" width="${r((markH * box.m.w) / box.m.h)}">${MARK.map((s) => el(s, markInk)).join('')}</svg>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(box.w.x)} ${r(box.w.y)} ${r(box.w.w)} ${r(box.w.h)}" height="${wordH}" width="${r((wordH * box.w.w) / box.w.h)}">${WORD.map((s) => el(s, wordInk)).join('')}</svg>
    </div>
    <div class="text">
      <h1>${HEADLINE.map((l) => `<span>${l.replace(/\{(.+?)\}/g, '<span class="lo">$1</span>')}</span>`).join('')}</h1>
      <p>${PRINCIPLE.map((l) => `<span>${l}</span>`).join('')}</p>
    </div>
  </body></html>`;
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(card);
  await page.evaluate(() => document.fonts.ready);
  // each line stays on one line (the headline at 76 px as in W03, the principle line at 38), and the block clears the logo
  const fit = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    const spans = [...document.querySelectorAll('.text span')];
    const room = h1.clientWidth;
    const widest = Math.ceil(Math.max(...spans.map((s) => s.getBoundingClientRect().width)));
    const top = document.querySelector('.text').getBoundingClientRect().top;
    const logo = document.querySelector('.logo').getBoundingClientRect().bottom;
    return { room, widest, top: Math.round(top), logo: Math.round(logo), geist: document.fonts.check('76px Geist') };
  });
  if (!fit.geist || fit.widest > fit.room || fit.top < fit.logo + 40) throw new Error(`the card's text does not fit: ${JSON.stringify(fit)}`);
  console.log('text', fit);
  fs.writeFileSync(path.join(PUB, CARD), await page.screenshot());

  await browser.close();
  for (const f of ['icon.svg', 'favicon.ico', 'apple-touch-icon.png', CARD]) console.log(f, fs.statSync(path.join(PUB, f)).size, 'bytes');
  console.log('mark box', box.m, 'wordmark box', box.w, 'colours', INK, ORANGE);
})().catch((e) => { console.error(e); process.exit(1); });
