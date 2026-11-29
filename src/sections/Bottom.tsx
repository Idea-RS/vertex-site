import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Arrow, Eyebrow, Framed, Painting, Seal, VRules } from '@/components/vx/primitives';
import { BOOK } from '@/lib/links';
import { cn } from '@/lib/utils';

const PROMISES = [
  { n: '01', title: 'Read-only in every system.', text: 'Vertex signs in with its own read-only account and never changes a record.', art: 'art/klee.webp', pos: '30% 70%', alt: 'Detail of Paul Klee, Castle and Sun, 1928' },
  { n: '02', title: 'Nothing leaves without your yes.', text: 'No email, message or order goes out until a person approves it.', art: 'art/klint.webp', pos: '50% 38%', alt: 'Detail of Hilma af Klint, The Ten Largest No. 7, Adulthood, 1907' },
  { n: '03', title: 'Every step is logged.', text: 'Each read, draft and decision keeps its source, its time and who asked.', art: 'art/kandinsky.webp', pos: '14% 22%', alt: 'Detail of Vassily Kandinsky, Composition 8, 1923' },
];

export function Security() {
  return (
    <section id="security" className="relative pt-28 md:pt-40">
      <Painting src="art/forging.webp" alt="John Ferguson Weir, Forging the Shaft, 1874 to 1877: workers turning a glowing shaft in a dark forge" height="clamp(440px, 52vw, 720px)" position="50% 50%" drift={0.12} mask="art/mask-tb3.png">
        <div className="absolute inset-0 flex items-center">
          <div className="wrap">
            <div className="ml-auto max-w-[520px] text-[#efe9df]">
              <p className="t-mono text-[#c9c1b4]"><span className="text-[var(--orange)]">[06]</span>&nbsp;&nbsp;Security</p>
              <h2 className="t-h2 mt-6 [text-shadow:0_2px_30px_rgba(0,0,0,0.45)]">It drafts. You decide.</h2>
              <p className="mt-5 max-w-[40ch] text-[17px] leading-[1.55] text-[#ddd6ca] [text-shadow:0_1px_18px_rgba(0,0,0,0.6)]">Vertex does the reading and the writing. Decisions stay with your people.</p>
            </div>
          </div>
        </div>
      </Painting>
      <div className="relative">
        <VRules />
        <div className="wrap relative z-[1] mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          {PROMISES.map((p) => (
            <Framed key={p.n} hatch className="group overflow-hidden bg-[var(--paper)]">
              <div className="relative h-[200px] overflow-hidden border-b border-[var(--line)]">
                <img src={p.art} alt={p.alt} loading="lazy" className="size-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]" style={{ objectPosition: p.pos }} />
              </div>
              <div className="relative z-[1] p-6 pb-7">
                <p className="t-mono text-[var(--orange-ink)]">{p.n}</p>
                <h3 className="t-h3 mt-4">{p.title}</h3>
                <p className="t-body mt-3">{p.text}</p>
              </div>
            </Framed>
          ))}
        </div>
      </div>
    </section>
  );
}

const BRAIN = [
  { k: 'Linked', t: 'The PO, the email that moved it and the customer order it puts at risk are joined together.' },
  { k: 'Sourced', t: 'Every answer points to the screen, record or email it came from, and when it was read.' },
  { k: 'Plain words', t: 'Ask the way you would ask a colleague. No reports to build, no one to chase.' },
];

export function Brain() {
  return (
    <section id="brain" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="07">The company brain</Eyebrow>
        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <h2 className="t-h2 md:col-span-7">One brain for the whole company.</h2>
          <p className="t-lede md:col-span-5">Everything Vertex reads is linked and kept with its source and time. Ask anything, and check every answer.</p>
        </div>
      </div>
      <Painting className="mt-6" src="art/kandinsky.webp" alt="Vassily Kandinsky, Composition 8, 1923: circles, lines and triangles connected across a pale ground" height="clamp(400px, 56vw, 780px)" position="50% 50%" drift={0.1} />
      <div className="wrap relative z-[1] -mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        {BRAIN.map((b) => (
          <Framed key={b.k} hatch className="bg-[rgba(238,234,227,0.9)] p-6 backdrop-blur-[2px]">
            <p className="t-mono relative z-[1] text-[var(--ink-3)]">{b.k}</p>
            <p className="relative z-[1] mt-4 text-[17px] leading-[1.5] tracking-[-0.01em]">{b.t}</p>
          </Framed>
        ))}
      </div>
    </section>
  );
}

const FAQS = [
  { q: 'Does Vertex change anything in our ERP?', a: 'No. Vertex signs in to each system with its own read-only account and never edits a record.' },
  { q: 'Does it need anyone’s password?', a: 'You create a separate read-only user for Vertex. If a person signs in during setup, they type into the system’s own sign-in page; Vertex never stores or logs that password, and the AI never sees it.' },
  { q: 'Which systems does it work with?', a: 'Anything your team signs into in a browser: ERPs, supplier and procurement portals, CRMs, email and office apps. Where an app has its own connector, Vertex uses that instead.' },
  { q: 'Can it send anything on its own?', a: 'No. Vertex drafts emails and updates. Each one waits for a person to approve it, and every step is logged.' },
  { q: 'How does a pilot start?', a: 'Pick one problem, like late supplier POs. We connect read-only and show you what Vertex finds in your own systems within a week.' },
];

export function FAQ() {
  return (
    <section id="faq" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1] grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Eyebrow index="08">Questions</Eyebrow>
          <h2 className="t-h2 mt-8 max-w-[11ch]">What your IT team will ask.</h2>
        </div>
        <Framed className="px-6 md:col-span-7 md:px-8">
          <Accordion type="single" collapsible defaultValue="q0">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`}>
                <AccordionTrigger><span className="text-[19px] leading-[1.3] tracking-[-0.02em]">{f.q}</span></AccordionTrigger>
                <AccordionContent><p className="t-body max-w-[58ch]">{f.a}</p></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Framed>
      </div>
    </section>
  );
}

/* The fresco, widened with plain plaster on the left, is 1400 x 480. The fingertip sits at x 390, y 292. */
const ART_W = 1400, ART_H = 480, TIP_X = 390 / ART_W, TIP_Y = 292 / ART_H;
const OVER = 0.06; // the picture is 6% wider than the band so it can reach in without showing an edge

export function Hand() {
  const reduce = useReducedMotion();
  const band = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: band, offset: ['start end', 'center center'] });
  const reach = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : [`${OVER * 100 * 0.9}%`, '0%']);
  const [touched, setTouched] = useState(false);
  useEffect(() => reach.on('change', (v) => { if (parseFloat(v) < 0.2 && !touched) setTouched(true); }), [reach, touched]);
  useEffect(() => {
    if (!touched || reduce || !ring.current) return;
    ring.current.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.7)', opacity: 0 }], { duration: 1100, easing: 'cubic-bezier(.22,1,.36,1)' });
  }, [touched, reduce]);
  const tipX = (TIP_X * (1 + OVER) - OVER) * 100; // fingertip across the band, in %, once the arm has arrived
  return (
    <section id="demo" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="09">Start with one problem</Eyebrow>
        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <h2 className={cn('md:col-span-8', 'text-[clamp(52px,7.4vw,112px)] leading-[0.94] tracking-[-0.05em]')}>Point it at<br />one problem.</h2>
          <p className="t-lede md:col-span-4">Late supplier POs. Orders at risk. The inbox nobody has time for. Pick one, and see what Vertex finds in your own systems within a week.</p>
        </div>
      </div>
      <div ref={band} className="relative mt-4 overflow-hidden" style={{ height: 'max(300px, calc(100vw * 480 / 1400))' }}>
        <div className="absolute top-0 h-full" style={{ width: 'max(100%, 860px)', left: 'min(0px, calc(56vw - max(100vw, 860px) * 0.24))' }}>
          <div className="absolute inset-0" style={{ WebkitMaskImage: 'url(art/mask-tb2.png)', maskImage: 'url(art/mask-tb2.png)', WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }}>
            <motion.img src="art/hand_wide.webp" alt="Detail from Michelangelo's Creation of Adam, about 1512: an arm reaches in from the right, one finger pointing at the Vertex seal" loading="lazy"
              className="absolute top-0 h-full max-w-none object-cover" style={{ width: `${(1 + OVER) * 100}%`, left: `${-OVER * 100}%`, x: reach }} />
          </div>
          <div className="absolute z-[2] aspect-square w-[8.6%] min-w-[84px]" style={{ left: `${tipX - 2.2}%`, top: `${TIP_Y * 100}%`, transform: 'translate(-100%, -50%)' }}>
            <span ref={ring} aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-[var(--orange)] opacity-0" />
            <Seal size={140} className="!h-full !w-full" />
          </div>
        </div>
      </div>
      <div className="wrap relative z-[1] mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_contact" className="btn btn-orange !min-h-[54px] !px-6 !text-[16px]">Book a demo <Arrow /></a>
        <span className="t-mono text-[var(--ink-3)]">Read-only · Nothing leaves without your yes</span>
      </div>
    </section>
  );
}

export function Footer() {
  const word = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: word, offset: ['start end', 'end start'] });
  const pos = useTransform(scrollYProgress, [0, 1], reduce ? ['50% 46%', '50% 46%'] : ['50% 18%', '50% 74%']);
  return (
    <footer className="relative mt-32 pb-10 md:mt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <Framed hatch className="flex flex-col justify-between gap-8 p-6 md:col-span-6 md:p-8">
            <p className="relative z-[1] max-w-[30ch] text-[22px] leading-[1.3] tracking-[-0.02em]">Reads every system your team signs into, and tells you what needs you.</p>
            <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_footer" className="btn btn-ink relative z-[1] self-start">Book a demo <Arrow /></a>
          </Framed>
          <Framed hatch className="p-6 md:col-span-3 md:p-8">
            <p className="t-mono relative z-[1] text-[var(--ink-3)]">Product</p>
            <ul className="relative z-[1] mt-5 space-y-2.5 text-[16px]">
              <li><a className="actionable" href="#how">How it works</a></li>
              <li><a className="actionable" href="#systems">Systems</a></li>
              <li><a className="actionable" href="#features">What it does</a></li>
              <li><a className="actionable" href="#brain">Company brain</a></li>
            </ul>
          </Framed>
          <Framed hatch className="p-6 md:col-span-3 md:p-8">
            <p className="t-mono relative z-[1] text-[var(--ink-3)]">Company</p>
            <ul className="relative z-[1] mt-5 space-y-2.5 text-[16px]">
              <li><a className="actionable" href="#security">Security</a></li>
              <li><a className="actionable" href="#faq">Questions</a></li>
              <li><a className="actionable" href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_footer">Book a demo</a></li>
              <li><a className="actionable" href="#top">tryvertex.tech</a></li>
            </ul>
          </Framed>
        </div>
        <div className="mt-16 flex items-end gap-5 md:mt-20 md:gap-8">
          <motion.p ref={word} className="paint-text m-0 pb-[0.04em] text-[clamp(96px,19vw,292px)] font-bold leading-[0.8] tracking-[-0.06em]"
            style={{ backgroundImage: 'url(art/ivry.webp)', backgroundPosition: pos }}>Vertex</motion.p>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-[var(--line)] pt-5 font-mono text-[11.5px] leading-[1.6] text-[var(--ink-3)]">
          <span>© 2026 Vertex</span>
          <span>tryvertex.tech</span>
        </div>
      </div>
    </footer>
  );
}
