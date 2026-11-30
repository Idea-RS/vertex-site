// Home 01 (the problem) and 02 (Meet Vertex).
import { Eyebrow, Framed, Logo, VertexMark, VRules } from '@/components/vx/primitives';
import { Heading, Rise, ScrollRevealLines } from '@/components/vx/motion';
import { MEET, PROBLEM } from '@/content/sections';

export function Problem() {
  return (
    <section id="problem" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="01">The problem</Eyebrow>
        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <Heading lines={PROBLEM.headingLines} className="t-h2 md:col-span-7" />
          <div className="md:col-span-5">
            <ScrollRevealLines as="p" lines={PROBLEM.lines} className="text-[clamp(19px,1.6vw,23px)] leading-[1.4] tracking-[-0.015em] text-[var(--ink)]" />
            <p className="t-lede mt-5">{PROBLEM.then}</p>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEM.panels.map((p) => (
            <Rise key={p.label}>
              <Framed hatch className="flex h-full min-h-[220px] flex-col justify-between p-6">
                <div className="relative z-[1] flex items-center justify-between">
                  <span className="t-mono text-[var(--ink-3)]">{p.label}</span>
                  <span className="flex items-center gap-2 text-[var(--ink-3)]">{p.logos.map((l) => <Logo key={l} name={l} size={15} />)}</span>
                </div>
                <div className="relative z-[1]">
                  <p className="text-[clamp(28px,2.6vw,38px)] leading-[1.05] tracking-[-0.035em]">{p.has}</p>
                  <p className="t-mono mt-4 !normal-case !tracking-[0.02em] text-[var(--ink-3)]">{p.knows}</p>
                </div>
              </Framed>
            </Rise>
          ))}
        </div>
        <Framed hatch dark className="mt-3 flex flex-col gap-5 border-[var(--ink)] bg-[var(--ink)] p-6 text-[var(--paper)] sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-7" style={{ background: 'var(--ink)' }}>
          <div className="relative z-[1] flex items-center gap-4">
            <VertexMark size={34} ink="var(--paper)" />
            <p className="text-[clamp(24px,2.3vw,34px)] leading-[1.1] tracking-[-0.03em]">{PROBLEM.bar}</p>
          </div>
          <p className="t-mono relative z-[1] text-[#b9b2a7]">{PROBLEM.barNote}</p>
        </Framed>
      </div>
    </section>
  );
}

export function Meet() {
  return (
    <section id="meet" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="02">Meet Vertex</Eyebrow>
        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <ScrollRevealLines as="h2" lines={MEET.lines} className="t-h2 md:col-span-7" />
          <p className="t-lede md:col-span-5">{MEET.sub}</p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MEET.cells.map((c) => (
            <Rise key={c.term}>
              <Framed hatch className="h-full p-6 md:p-7">
                <h3 className="t-h3 relative z-[1]">{c.term}</h3>
                <p className="t-body relative z-[1] mt-3">{c.text}</p>
              </Framed>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}
