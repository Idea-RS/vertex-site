import { C, hero, ctas, closing } from '../layout.mjs';

const CASES = [
  {
    id: 'job-shops', n: '01', who: 'Job shops', h: 'Quoting and CNC programming from a customer&#8217;s print.',
    p: 'A customer sends a PDF or a scan, and you need a 3D model to quote the part and to program it. FLIP builds the model from the print and shows which dimensions it measured, so you know what you are programming from.',
    t: ['A model from a PDF, DWG, DXF, scan or phone photo', 'STEP into your CAD and CAM', 'Every stated dimension measured; every guessed size listed'],
  },
  {
    id: 'archives', n: '02', who: 'Manufacturers with drawing archives', h: 'Old prints, no 3D models.',
    p: 'Years of parts exist only as 2D drawings. FLIP turns them into 3D models one drawing at a time, and says plainly which models need a person&#8217;s review.',
    t: ['Scans of old prints as well as PDFs and CAD files', 'Verified, Needs review or Not checked on every model', 'Edits by clicking a face; every version kept'],
  },
  {
    id: 'service-bureaus', n: '03', who: 'CAD service bureaus', h: 'Redraw work, with the checking written down.',
    p: 'If redrawing parts in 3D is your service, FLIP gives you a first model, a list of every dimension it measured and every size it guessed, to check and finish in your own CAD.',
    t: ['STEP opens in SolidWorks, Inventor, NX, Fusion, Creo and Onshape', 'Standard for most drawings, High effort for complex ones', 'ASME, ISO and Chinese GB drawings'],
  },
  {
    id: 'spare-parts', n: '04', who: 'Maintenance and spare parts', h: 'A part that is only on paper.',
    p: 'When a worn part only has a drawing, FLIP builds a model to make the replacement from. With no drawing at all, attach a photo, say what the part is, and answer a few questions.',
    t: ['Phone photos of prints', 'Photo and text to CAD, with threads, clearance holes and bearings from standard tables', 'Guessed sizes listed, so you know what to measure on the old part'],
  },
];

export default [{
  path: '/use-cases/',
  nav: '',
  title: 'Use cases: job shops, drawing archives, CAD bureaus, spare parts | Vertex FLIP',
  description: 'Where a checked 3D model from a 2D drawing saves the redraw: quoting and CNC programming in job shops, drawing archives, CAD service bureaus, and maintenance and spare parts.',
  body: `
  ${hero({
    eyebrow: 'Use cases', right: 'Who FLIP is for',
    h1: 'Where a model from the drawing saves the redraw.',
    lede: 'Four kinds of work where a checked 3D model from a 2D drawing helps.',
    buttons: ctas('demo_page', ['/samples/', 'See the samples']),
  })}
  <section class="grid-layout sec">
    <div class="cases">
      ${CASES.map((c) => `<article class="case framed" id="${c.id}">${C}
        <span class="no">${c.n} · ${c.who}</span>
        <h2 class="f-h2" data-ps>${c.h}</h2>
        <p>${c.p}</p>
        <ul class="ticks">${c.t.map((x) => `<li>${x}</li>`).join('')}</ul>
      </article>`).join('\n      ')}
    </div>
  </section>
  ${closing()}
`,
}];
