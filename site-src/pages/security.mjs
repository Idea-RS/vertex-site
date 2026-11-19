import { C, kick, hero, closing, mail } from '../layout.mjs';

// Every line here is an approved fact (W01_PROMPT.md) or checked in the product repo: docs/DATA_MAP.md (the server on
// AWS Lightsail, us-east-2; the library in Supabase; pictures and text of a drawing to the AI model provider; delete
// is a move to Trash), infra/Caddyfile (HTTPS). The delete and training answers are W01 decisions (19 Nov); the AI provider stays
// unnamed here, and no list of companies or the Supabase region (W01 decision).
const FAQ = [
  ['Where do my drawings go?', `<p>To FLIP&#8217;s storage and its processing server. Your library (drawings, models and results) is stored with Supabase. The server that builds and checks models runs on AWS Lightsail, in the Ohio region (us-east-2).</p><p>To read a drawing and build the model, FLIP sends pictures and text from the drawing to an AI model provider. Connections to FLIP use HTTPS.</p>`],
  ['Who can see them?', `<p>You and the people in your FLIP workspace. The Vertex team may look at a drawing to fix a problem with it; you agree to this before you start.</p>`],
  ['Can I delete them?', `<p>Deleting a part moves it to Trash. Email ${mail('email_page')} and we&#8217;ll delete your library and the files on our processing server. Backups clear within 7 days.</p>`],
  ['Do you train on them?', `<p>We don&#8217;t train AI models on your drawings. If a job fails, a founder may look at it to fix the problem.</p>`],
  ['Can FLIP run offline?', `<p>Not yet. A version that runs on your shop&#8217;s own machine is in development.</p>`],
];

export default [{
  path: '/security/',
  nav: 'security',
  title: 'Security and data: what happens to your drawings | Vertex FLIP',
  description: 'Where your drawings go when FLIP turns them into 3D models, who may see them, and what is still in development, in plain words.',
  body: `
  ${hero({
    eyebrow: 'Security &amp; data', right: 'In plain words',
    h1: 'Your drawings, and what happens to them.',
    lede: 'Where a drawing goes, who may see it, and what is still in development.',
  })}
  <section class="grid-layout sec security">
    ${kick('01', 'The short version')}
    <div class="sec-grid" style="margin-top:22px">
      <div class="framed">${C}<h3 class="f-h3" data-ps>Processed to make the model</h3><p>FLIP reads your drawing to build the 3D model and check it.</p></div>
      <div class="framed">${C}<h3 class="f-h3" data-ps>A person looks only to fix a problem</h3><p>The Vertex team may look at a drawing to fix a problem with it. You agree to this before you start.</p></div>
      <div class="framed">${C}<h3 class="f-h3" data-ps>An offline version is in development</h3><p>A version of FLIP that runs on your shop&#8217;s own machine is in development.</p></div>
    </div>
  </section>
  <section class="grid-layout sec">
    ${kick('02', 'Questions')}
    <div class="faq" style="margin-top:22px">
      ${FAQ.map(([q, a]) => `<details class="framed">${C}<summary>${q}</summary><div class="a">${a}</div></details>`).join('\n      ')}
    </div>
  </section>
  ${closing('Questions about your data?', `Write to the founders at founder@tryvertex.tech, or bring them to a 30-minute demo.`)}
`,
}];
