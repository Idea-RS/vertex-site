// The jobs bento: home 04 (six cards and "See every job") and Manufacturing 01 (all eleven).
import { Arrow, Framed, VRules } from '@/components/vx/primitives';
import { Rise } from '@/components/vx/motion';
import { Clip } from '@/components/vx/Clip';
import { HOME_JOBS, JOBS, JOBS_SECTION, type Job } from '@/content/jobs';
import { SectionHead } from './parts';
import { cn } from '@/lib/utils';

function JobCard({ job, big }: { job: Job; big: boolean }) {
  const clip = `Demo clip · ${job.label}`;
  if (job.wide) {
    return (
      <Framed hatch className="flex h-full flex-col bg-[var(--paper-2)]">
        <div className="relative z-[1] flex flex-col gap-2 p-5 md:flex-row md:items-end md:justify-between md:gap-10 md:p-7">
          <div>
            <p className="t-mono text-[var(--ink-3)]">{job.label}</p>
            <h3 className="t-h3 mt-3 !text-[clamp(24px,2.2vw,32px)]">{job.headline}</h3>
          </div>
          <p className="t-body max-w-[46ch] md:text-right">{job.line}</p>
        </div>
        <div className={cn('relative z-[1] mt-auto px-2 pb-2 md:px-3 md:pb-3', big && 'lg:flex lg:flex-1 lg:flex-col')}>
          <Clip label={clip} className={big ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[320px] lg:flex-1' : 'aspect-[16/10] md:aspect-[16/7]'} />
        </div>
      </Framed>
    );
  }
  return (
    <Framed hatch className="flex h-full flex-col bg-[var(--paper-2)]">
      <div className="relative z-[1] p-5 md:p-6">
        <p className="t-mono text-[var(--ink-3)]">{job.label}</p>
        <h3 className="t-h3 mt-3">{job.headline}</h3>
        <p className="t-body mt-2 max-w-[44ch]">{job.line}</p>
      </div>
      <div className="relative z-[1] mt-auto px-2 pb-2 md:px-3 md:pb-3">
        <Clip label={clip} className="aspect-[16/10]" />
      </div>
    </Framed>
  );
}

/**
 * Home: Expediter takes two columns and two rows of three, with five cards around it. Manufacturing: Expediter takes
 * two columns of the first row, then three rows of three.
 */
export function Jobs({ index, all = false, id }: { index: string; all?: boolean; id?: string }) {
  const jobs = all ? JOBS : HOME_JOBS;
  return (
    <section id={id} className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <SectionHead index={index} label="The jobs" heading={JOBS_SECTION.heading} sub={JOBS_SECTION.sub} />
      </div>
      <div className="relative z-[1] mx-auto mt-14 grid w-full max-w-[1680px] grid-cols-1 gap-3 px-3 md:grid-cols-2 md:px-6 lg:grid-cols-3">
        {jobs.map((j, i) => (
          <Rise key={j.key} className={cn(
            j.wide && 'md:col-span-2',
            j.wide && !all && 'lg:row-span-2',
            !all && i === jobs.length - 1 && 'md:col-span-2 lg:col-span-1',
          )}>
            <JobCard job={j} big={!all} />
          </Rise>
        ))}
      </div>
      {!all && (
        <div className="wrap relative z-[1] mt-6 flex">
          <a href={JOBS_SECTION.link.href} className="actionable flex items-center gap-2 text-[16px] font-medium text-[var(--ink)]">{JOBS_SECTION.link.label} <Arrow /></a>
        </div>
      )}
    </section>
  );
}
