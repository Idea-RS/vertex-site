import { Eyebrow, Framed, VRules } from '@/components/vx/primitives';
import { Rise } from '@/components/vx/motion';
import { FOUNDERS } from '@/content/founders';

/** Company 01: the two founder cards (the photos, names, roles, bios and badges from the retired about page). They sit
 *  over the hero painting, which reads as their backdrop (W05): from md the cards' tops at 45% of its height, so the
 *  upper smoke and the poplars show above them and the skyline beside them; below md, where they stack, the first card
 *  starts two-thirds of the way down (under the skyline, so no face sits on the painting's busiest part). The eyebrow
 *  rides with the cards on its paper label. The cards are opaque paper (`!bg-`: .framed's own background is unlayered
 *  CSS). The painting drifts slower than the page (its parallax); the cards rise 24 px into place, the second a beat
 *  after the first. The hero's painting is clamp(380px, 54vw, 760px) tall: from md the overlap is 55% of it plus 76 px
 *  (the eyebrow's 28 px paper label and its 48 px gap to the cards); below md a third of it plus 60 px (28 + 32). The layout check holds it (Company rules:
 *  half of each card over the painting, at most 40% of the screen of bare art above them; on phones the first card on
 *  the painting). */
export function Founders() {
  return (
    <section className="relative z-[1] -mt-[calc(clamp(126.67px,18vw,253.33px)_+_60px)] md:-mt-[calc(clamp(209px,29.7vw,418px)_+_76px)]">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="01" heading onArt>Founders</Eyebrow>
        <div className="mt-8 grid grid-cols-1 gap-3 md:mt-12 md:grid-cols-2">
          {FOUNDERS.map((f, i) => (
            <Rise key={f.name} y={24} after={i * 0.15}>
              <Framed hatch as="article" className="group flex h-full flex-col overflow-hidden !bg-[var(--paper)] sm:flex-row md:flex-col lg:flex-row">
                <div className="relative aspect-[4/5] shrink-0 overflow-hidden border-b border-[var(--line)] sm:w-[44%] sm:border-b-0 sm:border-r md:w-auto md:border-b md:border-r-0 lg:w-[44%] lg:border-b-0 lg:border-r">
                  <img src={f.photo} alt={`${f.name}, ${f.role.toLowerCase()}`} width={900} height={1125} loading="lazy" decoding="async" className="size-full object-cover" />
                </div>
                <div className="relative z-[1] flex flex-1 flex-col p-6 md:p-7">
                  <p className="t-mono text-[var(--ink-3)]">{f.role}</p>
                  <h3 className="mt-4 text-[clamp(30px,2.8vw,40px)] leading-[1.02] tracking-[-0.035em]">{f.name}</h3>
                  <p className="t-body mt-4 max-w-[36ch]">{f.bio}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                    {f.badges.map((b) => <li key={b} className="border border-[var(--line)] bg-[rgba(255,255,255,.35)] px-2.5 py-1 font-mono text-[11.5px] tracking-[0.02em] text-[var(--ink-2)]">{b}</li>)}
                  </ul>
                </div>
              </Framed>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
