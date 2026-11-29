// Product 03, Build a coworker: the example prompt types itself out once, then a thin line fills across the five
// steps as the section scrolls, turning each step's number orange as it arrives.
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Framed, VertexMark, VRules } from '@/components/vx/primitives';
import { useArmed } from '@/components/vx/motion';
import { BUILD } from '@/content/sections';
import { SectionHead } from './parts';
import { cn } from '@/lib/utils';

const CHAR_MS = 30;

/**
 * The prompt. Its whole text is in the DOM from the start (screen readers read it whole); the part not yet typed is
 * transparent, so nothing moves. Time only counts while the page is visible, so a background tab doesn't skip ahead.
 */
function Prompt() {
  const [ref, armed] = useArmed<HTMLDivElement>(1);
  const text = BUILD.prompt;
  const [shown, setShown] = useState<number | null>(null); // null: all of it
  useEffect(() => {
    const el = ref.current;
    if (!armed || !el) return;
    setShown(0);
    let raf = 0;
    let elapsed = 0;
    let last = 0;
    const tick = (t: number) => {
      if (last) elapsed += Math.min(t - last, 64); // a frame after a hidden stretch counts as one frame
      last = t;
      const n = Math.min(text.length, Math.floor(elapsed / CHAR_MS));
      setShown(n);
      if (n < text.length) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); raf = requestAnimationFrame(tick); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [armed, ref, text]);
  const n = shown ?? text.length;
  const typing = shown !== null && n < text.length;
  return (
    <div ref={ref}>
      <Framed className="flex items-start gap-4 bg-[var(--paper-3)] px-5 py-5 md:px-6">
        <span className="mt-1 shrink-0"><VertexMark size={22} /></span>
        <p className="min-w-0 flex-1 text-[clamp(18px,1.55vw,22px)] leading-[1.4] tracking-[-0.015em] text-[var(--ink)]">
          <span>{text.slice(0, n)}</span>
          {typing && <span aria-hidden="true" className="vx-caret" />}
          <span className="opacity-0">{text.slice(n)}</span>
        </p>
      </Framed>
    </div>
  );
}

export function Build({ index }: { index: string }) {
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const steps = BUILD.steps.length;
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const fill = useTransform(scrollYProgress, [0.2, 0.7], reduce ? [1, 1] : [0, 1]);
  const [lit, setLit] = useState(reduce ? steps : 0);
  useMotionValueEvent(fill, 'change', (v) => {
    if (reduce) return;
    setLit(Math.min(steps, Math.floor(v * steps + 0.9)));
  });
  return (
    <section id="build" ref={section} className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <SectionHead index={index} label="Build a coworker" heading={BUILD.heading} sub={BUILD.sub} />
        <div className="mt-14"><Prompt /></div>
        <div className="relative mt-3">
          {/* the progress line: across the row on wide screens, down the column on phones */}
          <span aria-hidden="true" className="absolute inset-x-0 top-0 z-[2] hidden h-[2px] bg-[var(--line)] lg:block">
            <motion.span className="block h-full origin-left bg-[var(--orange)]" style={{ scaleX: fill }} />
          </span>
          <span aria-hidden="true" className="absolute inset-y-0 left-0 z-[2] w-[2px] bg-[var(--line)] lg:hidden">
            <motion.span className="block h-full w-full origin-top bg-[var(--orange)]" style={{ scaleY: fill }} />
          </span>
          <ol className="grid grid-cols-1 gap-3 lg:grid-cols-5">
            {BUILD.steps.map((s, i) => (
              <li key={s.name}>
                <Framed hatch className="h-full p-5 md:p-6">
                  <p className={cn('t-mono relative z-[1] transition-colors duration-500', i < lit ? 'text-[var(--orange-ink)]' : 'text-[var(--ink-3)]')}>0{i + 1}</p>
                  <h3 className="t-h3 relative z-[1] mt-5">{s.name}</h3>
                  <p className="t-body relative z-[1] mt-3">{s.text}</p>
                </Framed>
              </li>
            ))}
          </ol>
        </div>
        <p className="t-body mt-6 max-w-[60ch]">{BUILD.footnote}</p>
      </div>
    </section>
  );
}
