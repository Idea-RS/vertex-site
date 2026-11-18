import { readFileSync } from 'node:fs';
import { C, kick, hero, ctas, closing, esc } from '../layout.mjs';

const ROOT = new URL('../../public/samples/', import.meta.url);
const check = (k) => JSON.parse(readFileSync(new URL(`${k}/check.json`, ROOT), 'utf8'));

const SAMPLES = [
  {
    k: 'engine', name: 'Four-stroke engine', cls: 'nr', meta: 'High effort · 45 min', source: 'Our own drawing',
    sheet: '/samples/engine/sheet.webp', w: 2400, h: 1691,
    lede: 'Needs review: 78 of 82 stated dimensions match the drawing. FLIP couldn&#8217;t find 4 on the model, so it asks for a person&#8217;s eye instead of saying Verified.',
    alt: 'The four-stroke engine assembly drawing: crankshaft, connecting rod, cap and piston views with their dimensions',
  },
  {
    k: 'bracket', name: 'Bracket', cls: 'ok', meta: '14 min', source: 'Our own drawing',
    sheet: '/samples/bracket/sheet.webp', w: 750, h: 750,
    lede: 'Verified: every stated dimension FLIP could measure matches, and two independent reviews found nothing wrong.',
    alt: 'The bracket drawing: front, top and side views with their dimensions, and an isometric view',
  },
  {
    k: 'tube', name: 'Tube', cls: 'nr', meta: '11 min', source: 'Our own drawing',
    sheet: '/samples/tube/sheet.webp', w: 1179, h: 795,
    lede: 'Needs review: 43 of 50 checks match. Four went to the reviewers and three are notes; one visual review found nothing wrong, and Verified needs a second that agrees.',
    alt: 'The tube drawing: top and two side views with their dimensions, and a rendered view',
  },
];

const RESULT = { match: 'Matches', differs: 'Doesn&#8217;t match', not_found: 'Not found on the model', not_measured: 'To the reviewers', note: 'Note', review: 'To the reviewers', not_modelled: 'Not modelled' };

function measured(r) {
  if (r.result !== 'match' || !r.measured) return '—';
  let m = String(r.measured);
  if (r.kind === 'angle') m = m.replace(/ mm$/, '°');
  return esc(m.length > 60 ? `${m.slice(0, 57)}…` : m);
}

function rows(d) {
  return d.rows.map((r, i) => `<tr data-i="${i}"${r.faces.length ? ` class="has-face" tabindex="0"` : ''}><td class="n">${r.n}</td><td>${esc(r.what)}</td><td class="v">${esc(r.written ?? '')}</td><td class="v">${measured(r)}</td><td><span class="res ${r.result}">${RESULT[r.result] || esc(r.result)}</span></td></tr>`).join('\n          ');
}

function samplePage(s) {
  const d = check(s.k);
  const others = SAMPLES.filter((o) => o.k !== s.k);
  const pinned = d.rows.some((r) => r.box);
  return {
    path: `/samples/${s.k}/`,
    nav: 'samples',
    title: `${s.name} sample: drawing, 3D model and every check | Vertex FLIP`,
    description: `The ${s.name.toLowerCase()} sample: its 2D drawing, the 3D model FLIP built from it, and every dimension FLIP checked, each linked to the face it was measured on. ${s.cls === 'ok' ? 'Verified' : 'Needs review'}, ${s.meta}.`,
    head: '<script type="importmap">{"imports":{"three":"https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.module.min.js"}}</script>\n',
    scripts: '<script type="module" src="/site/sample-page.js"></script>\n',
    body: `
  ${hero({ eyebrow: '<a href="/samples/">Samples</a> / ' + s.name, right: s.source, h1: s.name, lede: s.lede })}

  <section class="grid-layout sec sample" data-sample="/samples/${s.k}/">
    <div class="sp-head"><span class="verdict ${s.cls}">${s.cls === 'ok' ? 'Verified' : 'Needs review'}</span><span class="m">${s.meta}</span><span class="m">${d.rows.length} checks · ${d.guesses.length} guessed sizes</span></div>
    <div class="sp-grid" style="margin-top:16px">
      <figure class="sp-pane framed" style="margin:0">${C}<span class="tag">Drawing${pinned ? ' · numbered' : ''}</span>
        <div class="sheet-wrap"><img src="${s.sheet}" alt="${s.alt}" width="${s.w}" height="${s.h}" decoding="async"></div>
      </figure>
      <div class="sp-pane sp-view framed">${C}<span class="tag">Model · drag to turn</span>
        <canvas tabindex="0" aria-label="The ${s.name.toLowerCase()} model FLIP built. Drag or use the arrow keys to turn it."></canvas>
        <img class="viewer-still" src="/samples/${s.k}/model.webp" alt="The ${s.name.toLowerCase()} model FLIP built" width="1200" height="900" decoding="async">
        <p class="viewer-hint">Hover a row${pinned ? ' or a number' : ''} to light its face · view only</p>
      </div>
    </div>
  </section>

  <section class="grid-layout sec" id="checks">
    ${kick('01', 'Every check')}
    <div class="sec-split"><h2 class="f-h2 sec-title" data-ps>${d.rows.length} checks, one row each.</h2><p class="sec-sub">Hover or tap a row to light the face it was measured on.${pinned ? ' The numbers match the drawing.' : ''}</p></div>
    <div class="dims-wrap framed" role="region" aria-label="Every check FLIP made on the ${s.name.toLowerCase()}" tabindex="0">${C}
      <table class="dims">
        <thead><tr><th scope="col">No.</th><th scope="col">What</th><th scope="col">On the drawing</th><th scope="col">Measured on the model</th><th scope="col">Result</th></tr></thead>
        <tbody>
          ${rows(d)}
        </tbody>
      </table>
    </div>
  </section>

  <section class="grid-layout sec" id="guesses">
    ${kick('02', 'What FLIP guessed')}
    <h2 class="f-h2 sec-title" data-ps>${d.guesses.length} sizes the drawing doesn&#8217;t state.</h2>
    <ul class="guess-list">${d.guesses.map((g) => `<li class="framed">${C}${esc(g.charAt(0).toUpperCase() + g.slice(1))}</li>`).join('')}</ul>
  </section>

  <section class="grid-layout sec">
    ${kick('03', 'Other samples')}
    <div class="sample-nav" style="margin-top:22px">${others.map((o) => `<a href="/samples/${o.k}/">${o.name} →</a>`).join('')}<a href="/samples/">All samples</a></div>
  </section>

  ${closing()}
`,
  };
}

const index = {
  path: '/samples/',
  nav: 'samples',
  title: 'Samples: real drawings and the 3D models FLIP built | Vertex',
  description: 'Three engineering drawings and the 3D models FLIP built from them, with every dimension it checked and every size it had to guess. View only.',
  body: `
  ${hero({
    eyebrow: 'Samples', right: 'View only',
    h1: 'Real drawings, and the models FLIP built from them.',
    lede: 'Three drawings that are ours to show. Open one to see every dimension FLIP checked, each linked to the face it was measured on.',
  })}
  <section class="grid-layout sec">
    ${kick('', 'Three samples')}
    <div class="sample-cards" style="margin-top:22px">
      ${SAMPLES.map((s) => `<a class="scard framed" href="/samples/${s.k}/">${C}
        <div class="pic"><img class="d" src="${s.k === 'engine' ? '/samples/engine/sheet-1200.webp' : s.sheet}" alt="${s.alt}" loading="lazy" decoding="async"><img class="m" src="/samples/${s.k}/model.webp" alt="" loading="lazy" decoding="async"></div>
        <div class="meta"><b>${s.name}</b><span class="verdict ${s.cls}">${s.cls === 'ok' ? 'Verified' : 'Needs review'}</span><span class="go">Open →</span><span class="m2">${s.meta} · ${check(s.k).rows.length} checks</span></div>
      </a>`).join('\n      ')}
    </div>
    <p class="sec-note">Hover a card to see the model. The models are view only: no downloads on this site.</p>
  </section>
  ${closing()}
`,
};

export default [index, ...SAMPLES.map(samplePage)];
