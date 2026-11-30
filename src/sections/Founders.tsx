import { Eyebrow, Framed, VRules } from '@/components/vx/primitives';
import { Rise } from '@/components/vx/motion';
import { FOUNDERS } from '@/content/founders';

/** Company 01: the two founder cards (the photos, names, roles, bios and badges from the retired about page). They sit
 *  over the hero painting's faded foot, so there's no empty band under the art: from md the cards' tops at 75% of its
 *  height; below md, where they stack, the eyebrow sits in the fade (86%) and the cards start at the painting's foot, so
 *  no face or text sits on its busy part. The eyebrow's label sits on paper over the art. The painting
 *  drifts slower than the page (its parallax); the cards rise 24 px into place, the second a beat after the first. The
 *  hero's painting is clamp(380px, 54vw, 760px) tall; 64 px is the eyebrow and its gap to the cards from md. */
export function Founders() {
  return (
    <section className="relative z-[1] -mt-[clamp(53.2px,7.56vw,106.4px)] md:-mt-[calc(clamp(95px,13.5vw,190px)_+_64px)]">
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
