// Security: home 06 (the Weir band, the three painted cards, the link) and the Security page's 01 and 02.
import { Eyebrow, Framed, Painting, VRules } from '@/components/vx/primitives';
import { Heading, Rise, ScrollRevealLines } from '@/components/vx/motion';
import { CARD_ART, SECURITY } from '@/content/sections';
import { KickerRow } from './parts';

type CardArt = (typeof CARD_ART)[keyof typeof CARD_ART];

function Cards({ art }: { art: CardArt[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {SECURITY.cards.map((c, i) => (
        <Rise key={c.title}>
          <Framed hatch className="group h-full overflow-hidden bg-[var(--paper)]">
            <div className="relative h-[200px] overflow-hidden border-b border-[var(--line)]">
              <img src={art[i].src} alt={art[i].alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]" style={{ objectPosition: art[i].pos }} />
            </div>
            <div className="relative z-[1] p-6 pb-7">
              <p className="t-mono text-[var(--orange-ink)]">0{i + 1}</p>
              <h3 className="t-h3 mt-4">{c.title}</h3>
              <p className="t-body mt-3">{c.text}</p>
            </div>
          </Framed>
        </Rise>
      ))}
    </div>
  );
}

/** Home 06: the Weir band with the heading over it, the cards (Klee, af Klint, Guillaumin: Kandinsky is home's brain band), the link. */
export function SecurityShort({ index }: { index: string }) {
  return (
    <section id="security" className="relative pt-28 md:pt-40">
      <Painting src="/art/forging.webp" alt="John Ferguson Weir, Forging the Shaft, 1874 to 1877: workers turning a glowing shaft in a dark forge" height="clamp(440px, 52vw, 720px)" position="50% 50%" drift={0.12} mask="/art/mask-tb3.png">
        <div className="absolute inset-0 flex items-center">
          <div className="wrap">
            <div className="ml-auto max-w-[760px] text-[#efe9df] md:pl-10">
              <p className="t-mono text-[#d8d1c5]"><span className="text-[var(--orange)]">{index}</span> · Security</p>
              <Heading lines={SECURITY.headingLines} className="t-h2 mt-6 [text-shadow:0_2px_30px_rgba(0,0,0,0.55)]" />
            </div>
          </div>
        </div>
      </Painting>
      <div className="relative">
        <VRules />
        <div className="wrap relative z-[1] mt-6">
          <Cards art={[CARD_ART.klee, CARD_ART.klint, CARD_ART.ivry]} />
          <KickerRow link={SECURITY.link} className="mt-3" />
        </div>
      </div>
    </section>
  );
}

/** Security 01: the subline and the cards (Weir, af Klint, Kandinsky: Klee is this page's hero). */
export function Control() {
  return (
    <section className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="01" heading>Control</Eyebrow>
        <p className="mt-10 max-w-[30ch] text-[clamp(26px,2.6vw,38px)] leading-[1.15] tracking-[-0.03em]">{SECURITY.control}</p>
        <div className="mt-12"><Cards art={[CARD_ART.forging, CARD_ART.klint, CARD_ART.kandinsky]} /></div>
      </div>
    </section>
  );
}

/** Security 02: the three details as a scroll-reveal block, then the kicker. */
export function Details() {
  return (
    <section className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="02" heading>The details</Eyebrow>
        <ScrollRevealLines lines={SECURITY.details} className="mt-10 max-w-[860px] space-y-6 md:ml-[16.66%]"
          lineClassName="text-[clamp(24px,2.5vw,36px)] leading-[1.18] tracking-[-0.03em] text-[var(--ink)] [text-wrap:balance]" />
        <KickerRow kicker={SECURITY.kicker} className="mt-14" />
      </div>
    </section>
  );
}
