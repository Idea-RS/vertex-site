import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'motion/react';
import { Marquee } from '@/components/magicui/marquee';
import { Arrow, Eyebrow, Framed, Logo, VRules } from '@/components/vx/primitives';
import { Heading, Rise, useMedia } from '@/components/vx/motion';
import { STRIP_LABEL, STRIP_ROWS, SYSTEMS, SYSTEMS_SECTION, type Sys } from '@/content/systems';
import { cn } from '@/lib/utils';
import { BOOK } from '@/lib/links';
import { KickerRow } from './parts';

const nameClass = (s: Sys) =>
  s.wordmark === 'caps' ? 'text-[13px] font-semibold uppercase tracking-[0.16em]'
    : s.wordmark === 'wide' ? 'text-[16px] font-bold tracking-[0.02em]'
    : 'text-[15.5px] font-medium tracking-[-0.03em]';

/** One app as a framed tile: logo and name centred, the tile as wide as its name. */
function Tile({ s }: { s: Sys }) {
  return (
    <Framed hatch className="flex h-16 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-[var(--paper)] px-7 text-[var(--ink-2)] transition-colors duration-200 hover:text-[var(--ink)] md:h-20 md:px-9">
      {s.logo && <Logo name={s.logo} size={20} className="relative z-[1]" />}
      <span className={cn('relative z-[1]', nameClass(s))}>{s.name}</span>
    </Framed>
  );
}

const BY_NAME = Object.fromEntries(SYSTEMS.map((s) => [s.name, s]));
const SPEED = 30; // px a second, the same for every row, so the rows move as one grid
const GAP = 12; // the site's grid gap, between tiles and between rows
const OFFSET = { wide: [0, 0.46, 0.21], phone: [0, 0.5] }; // how far into its loop each row starts

/**
 * One row: Magic UI's Marquee with the row's tiles. Its loop length is measured (one copy plus a gap), so its duration
 * is that length at SPEED; it repeats enough copies to cover the screen with one to spare.
 */
function StripRow({ names, offset }: { names: string[]; offset: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [loop, setLoop] = useState({ w: names.length * 170, repeat: 3 });
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const measure = () => {
      const copy = root.querySelector<HTMLElement>('.animate-marquee');
      if (!copy) return;
      const w = copy.offsetWidth;
      const repeat = Math.max(2, Math.ceil(root.offsetWidth / (w + GAP)) + 1);
      setLoop((l) => (l.w === w && l.repeat === repeat ? l : { w, repeat }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    const copy = root.querySelector('.animate-marquee');
    if (copy) ro.observe(copy);
    return () => ro.disconnect();
  }, []);
  const duration = (loop.w + GAP) / SPEED;
  return (
    <div ref={ref}>
      <Marquee repeat={loop.repeat} className="p-0 [&>div]:[animation-delay:var(--delay)]"
        style={{ '--gap': `${GAP}px`, '--duration': `${duration}s`, '--delay': `${-offset * duration}s` } as CSSProperties}>
        {names.map((n) => <Tile key={n} s={BY_NAME[n]} />)}
      </Marquee>
    </div>
  );
}

/**
 * Home, under the hero: the 18 apps as a grid of tiles moving slowly left (three rows on desktop, two on phones). It
 * pauses on hover, on focus and while the tab is hidden (site.css, `.vx-strip`), all rows together. Under reduced
 * motion: a still grid that wraps.
 */
export function SystemsStrip() {
  const reduce = useReducedMotion();
  const wide = useMedia('(min-width: 768px)');
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const on = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
  const rows = wide ? STRIP_ROWS.wide : STRIP_ROWS.phone;
  const offsets = wide ? OFFSET.wide : OFFSET.phone;
  return (
    <section aria-labelledby="strip-label" className="relative pt-10 md:pt-14">
      <div className="wrap relative z-[1]">
        <p id="strip-label" className="text-center text-[15px] text-[var(--ink-2)]">{STRIP_LABEL}</p>
      </div>
      <ul className="sr-only">{SYSTEMS.map((s) => <li key={s.name}>{s.name}</li>)}</ul>
      {reduce ? (
        <div className="relative z-[1] mt-6" aria-hidden="true">
          <div className="wrap flex flex-wrap justify-center gap-3">{SYSTEMS.map((s) => <Tile key={s.name} s={s} />)}</div>
        </div>
      ) : (
        <div className="vx-strip relative z-[1] mt-6 flex flex-col gap-3" tabIndex={0} role="group" aria-label="Pause the moving grid of systems" data-paused={hidden ? '' : undefined}>
          {rows.map((r, i) => <StripRow key={`${wide}${i}`} names={r} offset={offsets[i]} />)}
        </div>
      )}
    </section>
  );
}

/** Product 05 and Manufacturing 03: the logo grid with its words. */
export function SystemsGrid({ index, id }: { index: string; id?: string }) {
  const c = SYSTEMS_SECTION;
  return (
    <section id={id} className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index={index}>Systems</Eyebrow>
        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <Heading lines={c.heading} className="t-h2 md:col-span-7" />
          <p className="t-lede md:col-span-5">{c.sub}</p>
        </div>
        <p className="mt-10 max-w-[90ch] text-[15px] leading-[1.7] text-[var(--ink-2)]">
          {c.categories.map((k, i) => <span key={k}>{i > 0 && <span className="text-[var(--ink-3)]"> · </span>}<span className="whitespace-nowrap">{k}</span></span>)}
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" role="list">
          {SYSTEMS.map((s) => (
            <Rise as="li" key={s.name}>
              <Framed hatch className="group grid aspect-[202/110] place-items-center text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]">
                <span className="t-mono absolute left-3 top-2.5 z-[2] !text-[10px] text-[var(--ink-3)] opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true">{s.tag}</span>
                <span className="relative z-[2] flex items-center gap-2.5 whitespace-nowrap px-3">
                  {s.logo && <Logo name={s.logo} size={22} className="opacity-90" />}
                  <span className={s.wordmark === 'caps' ? 'text-[15px] font-semibold uppercase tracking-[0.16em]' : s.wordmark === 'wide' ? 'text-[19px] font-bold tracking-[0.02em]' : 'text-[18px] font-medium tracking-[-0.03em]'}>{s.name}</span>
                </span>
              </Framed>
            </Rise>
          ))}
        </ul>
        <Framed hatch className="mt-3 flex flex-col items-start justify-between gap-3 px-5 py-5 sm:flex-row sm:items-center">
          <p className="relative z-[1] text-[15.5px] text-[var(--ink-2)]">{c.row}</p>
          <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_card" className="actionable relative z-[1] flex items-center gap-2 text-[15px] font-medium text-[var(--ink)]">{c.ask} <Arrow /></a>
        </Framed>
        <KickerRow kicker={c.kicker} className="mt-3" />
      </div>
    </section>
  );
}
