// Manufacturing 02, By team: shadcn/ui Tabs. The underline slides between tabs (a motion layoutId); the panels sit
// in one grid cell and crossfade in 200 ms, so switching never moves the page. Arrow keys move between tabs (Radix).
import { useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Framed, VertexMark, VRules } from '@/components/vx/primitives';
import { EASE } from '@/components/vx/motion';
import { TEAMS, TEAMS_SECTION } from '@/content/teams';
import { SectionHead } from './parts';

export function Teams({ index }: { index: string }) {
  const [tab, setTab] = useState(TEAMS[0].key);
  const reduce = useReducedMotion();
  return (
    <section id="teams" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <SectionHead index={index} label="By team" heading={TEAMS_SECTION.heading} sub={TEAMS_SECTION.sub} />
        <Tabs value={tab} onValueChange={setTab} className="mt-14 gap-0">
          <div className="vx-tabs-scroll -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)]">
            <LayoutGroup id="teams">
              <TabsList className="flex w-full min-w-max border-b border-[var(--line)]">
                {TEAMS.map((t) => (
                  <TabsTrigger key={t.key} value={t.key}>
                    {t.tab}
                    {tab === t.key && (
                      <motion.span layoutId="team-underline" aria-hidden="true" className="absolute inset-x-3 -bottom-px h-[2px] bg-[var(--orange)]"
                        transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }} />
                    )}
                  </TabsTrigger>
                ))}
              </TabsList>
            </LayoutGroup>
          </div>
          <div className="mt-3 grid [grid-template-areas:'panel']">
            {TEAMS.map((t) => (
              <TabsContent key={t.key} value={t.key} forceMount
                className="vx-panel [grid-area:panel] focus-visible:outline-2 focus-visible:outline-offset-4">
                <Framed hatch className="grid h-full grid-cols-1 gap-8 p-6 md:p-10 lg:grid-cols-12">
                  <div className="relative z-[1] lg:col-span-7">
                    <h3 className="text-[clamp(28px,3vw,44px)] leading-[1.05] tracking-[-0.035em]">{t.headline}</h3>
                    <p className="t-lede mt-5 max-w-[48ch]">{t.line}</p>
                  </div>
                  <div className="relative z-[1] lg:col-span-5 lg:self-end">
                    <Framed className="flex items-start gap-3 bg-[var(--paper-3)] p-5">
                      <span className="mt-0.5 shrink-0"><VertexMark size={20} /></span>
                      <p className="text-[clamp(18px,1.5vw,21px)] leading-[1.35] tracking-[-0.015em]">{t.question}</p>
                    </Framed>
                  </div>
                </Framed>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
}
