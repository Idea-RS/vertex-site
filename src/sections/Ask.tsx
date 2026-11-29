// Product 02, Ask anything: the "Where it answers" chips, the example questions cycling, the shortcut keycap, a clip.
import { useEffect, useRef, useState } from 'react';
import { motion, useAnimate, useReducedMotion } from 'motion/react';
import { Framed, VRules } from '@/components/vx/primitives';
import { EASE, Rise, useArmed } from '@/components/vx/motion';
import { Clip } from '@/components/vx/Clip';
import { ASK } from '@/content/sections';
import { SectionHead } from './parts';
import { cn } from '@/lib/utils';

const isMac = () => /Mac|iPhone|iPad|iPod/i.test((navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform || navigator.platform || navigator.userAgent);

/** The shortcut: ⌘K on a Mac, Ctrl K elsewhere. It presses once (scale 0.96 and back) when the panel enters. */
function Keycap({ press }: { press: boolean }) {
  const [mac, setMac] = useState(false);
  const [scope, animate] = useAnimate();
  useEffect(() => setMac(isMac()), []);
  useEffect(() => {
    if (press && scope.current) void animate(scope.current, { scale: [1, 0.96, 1] }, { duration: 0.42, ease: EASE, delay: 0.25 });
  }, [press, animate, scope]);
  return (
    <kbd ref={scope} className="inline-flex h-10 min-w-[74px] shrink-0 items-center justify-center border border-[rgba(20,18,16,.3)] border-b-[3px] bg-[var(--paper)] px-3 font-mono text-[14px] font-medium text-[var(--ink)] shadow-[0_2px_0_rgba(20,18,16,.08)]">
      {mac ? '⌘K' : 'Ctrl K'}
    </kbd>
  );
}

/** The example questions, one at a time, crossfading every 3 seconds; paused on hover, on focus and while the page is hidden. */
function Questions() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(0); // hover and focus each add one
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const on = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
  useEffect(() => {
    if (reduce || held > 0 || hidden) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ASK.questions.length), 3000);
    return () => window.clearInterval(t);
  }, [reduce, held, hidden]);
  if (reduce) {
    return <ul className="space-y-2">{ASK.questions.map((q) => <li key={q} className="text-[clamp(18px,1.5vw,21px)] leading-[1.35] tracking-[-0.015em]">{q}</li>)}</ul>;
  }
  const hold = (d: number) => () => setHeld((h) => Math.max(0, h + d));
  return (
    <div role="group" aria-label="Example questions" tabIndex={0} className="min-w-0 flex-1 outline-offset-4"
      onPointerEnter={hold(1)} onPointerLeave={hold(-1)} onFocus={hold(1)} onBlur={hold(-1)}>
      <ul className="sr-only">{ASK.questions.map((q) => <li key={q}>{q}</li>)}</ul>
      <div aria-hidden="true" className="grid [grid-template-areas:'q']">
        {ASK.questions.map((q, k) => (
          <motion.p key={q} initial={false} animate={{ opacity: k === i ? 1 : 0, y: k === i ? 0 : 4 }} transition={{ duration: 0.5, ease: EASE }}
            className="[grid-area:q] self-center text-[clamp(18px,1.5vw,21px)] leading-[1.35] tracking-[-0.015em]">{q}</motion.p>
        ))}
      </div>
    </div>
  );
}

export function Ask({ index }: { index: string }) {
  const [panel, armed] = useArmed<HTMLDivElement>(1);
  const [entered, setEntered] = useState(false);
  const reduce = useReducedMotion();
  const seen = useRef(false);
  useEffect(() => {
    const el = panel.current;
    if (!el || reduce || !armed) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen.current) { seen.current = true; setEntered(true); io.disconnect(); }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [armed, reduce, panel]);
  return (
    <section id="ask" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <SectionHead index={index} label="Ask anything" heading={ASK.heading} sub={ASK.sub} />
        <Rise className="mt-14">
          <div ref={panel}>
            <Framed hatch className="grid grid-cols-1 gap-6 p-5 md:p-7 lg:grid-cols-12 lg:gap-8">
              <div className="relative z-[1] flex flex-col gap-7 lg:col-span-6">
                <div>
                  <p className="t-mono text-[var(--ink-3)]">{ASK.whereLabel}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {ASK.where.map((w) => <li key={w} className="border border-[var(--line)] bg-[rgba(255,255,255,.35)] px-3 py-1.5 text-[14px] text-[var(--ink-2)]">{w}</li>)}
                  </ul>
                </div>
                <Framed className="flex items-center gap-4 bg-[var(--paper-3)] p-4 md:p-5">
                  <Keycap press={entered} />
                  <Questions />
                </Framed>
                <p className={cn('mt-auto text-[clamp(19px,1.6vw,22px)] leading-[1.3] tracking-[-0.02em]')}>{ASK.kicker}</p>
              </div>
              <div className="relative z-[1] lg:col-span-6">
                <Clip label="Demo clip · asking from any screen" className="aspect-[16/10]" />
              </div>
            </Framed>
          </div>
        </Rise>
      </div>
    </section>
  );
}
