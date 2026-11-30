// Proof and rollout (home 07, Manufacturing 04). The stat cells wait for real pilot numbers: PROOF_STATS is empty,
// and an empty list renders nothing. Until they ship, "Measured on your numbers, not ours." has nothing to stand on,
// so the section's heading is the rollout's ("An engineer on your floor…") and the panel doesn't repeat it.
import { Framed, VRules } from '@/components/vx/primitives';
import { Rise } from '@/components/vx/motion';
import { PROOF, PROOF_STATS } from '@/content/sections';
import { SectionHead } from './parts';

export function Proof({ index }: { index: string }) {
  const r = PROOF.rollout;
  const stats = PROOF_STATS.length > 0;
  return (
    <section className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <SectionHead index={index} label="Proof and rollout" heading={stats ? PROOF.heading : r.heading} />
        {stats && (
          <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {PROOF_STATS.map((s) => (
              <Rise key={s.label}>
                <Framed hatch className="h-full p-6">
                  <p className="relative z-[1] text-[clamp(40px,4vw,60px)] leading-none tracking-[-0.04em]">{s.value}</p>
                  <p className="t-body relative z-[1] mt-4">{s.label}</p>
                </Framed>
              </Rise>
            ))}
          </div>
        )}
        <Framed hatch className="mt-14 grid grid-cols-1 gap-8 p-6 md:p-8 lg:grid-cols-12">
          <div className="relative z-[1] lg:col-span-5">
            {stats
              ? <><h3 className="text-[clamp(26px,2.4vw,34px)] leading-[1.12] tracking-[-0.03em]">{r.heading}</h3><p className="t-body mt-4 max-w-[46ch]">{r.line}</p></>
              : <p className="t-lede max-w-[46ch] text-[var(--ink)]">{r.line}</p>}
          </div>
          <ol className="relative z-[1] grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
            {r.beats.map((b, i) => (
              <Rise as="li" key={b.when}>
                <Framed className="h-full bg-[var(--paper-3)] p-5">
                  <p className="t-mono text-[var(--orange-ink)]">0{i + 1}</p>
                  <p className="mt-5 text-[18px] leading-[1.35] tracking-[-0.015em]"><span className="text-[var(--ink-3)]">{b.when}</span> {b.what}</p>
                </Framed>
              </Rise>
            ))}
          </ol>
        </Framed>
      </div>
    </section>
  );
}
