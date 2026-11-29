import type { ReactNode } from 'react';
import { Arrow, Eyebrow, Framed } from '@/components/vx/primitives';
import { Heading } from '@/components/vx/motion';
import { cn } from '@/lib/utils';

/** A section's opening: the eyebrow, then the heading on the left and the subline on the right. */
export function SectionHead({ index, label, heading, sub, className, headClass }: {
  index: string; label: string; heading: string | string[]; sub?: ReactNode; className?: string; headClass?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow index={index}>{label}</Eyebrow>
      <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
        <Heading lines={heading} className={cn('t-h2 md:col-span-7', headClass)} />
        {sub && (typeof sub === 'string' ? <p className="t-lede md:col-span-5">{sub}</p> : <div className="md:col-span-5">{sub}</div>)}
      </div>
    </div>
  );
}

/** The line that closes a section ("Tribal knowledge that doesn't retire."), with its link when it has one. */
export function KickerRow({ kicker, link, className }: { kicker?: string; link?: { label: string; href: string }; className?: string }) {
  return (
    <Framed hatch className={cn('flex flex-col items-start justify-between gap-3 px-5 py-5 sm:flex-row sm:items-center', className)}>
      {kicker && <p className="relative z-[1] text-[clamp(19px,1.6vw,22px)] leading-[1.3] tracking-[-0.02em] text-[var(--ink)]">{kicker}</p>}
      {link && <a href={link.href} className="actionable relative z-[1] flex items-center gap-2 text-[15px] font-medium text-[var(--ink)]">{link.label} <Arrow /></a>}
    </Framed>
  );
}
