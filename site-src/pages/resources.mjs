import { C, kick, hero, closing, ctas } from '../layout.mjs';

const GUIDES = [
  {
    slug: 'pdf-to-step', k: 'Guide · PDF → STEP', title: 'How to convert a PDF drawing to a STEP file',
    blurb: 'What is in a PDF drawing, how a 3D model is built from it by hand, what goes wrong, and how to check the result.',
    description: 'How to turn a 2D engineering drawing in a PDF into a 3D STEP model: vector and scanned PDFs, building the model view by view, the common mistakes, and checking it against the drawing.',
    body: `
      <p>A PDF drawing is a picture of a part: its views, its dimensions, its notes. A STEP file is the part itself, as a 3D solid that CAD and CAM programs can open. There is no button that turns one into the other: the solid has to be built from what the drawing says.</p>
      <h2>What is in the PDF</h2>
      <p>PDF drawings come in two kinds. A <strong>vector PDF</strong>, exported from CAD, keeps its lines and text as geometry; many CAD programs can import its lines as a 2D sketch. A <strong>scanned PDF</strong> is pixels, like a photo of a print; its lines have to be traced or rebuilt.</p>
      <p>Either way, the numbers on the drawing are what count. Many drawings say so in the title block (&#8220;do not scale drawing&#8221;): build to the stated dimensions, not to what the picture measures.</p>
      <h2>Building the model by hand</h2>
      <ol>
        <li><strong>Read the sheet first.</strong> Find the units, the scale and the projection. ISO drawings usually use first-angle projection and ASME drawings third-angle; mixing them up mirrors the part.</li>
        <li><strong>Pick the base feature.</strong> Sketch the main profile from the view that shows it best, using the stated dimensions.</li>
        <li><strong>Add the features view by view.</strong> Extrude or revolve, then add holes, slots, fillets and chamfers from the views and sections that show them.</li>
        <li><strong>Write down what you assumed.</strong> Drawings often leave sizes out. Note every size you had to choose.</li>
        <li><strong>Check every dimension</strong> on the model against the drawing (see <a href="/resources/checking-a-model/">Checking a 3D model against its drawing</a>).</li>
        <li><strong>Export STEP.</strong> It opens in SolidWorks, Inventor, NX, Fusion, Creo and Onshape.</li>
      </ol>
      <p>Shops tell us this takes an engineer 2 to 8 hours a part, about $80 to $300.</p>
      <h2>What goes wrong</h2>
      <ul>
        <li>A projection or a view read the wrong way round.</li>
        <li>A hidden feature missed: a counterbore, a blind hole, a slot seen only in a section.</li>
        <li>A size measured off the picture instead of read from the drawing.</li>
        <li>An assumption nobody wrote down, so nobody checks it later.</li>
      </ul>
      <h2>With FLIP</h2>
      <p>Upload the PDF, vector or scanned. FLIP builds the solid, exports STEP (also STL and GLB), measures every stated dimension on the model, and lists every size it had to guess. Each model gets a verdict: Verified, Needs review or Not checked.</p>`,
  },
  {
    slug: 'dwg-to-3d', k: 'Guide · DWG → 3D', title: 'DWG to 3D: what you need to know',
    blurb: 'What a DWG file holds, why most of them have no 3D inside, and what to check before you build a model from one.',
    description: 'What a DWG or DXF drawing holds, why a 2D DWG has no 3D solid inside, what to check (units, layouts, dimension overrides), and how to get a 3D model from it.',
    body: `
      <p>DWG is AutoCAD&#8217;s own file format. DXF is the exchange format Autodesk publishes for the same drawing data, so most CAD programs can read it. Both can hold 2D drawings and 3D geometry, but most DWG files of parts are 2D: lines, arcs, dimensions and text on layers.</p>
      <h2>A 2D DWG has no 3D model inside</h2>
      <p>If the file is a 2D drawing, there is nothing to extract: the 3D model has to be built from the views, just as from a PDF. If the DWG does contain 3D solids, export them directly instead.</p>
      <h2>What to check in the file</h2>
      <ul>
        <li><strong>Units.</strong> A DWG stores a unit setting, but it isn&#8217;t always the one the drawing was made in. Check a known dimension before you trust the rest.</li>
        <li><strong>Model space and layouts.</strong> The views may sit in model space at full size while the sheet, with its title block and notes, is a layout at a scale. Read the dimensions where they were placed.</li>
        <li><strong>Overridden dimensions.</strong> A dimension&#8217;s text can be typed over, so it no longer matches the line it labels. Under ASME Y14.5 and ISO 129 the stated value governs, not the drawn length.</li>
        <li><strong>Layers.</strong> Hidden lines, center lines and construction geometry are often on their own layers; turn them on before you read the part.</li>
      </ul>
      <h2>From DWG to a model</h2>
      <p>By hand, most CAD programs can import a DWG or DXF view as a 2D sketch to extrude or revolve, then add the other features from the other views. Check every dimension afterwards, overrides included.</p>
      <p>FLIP reads DWG and DXF directly, as well as PDFs, scans and phone photos. It builds the solid, exports STEP, measures every stated dimension on the model, and lists every size it had to guess.</p>`,
  },
  {
    slug: 'checking-a-model', k: 'Guide · Checking', title: 'Checking a 3D model against its drawing',
    blurb: 'How to check a model dimension by dimension, what is easy to miss, and what a check can and can&#8217;t tell you.',
    description: 'How to check a 3D CAD model against its 2D drawing: number every dimension, measure each one on the model, check feature counts and hidden features, and write down every assumption.',
    body: `
      <p>A model redrawn by hand, or built by software, can differ from its drawing. A part made from a wrong model is a wrong part, so a model is worth checking before anyone programs from it.</p>
      <h2>Check it dimension by dimension</h2>
      <ol>
        <li><strong>Number every dimension</strong> on the drawing, so none is skipped and each has a row to tick.</li>
        <li><strong>Measure each one on the model</strong> with the CAD program&#8217;s measure tool, between the same features the drawing uses.</li>
        <li><strong>Compare with the stated value.</strong> CAD models are usually built to nominal sizes, and tolerances apply to the part made from them. If your shop models to the middle of a tolerance, check against that instead.</li>
        <li><strong>Count the features.</strong> Holes, patterns, slots: right number, right spacing, through or blind as drawn.</li>
        <li><strong>Look for what only a section shows.</strong> Counterbores, internal grooves and wall thicknesses are easy to miss in an outside view.</li>
        <li><strong>List what the drawing doesn&#8217;t state.</strong> Every size someone had to choose should be written down, so it can be checked on purpose.</li>
      </ol>
      <h2>What is easy to miss</h2>
      <ul>
        <li>A dimension measured from a different feature than the drawing uses.</li>
        <li>A hole pattern rotated or mirrored.</li>
        <li>A fillet or chamfer left off.</li>
        <li>A unit mix-up that scales the whole part.</li>
      </ul>
      <h2>How FLIP does it</h2>
      <p>FLIP numbers every stated dimension on the drawing and measures it on the model; click a number and the face it was measured on lights up. Each model gets a verdict: Verified, Needs review or Not checked. Every size it had to guess is listed and editable. See it on the <a href="/samples/engine/">four-stroke engine sample</a>.</p>`,
  },
];

const FAQ = [
  ['What file types does FLIP read?', 'PDF (vector or scanned), DWG and DXF, scans, and phone photos of a print.'],
  ['What does FLIP give me?', 'A 3D CAD model as STEP, also STL and GLB. The STEP opens in SolidWorks, Inventor, NX, Fusion, Creo and Onshape.'],
  ['Which drawings can it read?', 'ASME and ISO drawings, with their tolerances and GD&amp;T callouts, and Chinese GB drawings.'],
  ['How accurate is it?', 'On 10 drawings FLIP had never seen, its models matched 91% of 205 stated dimensions. In a 41-model audit, FLIP never marked a wrong model Verified.'],
  ['What does Verified mean?', 'Every stated dimension was measured on the model and matches, nothing on the drawing is missing, and two independent reviews agree. <a href="/how-it-works/#verdicts">More on the verdicts</a>.'],
  ['What if the drawing leaves a size out?', 'FLIP picks one, says so, and lists it with where it came from. You can edit every guessed size.'],
  ['Can I change the model?', 'Click a face and describe the change in plain words, or edit a size directly. Every version is kept.'],
  ['Can it do assemblies?', 'Assemblies are not available to everyone yet.'],
  ['Where do my drawings go?', 'See <a href="/security/">Security &amp; data</a>.'],
];

const index = {
  path: '/resources/',
  nav: 'resources',
  title: 'Resources: guides on 2D drawings to 3D CAD, and answers | Vertex',
  description: 'Guides on converting PDF and DWG drawings to 3D STEP models and on checking a model against its drawing, and answers to common questions about FLIP.',
  body: `
  ${hero({
    eyebrow: 'Resources', right: 'Guides &amp; answers',
    h1: 'Guides and answers.',
    lede: 'Plain guides on turning 2D drawings into 3D models, and answers to what people ask us.',
  })}
  <section class="grid-layout sec" id="guides">
    ${kick('01', 'Guides')}
    <div class="guides" style="margin-top:22px">
      ${GUIDES.map((g) => `<a class="guide framed" href="/resources/${g.slug}/">${C}<span class="k">${g.k}</span><h3 class="f-h3">${g.title}</h3><p>${g.blurb}</p><span class="go">Read →</span></a>`).join('\n      ')}
    </div>
  </section>
  <section class="grid-layout sec" id="faq">
    ${kick('02', 'Questions')}
    <div class="faq" style="margin-top:22px">
      ${FAQ.map(([q, a]) => `<details class="framed">${C}<summary>${q}</summary><div class="a"><p>${a}</p></div></details>`).join('\n      ')}
    </div>
  </section>
  ${closing()}
`,
};

const guide = (g) => ({
  path: `/resources/${g.slug}/`,
  nav: 'resources',
  title: `${g.title} | Vertex`,
  description: g.description,
  body: `
  ${hero({ eyebrow: '<a href="/resources/">Resources</a> / Guide', right: g.k.replace('Guide · ', ''), h1: g.title, lede: g.blurb })}
  <section class="grid-layout sec">
    <p class="byline">From the Vertex team · ${'November 2026'}</p>
    <article class="prose">${g.body}
      <div class="callout"><p><strong>Bring a drawing to a demo.</strong> A 30-minute call: we convert it to a 3D CAD model live and go through every dimension FLIP measured.</p></div>
    </article>
  </section>
  <section class="grid-layout sec">${ctas('demo_page', ['/resources/', 'All guides'])}</section>
  ${closing()}
`,
});

export default [index, ...GUIDES.map(guide)];
