// The words every page shares: the pages themselves, the nav, the footer and the closings. From docs/copy.md
// (change the copy there first, then here, in the same commit).

export type PageKey = 'home' | 'product' | 'manufacturing' | 'security' | 'company';

/** Each page's URL. Titles and descriptions live in each page's own index.html <head>. */
export const PATHS: Record<PageKey, string> = {
  home: '/',
  product: '/product/',
  manufacturing: '/manufacturing/',
  security: '/security/',
  company: '/company/',
};

export type NavItem = { name: string; line: string; href: string };

export const PRODUCT_MENU: NavItem[] = [
  { name: 'How it works', line: 'Read, connect, decide, do, and your yes.', href: '/product/#how-it-works' },
  { name: 'Company brain', line: 'One memory of your company, with sources.', href: '/product/#company-brain' },
  { name: 'Build a coworker', line: 'A new job from one sentence.', href: '/product/#build' },
  { name: 'Ask anywhere', line: 'Answers from any screen, with the records behind them.', href: '/product/#ask' },
  { name: 'Systems', line: 'Any software your team signs into.', href: '/product/#systems' },
];

export const INDUSTRIES_MENU: NavItem[] = [
  { name: 'Manufacturing', line: 'From RFQ to remittance, handled.', href: '/manufacturing/' },
];

/** the plain links after the two menus */
export const NAV_LINKS: { name: string; href: string }[] = [
  { name: 'Security', href: '/security/' },
  { name: 'Company', href: '/company/' },
];

export const FOOTER = {
  brand: 'Where every system meets.',
  links: [
    { name: 'Product', href: '/product/' },
    { name: 'Manufacturing', href: '/manufacturing/' },
    { name: 'Security', href: '/security/' },
    { name: 'Company', href: '/company/' },
  ],
  bottom: '© 2026 Vertex · tryvertex.tech',
};

/** The closings alternate so the pages don't repeat each other (W05): TEAM_CLOSING above the hand on home and in
 *  Manufacturing's dark panel; CLOSING in Product's and Security's. The subline and button are the same on all four. */
export const CLOSING = {
  heading: 'Your next hire doesn’t need a desk.',
  lines: ['Your next hire', 'doesn’t need a desk.'],
  narrowLines: ['Your next hire', 'doesn’t need', 'a desk.'],
  sub: 'See Vertex work in software like yours, on a problem like yours. Thirty minutes.',
};

export const TEAM_CLOSING = {
  heading: 'Your team, minus the legwork.',
  lines: ['Your team,', 'minus the legwork.'],
  // below 640 px "minus the legwork." wraps and leaves "legwork." alone, so it breaks before "the"
  narrowLines: ['Your team,', 'minus', 'the legwork.'],
  sub: CLOSING.sub,
};

export const COMPANY_CLOSING = {
  heading: 'Talk to the founders.',
  narrowLines: ['Talk to', 'the founders.'],
  line: 'Write to founder@tryvertex.tech, or book a demo.',
  email: 'founder@tryvertex.tech',
};
