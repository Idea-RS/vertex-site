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

export const LAYER_ART: Record<'proun' | 'klee', Art> = {
  proun: { src: '/art/proun.webp', alt: 'El Lissitzky, Proun, 1924: grey and black planes and an orange arc floating on paper', position: '50% 50%' },
  klee: { src: '/art/klee.webp', alt: 'Paul Klee, Castle and Sun, 1928: a town of coloured squares and triangles under a red sun', position: '50% 62%' },
};

/** How far below the screen's top pinned content starts: the nav's pill ends 64 px down (12 + 52, plus a phone's safe
 *  area), and 12 px more keeps text clear of its shadow. Nothing may sit under the nav (the layout check's nav rule). */
function navClear() {
  const bar = document.querySelector('header .pillbar');
  return Math.round((bar ? bar.getBoundingClientRect().bottom : 64) + 12);
}
const FOOT = 16;

function Layers({ index, art }: { index: string; art: Art }) {
  const ref = useRef<HTMLDivElement>(null);
  const col = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const n = HOW.layers.length;
  const [active, setActive] = useState(reduce ? n - 1 : 0);
  // From lg the section pins (the list opens one layer at a time as you scroll), but only while its text column fits
  // between the nav and the screen's foot. On a shorter screen (1440x786 and below, with this copy) it doesn't pin: the
  // list scrolls with every layer's text open, the stack holds still beside it below the nav, and a layer is lit once its
  // row passes the middle of the screen. Below lg it doesn't pin either and the stack sits under the list. A list that
  // opened and closed as you scrolled without pinning would move the page under the reader.
  const lg = useMedia('(min-width: 1024px)');
  const [fit, setFit] = useState({ fits: true, clear: 76 });
  useLayoutEffect(() => {
    const el = col.current;
    if (!lg || !el) return;
    const measure = () => {
      // the column's height with one layer's text open (the tallest), whatever is open now: a closed text still keeps
      // its padding, an open one adds its lines
      const opens = [...el.querySelectorAll<HTMLElement>('.vx-open')];
      const lines = opens.map((o) => { const r = document.createRange(); r.selectNodeContents(o.firstElementChild!); return r.getBoundingClientRect().height; });
      const pad = opens.length ? parseFloat(getComputedStyle(opens[0].firstElementChild!).paddingBottom) || 0 : 0;
      const h = el.offsetHeight - opens.reduce((s, o) => s + o.offsetHeight, 0) + opens.length * pad + Math.max(0, ...lines);
      const clear = navClear();
      const fits = h <= window.innerHeight - clear - FOOT;
      setFit((f) => (f.fits === fits && f.clear === clear ? f : { fits, clear }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [lg]);
  const pinned = lg && fit.fits;
  const held = lg && !fit.fits;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (reduce || held) return;
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * 5.2))));
  });
  useEffect(() => {
    if (reduce || !held || !list.current) return;
    const rows = [...list.current.children];
    const light = () => {
      const line = window.innerHeight * 0.55;
      let a = 0;
      rows.forEach((r, i) => { if (r.getBoundingClientRect().top < line) a = i; });
      setActive(a);
    };
    light();
    window.addEventListener('scroll', light, { passive: true });
    return () => window.removeEventListener('scroll', light);
  }, [reduce, held]);
  return (
    <div className="relative mt-16 md:mt-28">
      <Painting src={art.src} alt={art.alt} height="clamp(320px, 42vw, 600px)" position={art.position ?? '50% 50%'} mask="/art/mask-tb2.png" drift={0.14} />
      <div ref={ref} className={cn('relative [overflow-anchor:none]', pinned && 'h-[420vh]')}>
        <div className={cn('relative', pinned && 'sticky top-0 flex h-screen items-center')} style={pinned ? { paddingTop: fit.clear, paddingBottom: FOOT } : undefined}>
          <VRules />
          <div className={cn('wrap relative z-[1] grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6', pinned ? 'w-full py-0' : 'py-24')}>
            <div ref={col} className="lg:col-span-5">
              <Eyebrow index={index}>How it works</Eyebrow>
              <Heading lines={HOW.heading} className="t-h2 mt-8 max-w-[15ch] lg:!text-[clamp(34px,3.6vw,54px)]" />
              <p className="t-lede mt-5 max-w-[46ch]">{HOW.sub}</p>
              <ol ref={list} className="mt-8 border-t border-[var(--line)]">
                {HOW.layers.map((l, i) => {
                  const on = i === active;
                  return (
                    <li key={l.name} className="border-b border-[var(--line)]">
                      <button type="button" onClick={() => {
                        const el = ref.current; if (!el) return;
                        const behavior = reduce ? 'auto' : 'smooth';
                        if (held) {
                          const row = list.current?.children[i]; if (!row) return;
                          window.scrollTo({ top: row.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45, behavior });
                          return;
                        }
                        const top = el.getBoundingClientRect().top + window.scrollY;
                        window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / 5.2), behavior });
                      }} aria-expanded={on || !pinned} className="flex w-full items-baseline gap-4 py-3.5 text-left">
                        <span className={cn('t-mono w-6 shrink-0 transition-colors', on ? 'text-[var(--orange-ink)]' : 'text-[var(--ink-3)]')}>0{i + 1}</span>
                        <span className={cn('flex-1 text-[20px] tracking-[-0.02em] transition-colors', on ? 'text-[var(--ink)]' : 'text-[var(--ink-3)]')}>{l.name}</span>
                      </button>
                      {/* opens with a CSS grid-row transition: motion's frame-by-frame height animation cancelled Chromium's
                          smooth scrolls through this section (DEFERRED 6) */}
                      <div className="vx-open grid overflow-hidden" data-open={on || !pinned ? '' : undefined}>
                        <p className="t-body min-h-0 max-w-[46ch] pb-5 pl-10">{l.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="relative h-[440px] sm:h-[520px] lg:col-span-7 lg:h-auto" aria-hidden="true">
              {/* the full stack rises 112 px above its base, so the base sits that much low to centre all five layers;
                  when the section doesn't pin, the stack holds still below the nav while the list scrolls past */}
              <div className={cn('flex items-center justify-center lg:translate-y-28', held ? 'sticky' : 'absolute inset-0')}
                style={{ perspective: '1900px', ...(held ? { top: fit.clear, height: `calc(100vh - ${fit.clear + FOOT}px)` } : {}) }}>
                <div className="relative size-[min(58vw,320px)] sm:size-[340px] lg:size-[400px]" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(57deg) rotateZ(-40deg)' }}>
                  {HOW.layers.map((l, i) => {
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
    <div className="relative mt-8 md:mt-16">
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

export function HowItWorks({ index, id, art = LAYER_ART.proun }: { index: string; id?: string; art?: Art }) {
  return (
    <section id={id} className="relative">
      <Layers index={index} art={art} />
      <WatchClip />
    </section>
  );
}
