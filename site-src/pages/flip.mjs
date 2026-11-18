import { C, kick, hero, ctas, closing } from '../layout.mjs';

const shot = (src, alt, cap) => `<figure class="shot framed">${C}<img class="frame-img" src="${src}" alt="${alt}" loading="lazy" decoding="async" width="1600" height="1000"><figcaption>${cap}</figcaption></figure>`;
const art = (svg, cap) => `<figure class="shot framed">${C}<div class="art">${svg}</div><figcaption>${cap}</figcaption></figure>`;

const PHOTO_ART = `<svg viewBox="0 0 200 125" aria-hidden="true">
  <rect x="14" y="30" width="62" height="46" rx="3"/><circle cx="45" cy="53" r="13"/><circle cx="45" cy="53" r="6" class="dim"/><path d="M28 30l6-9h22l6 9"/>
  <path d="M86 40h34M86 50h26M86 60h30" class="dim"/><text x="86" y="32">"A FLANGE, 4 HOLES"</text>
  <path d="M142 46l24-14 24 14v28l-24 14-24-14z"/><path d="M142 46l24 14 24-14M166 60v28"/><circle cx="178" cy="66" r="4" class="lit"/>
  <path d="M100 98h40" stroke-dasharray="2 3" class="dim"/><path d="M136 94l5 4-5 4" class="dim"/>
  <text x="14" y="106">PHOTO + WORDS</text><text x="142" y="106">SOLID</text>
</svg>`;
const EDIT_ART = `<svg viewBox="0 0 220 125" aria-hidden="true">
  <path d="M30 40l40-23 40 23v46l-40 23-40-23z"/><path d="M30 40l40 23 40-23M70 63v46"/><path class="lit" d="M70 63l40-23v46l-40 23z"/>
  <path d="M94 74l11 16-5 .8 3.2 6.3-2.7 1.4-3.2-6.4-4.3 3.7z" fill="#e6e6e6" stroke="none"/>
  <rect x="124" y="16" width="82" height="32" rx="2"/><text x="130" y="29">"MAKE THIS FACE</text><text x="130" y="40">5 MM LOWER"</text>
  <path d="M124 40l-12 10" class="dim"/>
  <text x="130" y="70">V1</text><text x="150" y="70">V2</text><text x="170" y="70">V3</text>
  <path d="M128 78h56" class="dim"/><circle cx="134" cy="78" r="2"/><circle cx="154" cy="78" r="2"/><circle cx="174" cy="78" r="2.6" class="lit"/>
  <text x="124" y="96">EVERY VERSION KEPT</text>
</svg>`;

const feature = ({ id, n, label, h2, body, ticks = [], media, flip = false }) => `
  <section class="grid-layout feature${flip ? ' flip-side' : ''}" id="${id}">
    ${kick(n, label)}
    <div class="copy">
      <h2 class="f-h2" data-ps>${h2}</h2>
      ${body.map((p) => `<p>${p}</p>`).join('\n      ')}
      ${ticks.length ? `<ul class="ticks">${ticks.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
    </div>
    ${media}
  </section>`;

export default [{
  path: '/flip/',
  nav: 'flip',
  title: 'FLIP | 2D engineering drawings to checked 3D CAD | Vertex',
  description: 'FLIP turns a PDF, DWG, DXF, scan or phone photo of an engineering drawing into a STEP model, measures every stated dimension on it, and lists every size it had to guess.',
  body: `
  ${hero({
    eyebrow: 'Vertex — FLIP', right: 'The product',
    h1: 'Turn a 2D drawing into a 3D model you can check.',
    lede: 'FLIP reads a PDF, DWG, DXF, scan or phone photo of an engineering drawing, builds the solid, exports STEP, and measures every stated dimension on it.',
    buttons: ctas('demo_page', ['/samples/', 'See the samples']),
  })}
  ${feature({
    id: 'drawing-to-3d', n: '01', label: 'Drawing to 3D', h2: 'From the drawing to a solid model.',
    body: ['Upload the drawing as a PDF, DWG or DXF, a scan, or a phone photo of a print. FLIP reads the views, the dimensions, the tolerances and the GD&amp;T callouts, and builds the solid.'],
    ticks: ['<b>In:</b> PDF, DWG, DXF, scans and phone photos', '<b>Out:</b> STEP, also STL and GLB', '<b>Standards:</b> ASME and ISO drawings, and Chinese GB drawings', '<b>Opens in:</b> SolidWorks, Inventor, NX, Fusion, Creo and Onshape, as any STEP does'],
    media: shot('/images/app/drawing-to-3d.webp', 'The bracket sample in FLIP: the 3D model beside its 2D drawing', 'The bracket sample in FLIP: the model beside its drawing.'),
  })}
  ${feature({
    id: 'every-dimension', n: '02', label: 'Every dimension checked', flip: true, h2: 'Every stated dimension, measured on the model.',
    body: ['Each dimension on the drawing gets a number and is measured on the model. Click a number and the face it was measured on lights up. Then the model gets one of three verdicts.'],
    ticks: ['<b>Verified:</b> every stated dimension is on the model', '<b>Needs review:</b> check the model against the drawing; FLIP lists what to look at', '<b>Not checked:</b> no size was measured on this model', '<a class="sec-link" href="/samples/engine/">See the faces light up on a sample →</a>'],
    media: shot('/images/app/every-dimension.webp', 'The bracket sample in FLIP: its dimensions, numbered, each marked as matching', 'The bracket in FLIP: 34 dimensions, each numbered and measured on the model.'),
  })}
  ${feature({
    id: 'guesses', n: '03', label: 'What FLIP guessed', h2: 'Every size it had to guess, listed.',
    body: ['Drawings don&#8217;t always state every size. When FLIP has to pick one, it says so: every guessed size is listed with where it was taken from, and you can edit it. A guess never makes a model Verified.'],
    media: shot('/images/app/what-flip-guessed.webp', 'The bracket sample in FLIP: five sizes the drawing does not state, each with where it was taken from', 'The bracket&#8217;s five guessed sizes, each with where it came from.'),
  })}
  ${feature({
    id: 'photo-to-cad', n: '04', label: 'Photo and text to CAD', flip: true, h2: 'No drawing? A photo and a few words.',
    body: ['Attach a photo, say what part you need, and answer a few short questions. FLIP builds it. Threads, clearance holes and bearings come from standard tables.'],
    media: art(PHOTO_ART, 'A photo and a description in, a solid out.'),
  })}
  ${feature({
    id: 'edits', n: '05', label: 'Click-a-face edits', h2: 'Change the model in plain words.',
    body: ['Click a face and describe the change, or edit a size directly. Every version is kept.'],
    media: art(EDIT_ART, 'Click a face, say the change; every version is kept.'),
  })}
  ${feature({
    id: 'engines', n: '06', label: 'Two engines', flip: true, h2: 'Standard, and High effort for complex drawings.',
    body: ['Standard handles most drawings. High effort is for complex ones, like the four-stroke engine sample: its pistons, rods and crankshaft came from one sheet, in 45 minutes.'],
    media: `<figure class="shot framed">${C}<img class="frame-img" src="/samples/engine/morph-still.webp" alt="The four-stroke engine model FLIP built with High effort, with six numbered dimensions on their faces" loading="lazy" decoding="async" width="1600" height="1357"><figcaption>The four-stroke engine sample, built with High effort.</figcaption></figure>`,
  })}
  ${closing()}
`,
}];
