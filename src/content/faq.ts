// The FAQ items (docs/copy.md, "FAQ items"), numbered as there. Each page picks its own, in its own order.

export type Faq = { q: string; a: string };

export const FAQ: Record<number, Faq> = {
  1: { q: 'Do we have to replace or upgrade our ERP?', a: 'No. Vertex works in the software you already run, old or new.' },
  2: { q: 'Our ERP has no API. Can Vertex still use it?', a: 'Yes. It signs in with its own account and reads the screens, the way your team does.' },
  3: { q: 'Will it send or change anything without us?', a: 'No. Every email and every change in your systems waits for a person’s yes.' },
  4: { q: 'How soon is it useful?', a: 'Your first coworker runs on real work in the second week after kickoff.' },
  5: { q: 'Where does our data live, and who sees it?', a: 'In your company’s own brain, with its own keys. Only the people you invite see it, and it’s never used to train AI.' },
  6: { q: 'What if it isn’t sure?', a: 'It tells you what it couldn’t find and asks. It never fills a gap with a guess.' },
  7: { q: 'Does it work with supplier and customer portals?', a: 'If your team signs into it, Vertex can work in it.' },
  8: { q: 'What does it cost?', a: 'A yearly plan per company, based on your systems and the jobs you give it. Book a demo for a quote.' },
};

export const faqs = (...ns: number[]): Faq[] => ns.map((n) => FAQ[n]);
