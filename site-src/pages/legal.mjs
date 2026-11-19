// Privacy and Terms: drafts for review, not legal advice, not in force. They state only what is checked (the site's
// analytics in src/posthog.ts; the providers in the product repo's docs/DATA_MAP.md) and mark every decision as "To
// confirm" instead of making a promise. noindex until reviewed.
import { hero, mail } from '../layout.mjs';

const TODO = (s) => `<span class="todo">To confirm: ${s}</span>`;
const NOTE = '<div class="draft-note">Draft for review · not legal advice · not in force · every “To confirm” is a decision still open</div>';

const privacy = {
  path: '/privacy/', nav: '', noindex: true,
  title: 'Privacy (draft) | Vertex',
  description: 'Draft privacy notice for the Vertex website and FLIP, for review.',
  body: `
  ${hero({ eyebrow: 'Privacy', right: 'Draft', h1: 'Privacy notice (draft)', lede: 'What the Vertex website and FLIP collect, who processes it, and how to reach us.' })}
  <section class="grid-layout sec">
    ${NOTE}
    <article class="prose" style="margin-top:26px">
      <h2>Who we are</h2>
      <p>Vertex makes FLIP. ${TODO('the legal entity and its address; Vertex is not incorporated today')}. Contact: ${mail('email_page')}.</p>
      <h2>This website</h2>
      <ul>
        <li><strong>Page views and button clicks.</strong> We count anonymous page views and clicks on the main buttons with PostHog (US), sent through this site. No cookie is set and nothing is stored in your browser; no profile is made; a page address leaves with only its campaign parameters (utm_source, utm_medium, utm_campaign, utm_content, ref). It runs only on tryvertex.tech.</li>
        <li><strong>Booking a demo.</strong> The Book a demo buttons open a Microsoft Bookings page. What you enter there goes to Microsoft and to us, to arrange the call.</li>
        <li><strong>Email.</strong> If you write to us, we keep your message to reply to it.</li>
      </ul>
      <h2>FLIP</h2>
      <ul>
        <li><strong>Your account:</strong> your email, and the name, company and role you give us.</li>
        <li><strong>Your files:</strong> the drawings you upload, the models FLIP builds, and their results and versions.</li>
        <li><strong>Product analytics:</strong> what you do in FLIP, under your account&#8217;s id, never your email or a file&#8217;s name.</li>
        <li><strong>The team&#8217;s access:</strong> the Vertex team may look at a drawing to fix a problem with it, as you agree before you start.</li>
      </ul>
      <h2>Who processes it for us</h2>
      <ul>
        <li><strong>Supabase:</strong> accounts, the library and its files. ${TODO('the region')}</li>
        <li><strong>Amazon Web Services (Lightsail):</strong> the server that builds and checks models, in the Ohio region (us-east-2).</li>
        <li><strong>Anthropic:</strong> the AI model provider; FLIP sends it pictures and text from a drawing to read it and build the model.</li>
        <li><strong>Resend:</strong> the emails FLIP sends.</li>
        <li><strong>PostHog:</strong> analytics, in the US.</li>
        <li><strong>Vercel:</strong> hosting for this website and FLIP&#8217;s web app.</li>
        <li><strong>Microsoft:</strong> the demo booking page.</li>
      </ul>
      <h2>How long we keep it, and deleting it</h2>
      <p>Deleting a part moves it to Trash. Email ${mail('email_page')} and we&#8217;ll delete your library and the files on our processing server. Backups clear within 7 days. ${TODO('retention periods for each kind of data, and what a deletion request removes from backups and providers')}.</p>
      <h2>Your rights</h2>
      <p>${TODO('which laws apply (for example GDPR, UK GDPR, CCPA) and the rights and response times we commit to')}.</p>
      <h2>Changes</h2>
      <p>${TODO('how we tell people when this notice changes')}.</p>
    </article>
  </section>
`,
};

const terms = {
  path: '/terms/', nav: '', noindex: true,
  title: 'Terms (draft) | Vertex',
  description: 'Draft terms for the Vertex website, for review.',
  body: `
  ${hero({ eyebrow: 'Terms', right: 'Draft', h1: 'Terms (draft)', lede: 'The terms for using this website, and where FLIP&#8217;s own terms live.' })}
  <section class="grid-layout sec">
    ${NOTE}
    <article class="prose" style="margin-top:26px">
      <h2>Who we are</h2>
      <p>This website is run by Vertex. ${TODO('the legal entity, its address and the governing law')}. Contact: ${mail('email_page')}.</p>
      <h2>This website</h2>
      <p>The website describes FLIP and lets you book a demo. The drawings and models shown here are samples, view only. ${TODO('the licence for the site&#8217;s content and the samples')}.</p>
      <h2>Using FLIP</h2>
      <p>Today, using FLIP is covered by the agreement each user signs before they start. ${TODO('whether public terms of service replace or sit beside that agreement')}.</p>
      <h2>Your drawings and models</h2>
      <p>${TODO('who owns the drawings you upload and the models FLIP builds, and what licence Vertex needs to process them')}.</p>
      <h2>Checking a model before you make a part</h2>
      <p>FLIP measures every stated dimension and gives each model a verdict: Verified, Needs review or Not checked. ${TODO('how responsibility for checking a model before production is described, and any limits of liability')}.</p>
      <h2>Booking a demo</h2>
      <p>The booking page is run by Microsoft; its own terms apply to it.</p>
      <h2>Changes</h2>
      <p>${TODO('how changes to these terms are announced')}.</p>
    </article>
  </section>
`,
};

export default [privacy, terms];
