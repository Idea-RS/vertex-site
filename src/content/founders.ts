// The founders (docs/copy.md, Company 01): the photos, names, roles, bios and badges from the retired
// site-src/pages/about.mjs.

export type Founder = { name: string; role: string; bio: string; badges: string[]; photo: string };

export const FOUNDERS: Founder[] = [
  { name: 'Shubh Patel', role: 'Co-founder & CEO', bio: 'Shubh holds an M.S. in AI and builds AI tools for business teams.', badges: ['M.S. in AI', 'Georgia, USA'], photo: '/images/Shubh_patel.webp' },
  { name: 'Raahil Desai', role: 'Co-founder & CTO', bio: 'Raahil built and ran a software company to $7K MRR.', badges: ['NASA Space Apps 2025 · top 45 of 9,000+ teams', 'Ahmedabad, India'], photo: '/images/Raahil_desai.webp' },
];
