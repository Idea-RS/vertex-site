// "How it works" (home 03, Product 01): the layer stack, then the browser clip (Aceternity's container scroll).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { ContainerScroll } from '@/components/aceternity/container-scroll-animation';
import { Safari } from '@/components/magicui/safari';
import { Eyebrow, Logo, Painting, VertexMark, VRules } from '@/components/vx/primitives';
import { Clip } from '@/components/vx/Clip';
import { Heading, useMedia } from '@/components/vx/motion';
import { HOW } from '@/content/sections';
import { cn } from '@/lib/utils';

/** The plates' faces (W02's, re-ordered for the new layers). Decorative. */
function PlateFace({ i }: { i: number }) {
  if (i === 0) return (
    <div className="grid grid-cols-4 gap-[10%] p-[14%] text-[var(--ink-2)]">
      {['sap', 'salesforce', 'microsoftoutlook', 'microsoftexcel', 'odoo', 'hubspot', 'gmail', 'slack'].map((l) => <Logo key={l} name={l} size={26} />)}
    </div>
  );
  if (i === 1) return (
    <svg viewBox="0 0 100 100" className="size-full p-[10%]" aria-hidden="true">
      {[[20, 25, 52, 40], [52, 40, 80, 22], [52, 40, 66, 74], [20, 25, 30, 70], [30, 70, 66, 74], [80, 22, 84, 62], [84, 62, 66, 74]].map(([a, b, c, d], k) => <line key={k} x1={a} y1={b} x2={c} y2={d} style={{ stroke: 'rgba(20,18,16,.45)', strokeWidth: 0.6 }} />)}
      {[[20, 25], [52, 40], [80, 22], [30, 70], [66, 74], [84, 62]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={k === 1 ? 4 : 2.6} style={{ fill: k === 1 ? 'var(--orange)' : 'var(--ink)' }} />)}
    </svg>
  );
  if (i === 2) return (
    <div className="flex h-full flex-col justify-center gap-[6%] px-[14%]">
      {[0, 1, 2].map((k) => <div key={k} className="flex h-[16%] items-center gap-3 border border-[rgba(20,18,16,.3)] bg-[rgba(255,255,255,.5)] px-3"><span className={cn('size-2', k === 0 ? 'bg-[var(--orange)]' : 'bg-[rgba(20,18,16,.3)]')} /><span className="h-[5px] flex-1 bg-[rgba(20,18,16,.16)]" /></div>)}
    </div>
  );
  if (i === 3) return (
    <div className="flex h-full flex-col justify-center gap-[7%] px-[14%]">
      {[0, 1, 2].map((k) => <div key={k} className="flex items-center gap-3"><span className="size-2.5 rounded-full border border-[var(--ink)]" /><span className="h-[6px] flex-1 bg-[rgba(20,18,16,0.14)]" /><span className="t-mono !text-[9px] text-[var(--ink-3)]">DRAFT</span></div>)}
    </div>
  );
  return (
    <div className="flex h-full items-center justify-center gap-3">
      <span className="t-mono border border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 !text-[11px] text-[var(--paper)]">Approve</span>
      <span className="t-mono border border-[var(--ink)] px-4 py-2.5 !text-[11px]">Hold</span>
    </div>
  );
}

export type Art = { src: string; alt: string; position?: string };

export const LAYER_ART: Record<'proun', Art> = {
  proun: { src: '/art/proun.webp', alt: 'El Lissitzky, Proun, 1924: grey and black planes and an orange arc floating on paper', position: '50% 50%' },
};

/** How far below the screen's top pinned content starts: the nav's pill ends 64 px down (12 + 52, plus a phone's safe
 *  area), and 12 px more keeps text clear of its shadow. Nothing may sit under the nav (the layout check's nav rule). */
function navClear() {
  const bar = document.querySelector('header .pillbar');
  return Math.round((bar ? bar.getBoundingClientRect().bottom : 64) + 12);
}
const FOOT = 16;
/** Scroll per step while pinned: five steps, 480 px each, so the section holds for 2,400 px and lets go only after step
 *  5 has had its full 480 px. */
const STEP = 480;
const EASE = 'cubic-bezier(.22,1,.36,1)';

/** Pinned, the column's sizes follow the screen's height (capped at the usual sizes), so eyebrow, heading, subline, five
 *  titles and the tallest open text fit between the nav and the foot from 640 px tall. */
const FIT = {
  heading: 'mt-[clamp(12px,2.6vh,32px)] lg:!text-[clamp(32px,min(3.6vw,calc(10vh_-_22px)),54px)]',
  sub: 'mt-[clamp(8px,1.6vh,20px)] lg:!text-[clamp(16px,min(1.35vw,2.6vh),19px)]',
  list: 'mt-[clamp(12px,2.6vh,32px)]',
  row: 'py-[clamp(6px,1.5vh,14px)]',
  text: 'pb-[clamp(10px,2vh,20px)]',
};

function Layers({ index, art }: { index: string; art: Art | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const n = HOW.layers.length;
  const [active, setActive] = useState(reduce ? n - 1 : 0);
  // From lg and 640 px tall, with motion, the section pins from its top (12 px below the nav) for five steps of STEP px:
  // only the active step's text shows, the others collapse to their titles, and the stack and the open step change
  // together. The rows move by transform over a list of fixed height, so nothing outside it moves (no layout shift);
  // collapsed texts are only transparent, so screen readers and search still read them.
  // Otherwise (under 640 px tall, or reduced motion) it doesn't pin: every step's text is open, the list scrolls, the
  // stack is sticky beside it below the nav, and a step lights once its row passes 55% of the screen (with reduced
  // motion all five stay shown). Below lg it doesn't pin either and the stack sits under the list.
  const lg = useMedia('(min-width: 1024px)');
  const tall = useMedia('(min-height: 640px)');
  const pinned = lg && tall && !reduce;
  const held = lg && !pinned;
  const [clear, setClear] = useState(76);
  useEffect(() => {
    const on = () => setClear(navClear());
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  // Pinned: each row's title height and open-text height, measured at the column's width.
  const [rows, setRows] = useState<{ title: number[]; text: number[] } | null>(null);
  useLayoutEffect(() => {
    const ol = list.current;
    if (!pinned || !ol) { setRows(null); return; }
    const items = [...ol.children].filter((c): c is HTMLElement => c.tagName === 'LI');
    const measure = () => {
      const title = items.map((li) => (li.firstElementChild as HTMLElement).offsetHeight);
      const text = items.map((li) => (li.lastElementChild as HTMLElement).offsetHeight);
      setRows((r) => (r && r.title.join() === title.join() && r.text.join() === text.join() ? r : { title, text }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    items.forEach((li) => ro.observe(li));
    return () => ro.disconnect();
  }, [pinned]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduce || held) return;
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * (pinned ? n : 5.2)))));
  });
  useEffect(() => {
    if (reduce || !held || !list.current) return;
    const items = [...list.current.children];
    const light = () => {
      const line = window.innerHeight * 0.55;
      let a = 0;
      items.forEach((r, i) => { if (r.getBoundingClientRect().top < line) a = i; });
      setActive(a);
    };
    light();
    window.addEventListener('scroll', light, { passive: true });
    return () => window.removeEventListener('scroll', light);
  }, [reduce, held]);
  /** Scroll to step i: pinned, the middle of its STEP; not pinned, its row at 45% of the screen. */
  const go = (i: number, behavior: ScrollBehavior) => {
    const el = ref.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (pinned) { window.scrollTo({ top: top + STEP * (i + 0.5), behavior }); return; }
    if (held) {
      const row = list.current?.children[i]; if (!row) return;
      window.scrollTo({ top: row.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45, behavior });
      return;
    }
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / 5.2), behavior });
  };
  // Pinned row positions: titles stacked, the active step's text open under its title, the closing rule under all.
  const y = (i: number) => (rows ? rows.title.slice(0, i).reduce((s, h) => s + h, 0) + (i > active ? rows.text[active] : 0) : 0);
  const listH = rows ? rows.title.reduce((s, h) => s + h, 0) + Math.max(...rows.text) : undefined;
  const move = `transform .45s ${EASE}`;
  return (
    // with no band of its own (Product: Proun is its hero, and two paintings never sit in a row) the section rises over
    // the hero painting's faded foot: the hero's painting is clamp(380px, 54vw, 760px) tall, and the eyebrow lands at
    // 84% of it, the heading from about 88% (dark ink there reads at 8:1 or better)
    <div className={cn('relative', art ? 'mt-16 md:mt-28' : 'z-[1] -mt-[calc(clamp(60.8px,8.64vw,121.6px)_+_76px)]')}>
      {art && <Painting src={art.src} alt={art.alt} height="clamp(320px, 42vw, 600px)" position={art.position ?? '50% 50%'} mask="/art/mask-tb2.png" drift={0.14} />}
      <div ref={ref} data-pin={pinned ? 2 : undefined} className="relative [overflow-anchor:none]" style={pinned ? { height: `calc(100vh + ${n * STEP}px)` } : undefined}>
        <div className={cn('relative', pinned && 'sticky top-0 h-screen')} style={pinned ? { paddingTop: clear, paddingBottom: FOOT } : art ? undefined : { paddingTop: 76 }}>
          <VRules />
          <div className={cn('wrap relative z-[1] grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6', pinned ? 'py-0' : 'py-24')}>
            <div className="lg:col-span-5">
              <Eyebrow index={index} onArt={!art}>How it works</Eyebrow>
              <Heading lines={HOW.heading} className={cn('t-h2 max-w-[15ch]', pinned ? FIT.heading : 'mt-8 lg:!text-[clamp(34px,3.6vw,54px)]')} />
              <p className={cn('t-lede max-w-[46ch]', pinned ? FIT.sub : 'mt-5')}>{HOW.sub}</p>
              <ol ref={list} className={cn(pinned ? cn('relative', FIT.list) : 'mt-8 border-t border-[var(--line)]')} style={pinned ? { height: listH } : undefined}>
                {HOW.layers.map((l, i) => {
                  const on = i === active;
                  return (
                    <li key={l.name} className={cn('border-[var(--line)]', pinned ? 'absolute inset-x-0 top-0 border-t' : 'border-b')}
                      style={pinned ? { transform: `translateY(${y(i)}px)`, transition: move } : undefined}>
                      <button type="button" onClick={() => go(i, reduce ? 'auto' : 'smooth')}
                        onFocus={(e) => { if (pinned && e.currentTarget.matches(':focus-visible')) requestAnimationFrame(() => go(i, 'auto')); }}
                        aria-current={on && !reduce ? 'step' : undefined}
                        className={cn('flex w-full items-baseline gap-4 text-left', pinned ? FIT.row : 'py-3.5')}>
                        <span className={cn('t-mono w-6 shrink-0 transition-colors', on ? 'text-[var(--orange-ink)]' : 'text-[var(--ink-3)]')}>0{i + 1}</span>
                        <span className={cn('flex-1 text-[20px] leading-[1.3] tracking-[-0.02em] transition-colors', on ? 'text-[var(--ink)]' : 'text-[var(--ink-3)]')}>{l.name}</span>
                      </button>
                      {/* pinned, a closed step's text is only transparent: still read by screen readers and search */}
                      <p className={cn('t-body max-w-[46ch] pl-10', pinned ? FIT.text : 'pb-5')}
                        style={pinned ? { opacity: on ? 1 : 0, transition: on ? `opacity .35s ${EASE} .12s` : 'opacity .15s linear', pointerEvents: on ? undefined : 'none' } : undefined}>{l.text}</p>
                    </li>
                  );
                })}
                {pinned && <span aria-hidden="true" className="absolute inset-x-0 top-0 border-t border-[var(--line)]" style={{ transform: `translateY(${y(n)}px)`, transition: move }} />}
              </ol>
            </div>
            <div className="relative h-[440px] sm:h-[520px] lg:col-span-7 lg:h-auto" aria-hidden="true">
              {/* the full stack rises 112 px above its base, so the base sits that much low to centre all five layers;
                  when the section doesn't pin, the stack holds still below the nav while the list scrolls past */}
              <div className={cn('flex items-center justify-center lg:translate-y-28', held ? 'sticky' : 'absolute inset-0')}
                style={{ perspective: '1900px', ...(held ? { top: clear, height: `calc(100vh - ${clear + FOOT}px)` } : {}) }}>
                <div className="relative size-[min(58vw,320px)] sm:size-[340px] lg:size-[min(400px,58vh)]" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(57deg) rotateZ(-40deg)' }}>
                  {HOW.layers.map((l, i) => {
                    const shown = i <= active;
                    const on = i === active;
                    // a plate drops 30 above its place as it comes in (160 before W04's nav rule: on short screens the
                    // top plate started behind the nav)
                    return (
                      <motion.div key={l.name} initial={false}
                        animate={{ opacity: shown ? 1 : 0, z: shown ? i * 62 + (on ? 18 : 0) : i * 62 + 30 }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                        className="absolute inset-0 border"
                        style={{
                          transformStyle: 'preserve-3d',
                          background: on ? 'rgba(250,247,242,0.9)' : 'rgba(246,243,238,0.66)',
                          borderColor: on ? 'var(--orange)' : 'rgba(20,18,16,0.28)',
                          boxShadow: '0 30px 60px -30px rgba(20,18,16,0.45)',
                        }}>
                        <span className="t-mono absolute left-3 top-2.5 !text-[10px] text-[var(--ink-3)]">0{i + 1} · {l.name.replace(/\.$/, '')}</span>
                        {i === n - 1 && <span className="absolute right-3 top-2"><VertexMark size={18} /></span>}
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
    </div>
  );
}

/** The browser clip. `#watch` is where home's "Watch it work" scrolls once the clip has a recording (centred, where
 *  the card is flat); until then the hero's button reads "See how it works" and scrolls to the section. */
function WatchClip() {
  return (
    // the card's container (Aceternity's) is a fixed 54rem / 76rem with the header and card centred in it; the spare band
    // above and below is taken up here, so no stretch around the clip passes 40% of the screen (the layout check)
    <div className="relative -mt-[60px] -mb-[110px] md:mt-0 md:-mb-[160px]">
      <div className="pointer-events-none absolute inset-x-0 top-[50%] z-0 md:top-[30%]">
        <Painting src="/art/lazare.webp" alt="" height="clamp(360px, 46vw, 680px)" position="50% 55%" drift={0.1} />
      </div>
      <div id="watch" className="relative z-[1]">
        <ContainerScroll
          titleComponent={
            <div className="px-4 pb-6">
              <Heading as="h3" lines={HOW.clip.heading} center className="t-h2 mx-auto max-w-[16ch] text-center" />
              <p className="t-lede mx-auto mt-6 max-w-[54ch]">{HOW.clip.sub}</p>
            </div>
          }
        >
          <Safari url="app.tryvertex.tech" mode="simple" screen={
            <Clip label="Demo clip · watching it work" src={HOW.clip.src} poster={HOW.clip.poster} className="size-full border-0 shadow-none" />
          } />
        </ContainerScroll>
      </div>
    </div>
  );
}

export function HowItWorks({ index, id, art = LAYER_ART.proun }: { index: string; id?: string; art?: Art | null }) {
  return (
    <section id={id} className="relative">
      <Layers index={index} art={art} />
      <WatchClip />
    </section>
  );
}
