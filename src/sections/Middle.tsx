import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { ContainerScroll } from '@/components/aceternity/container-scroll-animation';
import { Safari } from '@/components/magicui/safari';
import { ClipSlot, Eyebrow, Framed, Logo, Painting, VertexMark, VRules } from '@/components/vx/primitives';
import { cn } from '@/lib/utils';

export function Reads() {
  return (
    <section id="how" className="relative mt-24 md:mt-32">
      <div className="pointer-events-none absolute inset-x-0 top-[50%] z-0 md:top-[30%]">
        <Painting src="art/lazare.webp" alt="" height="clamp(360px, 46vw, 680px)" position="50% 55%" drift={0.1} />
      </div>
      <div className="relative z-[1]">
        <ContainerScroll
          titleComponent={
            <div className="px-4 pb-6">
              <p className="t-mono text-[var(--ink-3)]"><span className="text-[var(--orange-ink)]">[03]</span>&nbsp;&nbsp;How it connects</p>
              <h2 className="t-h2 mx-auto mt-7 max-w-[16ch]">If your team can sign into it, Vertex can read it.</h2>
              <p className="t-lede mx-auto mt-6 max-w-[54ch]">Modern apps connect through their own connectors. Everything else, the old ERP, the supplier portal, that one custom system, Vertex reads screen by screen with its own read-only account. No integration project.</p>
            </div>
          }
        >
          <Safari url="app.tryvertex.tech" mode="simple" screen={
            <ClipSlot label="Demo clip · reading a supplier portal" note="Screen recording from the live demo: Vertex signs into a supplier portal with its own read-only account and reads the open POs." />
          } />
        </ContainerScroll>
      </div>
    </section>
  );
}

const LAYERS = [
  { name: 'Your systems', tag: 'Stays as it is', text: 'ERP, supplier portals, CRM, inbox and spreadsheets keep running exactly as they do today. Nothing is migrated or replaced.' },
  { name: 'Read-only access', tag: 'How it gets in', text: 'Vertex signs in with its own read-only account, or uses an app’s connector where there is one. It never edits a record.' },
  { name: 'Company brain', tag: 'What it builds', text: 'Every PO, order, email and promise date it reads is linked to the others and kept with its source and time.' },
  { name: 'Answers', tag: 'What you see', text: 'Ask a question, or open the daily brief: what’s at risk, ranked by customer impact, with the next step.' },
  { name: 'Your yes', tag: 'Who decides', text: 'Vertex drafts the supplier chase or the customer update. Each one waits for a person to approve it.' },
];

function PlateFace({ i }: { i: number }) {
  if (i === 0) return (
    <div className="grid grid-cols-4 gap-[10%] p-[14%] text-[var(--ink-2)]">
      {['sap', 'salesforce', 'microsoftoutlook', 'microsoftexcel', 'odoo', 'hubspot', 'gmail', 'slack'].map((l) => <Logo key={l} name={l} size={26} />)}
    </div>
  );
  if (i === 1) return (
    <div className="flex h-full flex-col justify-center gap-[7%] px-[14%]">
      {[0, 1, 2].map((k) => <div key={k} className="flex items-center gap-3"><span className="size-2.5 rounded-full border border-[var(--ink)]" /><span className="h-[6px] flex-1 bg-[rgba(20,18,16,0.14)]" /><span className="t-mono !text-[9px] text-[var(--ink-3)]">READ</span></div>)}
    </div>
  );
  if (i === 2) return (
    <svg viewBox="0 0 100 100" className="size-full p-[10%]" aria-hidden="true">
      {[[20, 25, 52, 40], [52, 40, 80, 22], [52, 40, 66, 74], [20, 25, 30, 70], [30, 70, 66, 74], [80, 22, 84, 62], [84, 62, 66, 74]].map(([a, b, c, d], k) => <line key={k} x1={a} y1={b} x2={c} y2={d} style={{ stroke: 'rgba(20,18,16,.45)', strokeWidth: 0.6 }} />)}
      {[[20, 25], [52, 40], [80, 22], [30, 70], [66, 74], [84, 62]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={k === 1 ? 4 : 2.6} style={{ fill: k === 1 ? 'var(--orange)' : 'var(--ink)' }} />)}
    </svg>
  );
  if (i === 3) return (
    <div className="flex h-full flex-col justify-center gap-[6%] px-[14%]">
      {[0, 1, 2].map((k) => <div key={k} className="flex h-[16%] items-center gap-3 border border-[rgba(20,18,16,.3)] bg-[rgba(255,255,255,.5)] px-3"><span className={cn('size-2', k === 0 ? 'bg-[var(--orange)]' : 'bg-[rgba(20,18,16,.3)]')} /><span className="h-[5px] flex-1 bg-[rgba(20,18,16,.16)]" /></div>)}
    </div>
  );
  return (
    <div className="flex h-full items-center justify-center gap-3">
      <span className="t-mono border border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 !text-[11px] text-[var(--paper)]">Approve</span>
      <span className="t-mono border border-[var(--ink)] px-4 py-2.5 !text-[11px]">Hold</span>
    </div>
  );
}

export function Layers() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(reduce ? 4 : 0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduce) return;
    setActive(Math.min(4, Math.max(0, Math.floor(v * 5.2))));
  });
  return (
    <section id="layers" className="relative mt-16 md:mt-28">
      <Painting src="art/proun.webp" alt="El Lissitzky, Proun, 1924: grey and black planes and an orange arc floating on paper" height="clamp(320px, 42vw, 600px)" position="50% 50%" mask="art/mask-tb2.png" drift={0.14} />
      <div ref={ref} className="relative lg:h-[420vh]">
        <div className="relative lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
          <VRules />
          <div className="wrap relative z-[1] grid grid-cols-1 gap-12 py-24 lg:grid-cols-12 lg:gap-6 lg:py-0">
            <div className="lg:col-span-5">
              <Eyebrow index="04">Where Vertex sits</Eyebrow>
              <h2 className="t-h2 mt-8 max-w-[14ch]">A layer over the systems you already have.</h2>
              <ol className="mt-10 border-t border-[var(--line)]">
                {LAYERS.map((l, i) => {
                  const on = i === active;
                  return (
                    <li key={l.name} className="border-b border-[var(--line)]">
                      <button type="button" onClick={() => {
                        const el = ref.current; if (!el) return;
                        const top = el.getBoundingClientRect().top + window.scrollY;
                        window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / 5.2), behavior: reduce ? 'auto' : 'smooth' });
                      }} aria-expanded={on} className="flex w-full items-baseline gap-4 py-4 text-left">
                        <span className={cn('t-mono w-6 shrink-0 transition-colors', on ? 'text-[var(--orange-ink)]' : 'text-[var(--ink-3)]')}>0{i + 1}</span>
                        <span className={cn('flex-1 text-[20px] tracking-[-0.02em] transition-colors', on ? 'text-[var(--ink)]' : 'text-[var(--ink-3)]')}>{l.name}</span>
                        <span className="t-mono hidden text-[var(--ink-3)] sm:block">{l.tag}</span>
                      </button>
                      <motion.div initial={false} animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <p className="t-body max-w-[46ch] pb-5 pl-10">{l.text}</p>
                      </motion.div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="relative h-[440px] sm:h-[520px] lg:col-span-7 lg:h-[680px]" aria-hidden="true">
              <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '1900px' }}>
                <div className="relative size-[min(58vw,320px)] sm:size-[340px] lg:size-[400px]" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(57deg) rotateZ(-40deg)' }}>
                  {LAYERS.map((l, i) => {
                    const shown = i <= active;
                    const on = i === active;
                    return (
                      <motion.div key={l.name} initial={false}
                        animate={{ opacity: shown ? 1 : 0, z: shown ? i * 62 + (on ? 18 : 0) : i * 62 + 160 }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                        className="absolute inset-0 border"
                        style={{
                          transformStyle: 'preserve-3d',
                          background: on ? 'rgba(250,247,242,0.9)' : 'rgba(246,243,238,0.66)',
                          borderColor: on ? 'var(--orange)' : 'rgba(20,18,16,0.28)',
                          boxShadow: '0 30px 60px -30px rgba(20,18,16,0.45)',
                        }}>
                        <span className="t-mono absolute left-3 top-2.5 !text-[10px] text-[var(--ink-3)]">0{i + 1} · {l.name}</span>
                        {i === 4 && <span className="absolute right-3 top-2"><VertexMark size={18} /></span>}
                        <div className="absolute inset-0 pt-6"><PlateFace i={i} /></div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { title: 'Ask it anything.', text: 'One question across your ERP, supplier portals, CRM and inbox. The answer shows where every fact came from.', clip: 'Demo clip · asking a question' },
  { title: 'Finds what is slipping.', text: 'Customer orders at risk, ranked by how much they matter.', clip: 'Demo clip · orders at risk' },
  { title: 'Morning cards.', text: 'A short brief at 7:00 AM with what needs you today.', clip: 'Demo clip · the morning cards' },
  { title: 'Drafts that wait for you.', text: 'Supplier chases and customer updates, ready to go after your yes.', clip: 'Demo clip · approving a draft' },
  { title: 'Every fact has a source.', text: 'Open the screen, record or email behind any line.', clip: 'Demo clip · following a source' },
];

/** A demo clip in its own inset frame. Pass `src` once the recording exists and it plays muted on a loop. */
function Clip({ label, src, className }: { label: string; src?: string; className?: string }) {
  return (
    <div className={cn('relative overflow-hidden border border-[var(--line)] bg-[var(--paper-3)] shadow-[0_24px_48px_-32px_rgba(20,18,16,0.45)]', className)}>
      {src
        ? <video className="size-full object-cover" src={src} autoPlay muted loop playsInline aria-label={label} />
        : <ClipSlot label={label} note="Screen recording from the live demo goes here." />}
    </div>
  );
}

export function Features() {
  const [first, ...rest] = FEATURES;
  return (
    <section id="features" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="05">What it does</Eyebrow>
        <h2 className="t-h2 mt-8 max-w-[20ch]"><span className="text-[var(--ink-3)]">It reads everything.</span> Then it gets to work.</h2>
      </div>
      {/* The bento runs wider than the text column so each demo is big enough to read */}
      <div className="relative z-[1] mx-auto mt-14 grid w-full max-w-[1680px] grid-cols-1 gap-3 px-3 md:px-6 lg:grid-cols-2">
        <Framed hatch className="bg-[var(--paper-2)] lg:col-span-2">
          <div className="relative z-[1] flex flex-col gap-2 p-5 md:flex-row md:items-end md:justify-between md:gap-10 md:p-7">
            <h3 className="t-h3 !text-[clamp(24px,2.2vw,32px)]">{first.title}</h3>
            <p className="t-body max-w-[52ch] md:text-right">{first.text}</p>
          </div>
          <div className="relative z-[1] px-2 pb-2 md:px-3 md:pb-3">
            <Clip label={first.clip} className="aspect-[16/10] md:aspect-[16/9]" />
          </div>
        </Framed>
        {rest.map((f) => (
          <Framed key={f.title} hatch className="flex flex-col bg-[var(--paper-2)]">
            <div className="relative z-[1] p-5 md:p-7">
              <h3 className="t-h3 !text-[clamp(22px,1.9vw,28px)]">{f.title}</h3>
              <p className="t-body mt-2 max-w-[44ch]">{f.text}</p>
            </div>
            <div className="relative z-[1] mt-auto px-2 pb-2 md:px-3 md:pb-3">
              <Clip label={f.clip} className="aspect-[16/10]" />
            </div>
          </Framed>
        ))}
      </div>
    </section>
  );
}
