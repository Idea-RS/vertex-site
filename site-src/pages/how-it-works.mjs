import { C, kick, hero, ctas, closing } from '../layout.mjs';

const step = (k, h, p) => `<div class="step framed">${C}<span class="k">${k}</span><h3 class="f-h3" data-ps>${h}</h3><p>${p}</p></div>`;
const vcard = (cls, v, p) => `<div class="vcard framed">${C}<span class="verdict ${cls}">${v}</span><p>${p}</p></div>`;

// the bracket sample's own guesses, as FLIP words them (the app's Guesses panel)
const BRACKET_GUESSES = [
  'Lug boss 16: not stated. Taken from the 96/64/90 dimensions.',
  'Front edge Ø38: not stated. Taken from the side view.',
  'Number R3: not stated. Taken from the callout.',
  'Holes Ø10: not stated. Taken from symmetry.',
  'Leg rear edge R25: not stated. Taken from the side view.',
];

export default [{
  path: '/how-it-works/',
  nav: 'how',
  title: 'How FLIP works: read, build, measure, verdict | Vertex',
  description: 'How FLIP turns a 2D engineering drawing into a 3D model: what it reads, how it measures every stated dimension, what Verified means, what it guesses, and where it stops.',
  body: `
  ${hero({
    eyebrow: 'How it works', right: 'Read → build → measure → verdict',
    h1: 'Read, build, measure, verdict.',
    lede: 'What FLIP does with a drawing, what it checks, what it has to guess, and where it stops.',
    buttons: ctas('demo_page', ['/samples/engine/', 'Follow one drawing through']),
  })}

  <section class="grid-layout sec">
    ${kick('01', 'Four steps')}
    <h2 class="f-h2 sec-title" data-ps>One drawing, four steps.</h2>
    <div class="steps4">
      ${step('01 · Read', 'The drawing', 'FLIP reads the sheet: the views, every stated dimension, the tolerances and the GD&amp;T callouts. ASME and ISO drawings, and Chinese GB drawings.')}
      ${step('02 · Build', 'The model', 'It builds a solid from the views and exports STEP, also STL and GLB. Standard for most drawings; High effort for complex ones.')}
      ${step('03 · Measure', 'Every stated dimension', 'Each stated dimension is numbered on the drawing and measured on the model. Each number lights the face it was measured on.')}
      ${step('04 · Verdict', 'One of three', 'Verified, Needs review or Not checked, with the reasons, and every size FLIP had to guess listed.')}
    </div>
  </section>

  <section class="grid-layout sec" id="verdicts">
    ${kick('02', 'What the verdicts mean')}
    <h2 class="f-h2 sec-title" data-ps>Three verdicts, and what each one means.</h2>
    <div class="verdicts">
      ${vcard('ok', 'Verified', 'Every stated dimension was measured on the model and matches, no feature on the drawing is missing, and two independent reviews agree. A guessed size never makes a model Verified.')}
      ${vcard('nr', 'Needs review', 'Something needs a person&#8217;s eye: a dimension FLIP couldn&#8217;t find on the model, one that doesn&#8217;t match, or a review that wasn&#8217;t confirmed by a second one. FLIP lists what to check.')}
      ${vcard('nc', 'Not checked', 'No size was measured on this model, so FLIP makes no claim about it.')}
    </div>
    <figure class="shot framed" style="grid-column:1/-1;margin-top:12px">${C}<img class="frame-img" src="/images/app/needs-review.webp" alt="The tube sample in FLIP: Needs review, with the notes to check" loading="lazy" decoding="async" width="1600" height="1000"><figcaption>The tube sample in FLIP: Needs review, with what to check.</figcaption></figure>
  </section>

  <section class="grid-layout sec" id="checked">
    ${kick('03', 'What is checked, and what isn&#8217;t')}
    <h2 class="f-h2 sec-title" data-ps>What FLIP checks on the model.</h2>
    <div class="two">
      <div class="framed">${C}<h3 class="f-h3">Measured on the model</h3>
        <ul class="ticks">
          <li>Every stated dimension: lengths, diameters, radii, angles, positions and thicknesses</li>
          <li>Hole counts and patterns, and whether a hole goes through</li>
          <li>That the part is one solid</li>
          <li>Two independent visual reviews of the model against the drawing</li>
        </ul>
      </div>
      <div class="framed">${C}<h3 class="f-h3">Handled another way</h3>
        <ul class="ticks">
          <li><b>Not measured:</b> a dimension code can&#8217;t measure goes to the reviews instead, and is marked so.</li>
          <li><b>Notes:</b> things to know when you make the part, such as a thread the model shows as a plain hole. Notes never keep a model from Verified.</li>
          <li><b>Not found:</b> a dimension FLIP couldn&#8217;t find on the model makes it Needs review.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="grid-layout sec" id="guesses">
    ${kick('04', 'The sizes FLIP had to guess')}
    <h2 class="f-h2 sec-title" data-ps>When the drawing leaves a size out, FLIP says so.</h2>
    <p class="sec-sub" style="max-width:46rem">It picks a size from another dimension, a view, symmetry or a callout, lists it with where it came from, and lets you edit it. These are the bracket sample&#8217;s five:</p>
    <ul class="guess-list" style="margin-top:22px">${BRACKET_GUESSES.map((g) => `<li class="framed">${C}${g}</li>`).join('')}</ul>
  </section>

  <section class="grid-layout sec limits" id="limits">
    ${kick('05', 'Honest limits')}
    <h2 class="f-h2 sec-title" data-ps>Where FLIP stops.</h2>
    <div class="two">
      <div class="framed">${C}<h3 class="f-h3">Freeform surfaces</h3><p>Surfaces like turbine blades are approximated when the drawing doesn&#8217;t define them.</p></div>
      <div class="framed">${C}<h3 class="f-h3">Assemblies</h3><p>Assemblies are not available to everyone yet. The four-stroke engine on this site was built in our own account.</p></div>
    </div>
  </section>

  ${closing()}
`,
}];
