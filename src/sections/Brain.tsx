// The company brain: home 05 (short) and Product 04 (with the five points; its subline is a scroll-reveal block).
import { Eyebrow, Framed, Painting, VRules } from '@/components/vx/primitives';
import { Heading, Rise, ScrollRevealLines } from '@/components/vx/motion';
import { BRAIN } from '@/content/sections';
import { KickerRow } from './parts';

export function Brain({ index, full = false, id }: { index: string; full?: boolean; id?: string }) {
  return (
    <section id={id} className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index={index}>The company brain</Eyebrow>
        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <Heading lines={BRAIN.headingLines} className="t-h2 md:col-span-7" />
          {full
            ? <ScrollRevealLines as="p" lines={BRAIN.subLines} className="text-[clamp(18px,1.45vw,21px)] leading-[1.5] tracking-[-0.01em] text-[var(--ink-2)] md:col-span-5" />
            : <p className="t-lede md:col-span-5">{BRAIN.sub}</p>}
        </div>
      </div>
      <Painting className="mt-6" src="/art/kandinsky.webp" alt="Vassily Kandinsky, Composition 8, 1923: circles, lines and triangles connected across a pale ground" height="clamp(400px, 56vw, 780px)" position="50% 50%" drift={0.1} />
      <div className="wrap relative z-[1] -mt-6">
        {full && (
          <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {BRAIN.points.map((p) => (
              <Rise key={p.term}>
                <Framed hatch className="h-full bg-[rgba(238,234,227,0.9)] p-6 backdrop-blur-[2px]">
                  <h3 className="relative z-[1] text-[19px] font-medium leading-[1.2] tracking-[-0.02em]">{p.term}</h3>
                  <p className="t-body relative z-[1] mt-3">{p.text}</p>
                </Framed>
              </Rise>
            ))}
          </div>
        )}
        <KickerRow kicker={BRAIN.kicker} link={full ? undefined : BRAIN.link} className="bg-[rgba(238,234,227,0.9)] backdrop-blur-[2px]" />
      </div>
    </section>
  );
}
