import { useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import BlurText from '@/components/reactbits/BlurText';
import { useNarrow } from '@/components/vx/motion';
import { Arrow, Eyebrow, Painting, VRules } from '@/components/vx/primitives';
import { HEROES } from '@/content/sections';
import { BOOK } from '@/lib/links';
import { scrollToId } from '@/site/scroll';
import { cn } from '@/lib/utils';

const HERO_FX = { delay: 90, animateBy: 'words' as const, direction: 'bottom' as const, blur: 14, distance: 28, trigger: 'load' as const };

/** The headline, word by word (React Bits' BlurText, as W02's hero); plain under reduced motion. */
function HeroLines({ lines, narrowLines, className }: { lines: string[]; narrowLines?: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const narrow = useNarrow();
  return (
    <h1 className={cn('t-hero', className)}>
      {(narrow && narrowLines ? narrowLines : lines).map((l) => (reduce
        ? <span key={l} className="block">{l}</span>
        : <BlurText key={l} as="span" text={l} {...HERO_FX} className="!flex" />))}
    </h1>
  );
}

/**
 * Home's headline. "lights-out" is the last word: it lands in full ink, then about 400 ms after it has landed it dims
 * to --ink-light over 900 ms, like the lights going off (site.css, .lights). Under reduced motion it is --ink-light.
 */
function HomeHeadline() {
  const reduce = useReducedMotion();
  const [off, setOff] = useState(false);
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    if (!landed) return;
    const t = window.setTimeout(() => setOff(true), 400);
    return () => window.clearTimeout(t);
  }, [landed]);
  const text = HEROES.home.lines[0];
  if (reduce) {
    const [before, last] = [text.slice(0, text.lastIndexOf(' ')), text.slice(text.lastIndexOf(' ') + 1)];
    return <h1 className="t-hero max-w-[13ch]">{before} <span className="text-[var(--ink-light)]">{last.replace(/\.$/, '')}</span>.</h1>;
  }
  return (
    <h1 className={cn('t-hero lights max-w-[13ch]', off && 'off')}>
      <BlurText as="span" text={text} {...HERO_FX} className="!flex" onAnimationComplete={() => setLanded(true)} />
    </h1>
  );
}

/** A page's hero: (eyebrow,) headline, subline, buttons, then the painting band, which blurs in. */
export function Hero({ eyebrow, title, sub, actions, art }: {
  eyebrow?: string; title: ReactNode; sub: string; actions?: ReactNode;
  art: { src: string; alt: string; position?: string };
}) {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative pt-[150px] md:pt-[190px]">
      <VRules />
      <div className="wrap relative z-[1]">
        {eyebrow && <Eyebrow className="mb-10 md:mb-14">{eyebrow}</Eyebrow>}
        {title}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 md:mt-14 md:grid-cols-12">
          <p className="t-lede md:col-span-6">{sub}</p>
          {actions && <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">{actions}</div>}
        </div>
      </div>
      <motion.div className="relative mt-20 md:mt-24" initial={reduce ? false : { opacity: 0, filter: 'blur(18px) saturate(0.6)' }} animate={{ opacity: 1, filter: 'blur(0px) saturate(1)' }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}>
        <Painting eager src={art.src} alt={art.alt} height="clamp(380px, 54vw, 760px)" position={art.position ?? '50% 50%'} />
      </motion.div>
    </section>
  );
}

export const BookHero = () => (
  <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_hero" className="btn btn-orange">Book a demo <Arrow /></a>
);

export function HomeHero() {
  return (
    <Hero
      title={<HomeHeadline />}
      sub={HEROES.home.sub}
      actions={<>
        <BookHero />
        <a href="#watch" className="btn btn-line" onClick={(e) => { if (scrollToId('watch', 'center')) e.preventDefault(); }}>{HEROES.home.watch}</a>
      </>}
      art={{ src: '/art/hero.webp', alt: 'Camille Pissarro, The Factory at Pontoise, 1873: factory chimneys on a quiet river bank under a pale sky', position: '50% 42%' }}
    />
  );
}

/** The other pages' heroes: the page's name as the eyebrow, the headline in lines. */
export function PageHero({ eyebrow, lines, narrowLines, sub, book = false, art, wide }: {
  eyebrow: string; lines: string[]; narrowLines?: string[]; sub: string; book?: boolean; art: { src: string; alt: string; position?: string }; wide?: string;
}) {
  return <Hero eyebrow={eyebrow} title={<HeroLines lines={lines} narrowLines={narrowLines} className={wide} />} sub={sub} actions={book ? <BookHero /> : undefined} art={art} />;
}
