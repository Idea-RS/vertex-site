// Every other section's words (docs/copy.md), in page order. A section used on two pages is written once.

/** Each page's hero. `lines` is the headline, one string per line. */
export const HEROES = {
  home: {
    // "lights-out" is in --ink-light (src/sections/Hero.tsx)
    lines: ['The back office, running lights-out.'],
    /** the principle line under the headline (W05): a <p>, one sentence per line from 768 px up; it comes in line by
     *  line once the headline's last word lands (PrincipleLine in src/sections/Hero.tsx) */
    principle: ['Autonomy for the work.', 'Augmentation for the person.'],
    sub: 'Vertex does the legwork in every system you run, from purchasing to quoting to payables. Your team makes the calls.',
    // the second button: "See how it works" (to the section) until the browser clip has a recording (HOW.clip.src),
    // then "Watch it work" (to the clip)
    see: 'See how it works',
    watch: 'Watch it work',
  },
  product: {
    // one sentence per line from md up; below it, one balanced headline
    lines: ['Reads like your best analyst.', 'Works like a second shift.'],
    narrowLines: ['Reads like your best analyst. Works like a second shift.'],
    sub: 'Vertex signs into the systems you run, keeps one memory of your company, and does the work you describe. You sign off.',
  },
  manufacturing: {
    lines: ['From RFQ to remittance, handled.'],
    sub: 'AI coworkers for the desk work of a factory: quoting, purchasing, planning, quality and payables, inside the systems you already run.',
  },
  security: {
    lines: ['Your data stays yours.', 'Your yes stays required.'],
    narrowLines: ['Your data', 'stays yours.', 'Your yes', 'stays required.'],
    sub: 'Read-only by default, every change approved, every step written down. Here’s exactly how.',
  },
  company: {
    lines: ['We grew up on shop floors.'],
    sub: 'Shubh Patel and Raahil Desai grew up around their fathers’ CNC machining and die-casting shops. The machines ran on time; the paperwork never did. Vertex is the coworker those back offices never had.',
  },
};

export const PROBLEM = {
  heading: 'Every answer lives in four places.',
  headingLines: ['Every answer lives', 'in four places.'],
  lines: ['The PO is in the ERP.', 'The new ship date is in an email.', 'The promise date is in the CRM.', 'The drawing is on a shared drive.'],
  then: 'Someone stitches them together every morning, and the late order still surprises everyone.',
  panels: [
    { label: 'ERP', logos: ['sap', 'odoo', 'dynamics365'], has: 'has the stock.', knows: 'Stock, BOMs, work orders' },
    { label: 'Supplier portal', logos: ['sap', 'oracle'], has: 'has the PO.', knows: 'POs, confirmations, ship dates' },
    { label: 'CRM', logos: ['salesforce', 'hubspot', 'zoho'], has: 'has the customer.', knows: 'Accounts, orders, promise dates' },
    { label: 'Inbox', logos: ['microsoftoutlook', 'gmail'], has: 'has the truth.', knows: 'What actually changed' },
  ],
  bar: 'Vertex reads all four, and connects them.',
  barNote: 'One answer, with its sources',
};

export const MEET = {
  lines: ['It reads.', 'It remembers.', 'It works.', 'It asks.'],
  sub: 'Vertex is a coworker that already knows your systems, your parts and your suppliers. You name the job; it does the legwork and brings you the decision.',
  cells: [
    { term: 'Reads.', text: 'Every system your team signs into: ERP, supplier portals, CRM, email, spreadsheets, PDFs and drawings. Even the ERP with no API.' },
    { term: 'Remembers.', text: 'One memory for the whole company. Every fact linked to where it came from and when it changed.' },
    { term: 'Works.', text: 'Chases suppliers, warns customers, keys in orders, drafts quotes and reconciles stock: the work that eats your team’s mornings.' },
    { term: 'Asks.', text: 'Nothing leaves the building, and nothing changes in your ERP, until a person says yes.' },
  ],
};

export const HOW = {
  heading: 'How a late part becomes a handled problem.',
  sub: 'A supplier emails a new ship date. Here’s what Vertex does with it before anyone opens their inbox.',
  layers: [
    { name: 'Read.', text: 'It signs in with its own account and reads the screens your team uses, in a browser that runs in the background. You keep working.' },
    { name: 'Connect.', text: 'The email names a PO. The PO feeds a sales order. The sales order is due Friday, to your biggest customer.' },
    { name: 'Decide.', text: 'It works out what’s at stake: which order slips, by how many days, what it’s worth, and what would fix it.' },
    { name: 'Do.', text: 'It drafts the supplier chase, the customer note and the ERP change, and lines them up for you.' },
    { name: 'Your yes.', text: 'One click and it goes. Vertex enters it, reads it back to check it landed, and logs who approved it.' },
  ],
  clip: {
    /** the recording, once there is one (DEFERRED 1); until then the clip is a ClipSlot and home's hero button reads
     *  "See how it works" */
    src: undefined as string | undefined,
    poster: undefined as string | undefined,
    heading: 'Watch it work in your own software.',
    sub: 'Vertex runs in its own browser, out of your way. You keep your screen; it keeps reading.',
  },
};

export const BRAIN = {
  heading: 'One brain for your company. It never forgets a PO.',
  headingLines: ['One brain for your company.', 'It never forgets a PO.'],
  sub: 'Everything Vertex reads becomes linked memory: this supplier, that order, the email where they promised it, the day it changed. Ask about anything and it answers with the receipts.',
  /** the same subline in lines, for the scroll reveal on Product */
  subLines: ['Everything Vertex reads becomes linked memory:', 'this supplier, that order,', 'the email where they promised it, the day it changed.', 'Ask about anything and it answers with the receipts.'],
  kicker: 'Tribal knowledge that doesn’t retire.',
  link: { label: 'How the brain works', href: '/product/#company-brain' },
  points: [
    { term: 'Linked.', text: 'Suppliers, parts, orders, customers and emails, joined the way your business actually runs.' },
    { term: 'Sourced.', text: 'Every fact carries where it came from and when. One click takes you to the screen or the email.' },
    { term: 'Learns your ways.', text: 'Your part numbers, your customers’ habits, the supplier who always ships a week late.' },
    { term: 'Stays.', text: 'When your best buyer retires, what they knew stays.' },
    { term: 'Yours alone.', text: 'One brain per company, with its own keys. Never mixed with anyone else’s, never used to train AI.' },
  ],
};

export const SECURITY = {
  heading: 'Your data stays yours. Your yes stays required.',
  headingLines: ['Your data stays yours.', 'Your yes stays required.'],
  link: { label: 'How we keep it safe', href: '/security/' },
  control: 'Vertex works inside the systems that run your business, so it treats them that way.',
  cards: [
    { title: 'Asks before it acts.', text: 'Reads by default. Every email, entry and change waits for a person’s yes, and is read back afterwards to confirm it landed.' },
    { title: 'Signs in as itself.', text: 'Its own account, with the least access the job needs. Your ERP’s logs show Vertex, never a borrowed password.' },
    { title: 'Yours alone.', text: 'One brain per company, with its own keys. Never mixed, never used to train AI, deleted when you say.' },
  ],
  details: [
    'Every action logged: who asked, what it read, what it changed, who approved.',
    'Email is data, never orders. A message that tries to instruct Vertex gets flagged, not followed.',
    'Runs in the cloud, or through a connector inside your network for systems that never leave the building.',
  ],
  kicker: 'Nothing leaves without your yes.',
};

/** The paintings on the three security cards, per page: no painting shows twice on one page. */
export const CARD_ART = {
  klee: { src: '/art/klee.webp', pos: '30% 70%', alt: 'Detail of Paul Klee, Castle and Sun, 1928' },
  klint: { src: '/art/klint.webp', pos: '50% 38%', alt: 'Detail of Hilma af Klint, The Ten Largest No. 7, Adulthood, 1907' },
  kandinsky: { src: '/art/kandinsky.webp', pos: '14% 22%', alt: 'Detail of Vassily Kandinsky, Composition 8, 1923' },
  ivry: { src: '/art/ivry.webp', pos: '30% 40%', alt: 'Detail of Armand Guillaumin, Sunset at Ivry, about 1873' },
  forging: { src: '/art/forging.webp', pos: '50% 45%', alt: 'Detail of John Ferguson Weir, Forging the Shaft, 1874 to 1877' },
};

export const PROOF = {
  /** the heading only with the stat cells; until then the section's heading is rollout.heading, and the rollout panel
   *  doesn't repeat it (src/sections/Proof.tsx) */
  heading: 'Measured on your numbers, not ours.',
  rollout: {
    heading: 'An engineer on your floor, not a login in your inbox.',
    line: 'A forward-deployed engineer maps your systems with your team, sets up the first coworkers on real work, and stays until they’ve earned their keep.',
    beats: [
      { when: 'Week one:', what: 'we learn your systems.' },
      { when: 'Week two:', what: 'your first coworker runs on real work.' },
      { when: 'After that:', what: 'a new job whenever you describe one.' },
    ],
  },
};

/**
 * The stat cells: empty until there are real pilot numbers (DEFERRED 10). An empty list renders nothing.
 * Planned: hours of supplier chasing saved a week · late orders caught before the customer called · $ found in stock
 * at job shops and unmatched invoices · days from kickoff to the first coworker live.
 */
export const PROOF_STATS: { value: string; label: string }[] = [];

export const ASK = {
  heading: 'Ask from wherever you’re stuck.',
  sub: 'Press one shortcut over any screen, whether it’s a PO, a drawing or a spreadsheet, and ask. The answer comes back in seconds, with the records behind it.',
  whereLabel: 'Where it answers',
  where: ['Any screen', 'Your inbox', 'Teams and Slack', 'Your phone', 'The Vertex app'],
  questions: ['Who are we supplying these parts to?', 'What’s the stock on this item?', 'What did we quote them last time?', 'Which supplier slipped most this quarter?'],
  kicker: 'Every answer shows its work.',
};

export const BUILD = {
  heading: 'Describe the job. Vertex builds the coworker.',
  sub: 'No flowcharts and no code. Say what you want done in plain English. Vertex plans it, tests it on your real data and waits for your sign-off.',
  prompt: 'Every Monday, find open POs over $10,000 with no confirmation, and draft a chase to each supplier.',
  steps: [
    { name: 'Describe.', text: 'Say the job the way you’d tell a new hire.' },
    { name: 'Plan.', text: 'Vertex lists the systems, the checks, the schedule, who it will message and what needs your approval.' },
    { name: 'Dry run.', text: 'It runs once on your real data and shows exactly what it would have done.' },
    { name: 'Approve.', text: 'You sign off and give it only the access the job needs.' },
    { name: 'Run.', text: 'It works on schedule, logs every step and gets better each week.' },
  ],
  footnote: 'Or show it once: do the task while Vertex watches, and it learns the clicks.',
};
