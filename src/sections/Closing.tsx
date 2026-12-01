// The closings: home's pointing hand, the dark panel on Product, Manufacturing and Security, and Company's. Home and
// Manufacturing say "Your team, minus the legwork.", Product and Security "Your next hire doesn't need a desk." (W05).
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Arrow, Framed, Seal, VRules } from '@/components/vx/primitives';
import { Heading } from '@/components/vx/motion';
import { CLOSING, COMPANY_CLOSING, TEAM_CLOSING } from '@/content/site';
import { BOOK } from '@/lib/links';
import { cn } from '@/lib/utils';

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
    <section id="demo" className="relative pt-sec">
      <VRules />
      <div className="wrap relative z-[1]">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <Heading lines={TEAM_CLOSING.lines} narrowLines={TEAM_CLOSING.narrowLines} className="text-[clamp(44px,7vw,108px)] leading-[0.94] tracking-[-0.05em] md:col-span-12" />
          <p className="t-lede md:col-span-5 md:col-start-8">{TEAM_CLOSING.sub}</p>
        </div>
      </div>
      <div ref={band} className="relative mt-4 overflow-hidden" style={{ height: 'max(300px, calc(100vw * 480 / 1400))' }}>
        <div className="absolute top-0 h-full" style={{ width: 'max(100%, 860px)', left: 'min(0px, calc(56vw - max(100vw, 860px) * 0.24))' }}>
          <div className="absolute inset-0" style={{ WebkitMaskImage: 'url(/art/mask-tb2.png)', maskImage: 'url(/art/mask-tb2.png)', WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }}>
            <motion.img src="/art/hand_wide.webp" alt="Detail from Michelangelo's Creation of Adam, about 1512: an arm reaches in from the right, one finger pointing at the Vertex seal" loading="lazy" decoding="async"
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
      </div>
    </section>
  );
}

/** The dark closing panel (like the problem section's dark bar). */
function DarkPanel({ heading, narrowLines, sub, children }: { heading: string | string[]; narrowLines?: string[]; sub: string; children: React.ReactNode }) {
  return (
    <section className="relative pt-sec">
      <VRules />
      <div className="wrap relative z-[1]">
        <Framed hatch dark className="grid grid-cols-1 gap-8 border-[var(--ink)] p-7 text-[var(--paper)] md:grid-cols-12 md:items-end md:p-12" style={{ background: 'var(--ink)' }}>
          <div className="relative z-[1] md:col-span-8">
            <Heading lines={heading} narrowLines={narrowLines} className="text-[clamp(40px,5.4vw,84px)] leading-[0.98] tracking-[-0.045em] text-[var(--paper)]" />
            <p className="mt-6 max-w-[48ch] text-[clamp(17px,1.35vw,19px)] leading-[1.55] text-[#cfc8bc]">{sub}</p>
          </div>
          <div className={cn('relative z-[1] flex flex-wrap gap-3 md:col-span-4 md:justify-end')}>{children}</div>
        </Framed>
      </div>
    </section>
  );
}

/** Product and Security: "Your next hire doesn't need a desk."; Manufacturing (`team`): "Your team, minus the legwork." */
export function DarkClosing({ team = false }: { team?: boolean }) {
  const c = team ? TEAM_CLOSING : CLOSING;
  return (
    <DarkPanel heading={c.lines} narrowLines={c.narrowLines} sub={c.sub}>
      <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_contact" className="btn btn-orange !min-h-[54px] !px-6 !text-[16px]">Book a demo <Arrow /></a>
    </DarkPanel>
  );
}

export function CompanyClosing() {
  const c = COMPANY_CLOSING;
  return (
    <DarkPanel heading={c.heading} narrowLines={c.narrowLines} sub={c.line}>
      <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_contact" className="btn btn-orange !min-h-[54px] !px-6 !text-[16px]">Book a demo <Arrow /></a>
      <a href={`mailto:${c.email}`} data-cta="contact_email" className="btn !min-h-[54px] border border-[rgba(238,234,227,0.4)] !px-6 !text-[16px] text-[var(--paper)] hover:border-[var(--paper)]">Email us</a>
    </DarkPanel>
  );
}
