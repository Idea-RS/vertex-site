import { useReducedMotion } from 'motion/react';
import { Marquee } from '@/components/magicui/marquee';
import { Arrow, Eyebrow, Framed, Logo, VRules } from '@/components/vx/primitives';
import { Heading, Rise } from '@/components/vx/motion';
import { STRIP_LABEL, SYSTEMS, SYSTEMS_SECTION, type Sys } from '@/content/systems';
import { BOOK } from '@/lib/links';
import { KickerRow } from './parts';

const nameClass = (s: Sys) =>
  s.wordmark === 'caps' ? 'text-[13px] font-semibold uppercase tracking-[0.16em]'
    : s.wordmark === 'wide' ? 'text-[16px] font-bold tracking-[0.02em]'
    : 'text-[15.5px] font-medium tracking-[-0.03em]';

function StripItem({ s }: { s: Sys }) {
  return (
    <span className="flex shrink-0 items-center gap-2 whitespace-nowrap px-4 text-[var(--ink-2)]">
      {s.logo && <Logo name={s.logo} size={18} className="opacity-90" />}
      <span className={nameClass(s)}>{s.name}</span>
    </span>
  );
}

/** Home, under the hero: one row of the logos, moving slowly (Magic UI's Marquee); a still, wrapped row under reduced motion. */
export function SystemsStrip() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="strip-label" className="relative pt-10 md:pt-14">
      <div className="wrap relative z-[1]">
        <p id="strip-label" className="text-center text-[15px] text-[var(--ink-2)]">{STRIP_LABEL}</p>
      </div>
      <ul className="sr-only">{SYSTEMS.map((s) => <li key={s.name}>{s.name}</li>)}</ul>
      {reduce ? (
        <div className="wrap mt-6 flex flex-wrap justify-center gap-y-4" aria-hidden="true">{SYSTEMS.map((s) => <StripItem key={s.name} s={s} />)}</div>
      ) : (
        <div className="relative mt-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <Marquee pauseOnHover repeat={3} tabIndex={0} aria-label="Pause the moving list of systems" role="group" className="py-3 [--duration:70s] [--gap:0.5rem]">
            {SYSTEMS.map((s) => <StripItem key={s.name} s={s} />)}
          </Marquee>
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
