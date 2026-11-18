import { C, kick, hero, closing } from '../layout.mjs';

const person = (img, name, role, text, badges) => `<article class="person framed">${C}
        <img src="${img}" alt="${name}, ${role.toLowerCase()}" width="900" height="1125" loading="lazy" decoding="async">
        <div class="who"><span class="role">${role}</span><h3 class="f-h2" data-ps>${name}</h3><p>${text}</p><div class="badges">${badges.map((b) => `<span>${b}</span>`).join('')}</div></div>
      </article>`;

export default [{
  path: '/about/',
  nav: 'about',
  title: 'About Vertex: the founders behind FLIP',
  description: 'Why we are building Vertex and FLIP, who the founders are, and how to reach them.',
  body: `
  ${hero({
    eyebrow: 'About', right: 'Vertex',
    h1: 'Why we&#8217;re building Vertex.',
    lede: 'Shubh Patel and Raahil Desai both grew up around their fathers&#8217; CNC machining and die-casting shops.',
  })}
  <section class="grid-layout sec">
    ${kick('01', 'Why')}
    <div class="prose" style="grid-column:1/9;margin-top:26px">
      <p>Shops quote and make parts from 2D drawings: PDFs, DWG files, scans of old prints. To program a part, or to change it, someone usually redraws it in 3D first. Shops tell us redrawing a part in 3D by hand takes an engineer 2 to 8 hours, about $80 to $300 a part.</p>
      <p>We started Vertex to take that redrawing off the engineer&#8217;s desk, and to show plainly what FLIP measured and what it guessed.</p>
    </div>
  </section>
  <section class="grid-layout sec" id="founders">
    ${kick('02', 'Founders')}
    <div class="people" style="margin-top:22px">
      ${person('/images/Shubh_patel.webp', 'Shubh Patel', 'Co-founder &amp; CEO', 'Shubh holds an M.S. in AI and builds AI tools for business teams.', ['M.S. in AI', 'Georgia, USA'])}
      ${person('/images/Raahil_desai.webp', 'Raahil Desai', 'Co-founder &amp; CTO', 'Raahil built and ran a software company to $7K MRR.', ['NASA Space Apps 2025 · top 45 of 9,000+ teams', 'Ahmedabad, India'])}
    </div>
  </section>
  ${closing('Talk to the founders.', 'Write to founder@tryvertex.tech, or book a 30-minute demo and bring a drawing; we convert it to a 3D CAD model live.')}
`,
}];
