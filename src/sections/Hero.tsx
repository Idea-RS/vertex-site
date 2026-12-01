import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import BlurText from '@/components/reactbits/BlurText';
import { EASE, measureLines, useMedia } from '@/components/vx/motion';
import { Arrow, Eyebrow, Painting, VRules } from '@/components/vx/primitives';
import { HEROES, HOW } from '@/content/sections';
import { BOOK } from '@/lib/links';
import { scrollToId } from '@/site/scroll';
import { cn } from '@/lib/utils';

const HERO_FX = { delay: 90, animateBy: 'words' as const, direction: 'bottom' as const, blur: 14, distance: 28, trigger: 'load' as const };

/**
 * The headline, word by word (React Bits' BlurText, as W02's hero). The plain headline (balanced) is laid out first and
 * its lines read before the first paint; then each line comes in, and stays: handing back to a new plain headline
 * would be a late paint of the page's largest text (Lighthouse's LCP went from 1.6 s to 6 s). It hands back only if
 * the window's width changes, so it can rewrap. Plain throughout under reduced motion. `light` marks the last word
 * ("lights-out.", with its period) for site.css: it lands in ink, then about 400 ms later dims to --ink-light.
 */
function HeroHeadline({ lines, narrowLines, narrowBelow = 640, className, light = false, onLand }: { lines: string[]; narrowLines?: string[]; narrowBelow?: number; className?: string; light?: boolean; onLand?: () => void }) {
  const reduce = useReducedMotion();
  const narrow = useMedia(`(max-width: ${narrowBelow - 1}px)`);
  const list = narrow && narrowLines ? narrowLines : lines;
  const ref = useRef<HTMLHeadingElement>(null);
  const [measured, setMeasured] = useState<string[] | null>(null);
  const [plain, setPlain] = useState(false);
  const [off, setOff] = useState(false);
  useLayoutEffect(() => {
    if (!reduce && !measured && !plain && ref.current) setMeasured(measureLines(ref.current));
  }, [reduce, measured, plain]);
  useEffect(() => {
    const w = window.innerWidth;
    const on = () => { if (window.innerWidth !== w) setPlain(true); };
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const land = () => { onLand?.(); if (light) window.setTimeout(() => setOff(true), 400); };
  // plain (reduced motion, or rewrapped after a resize): nothing more will land, so whatever waits for it goes now
  useEffect(() => { if (reduce || plain) onLand?.(); }, [reduce, plain, onLand]);
  const plainLine = (l: string, last: boolean) => {
    if (!light || !last) return l;
    const cut = l.lastIndexOf(' ');
    return <>{l.slice(0, cut + 1)}<span className="lo">{l.slice(cut + 1)}</span></>;
  };
  const cls = cn('t-hero', light && 'lights', (reduce || off) && 'off', className);
  if (reduce || plain || !measured) {
    return <h1 ref={ref} className={cls}>{list.map((l, i) => <span key={l} className="block">{plainLine(l, i === list.length - 1)}</span>)}</h1>;
  }
  return (
    <h1 className={cls}>
      {measured.map((l, i) => (
        <BlurText key={`${i}${l}`} as="span" text={l} {...HERO_FX} className="!flex !flex-nowrap"
          onAnimationComplete={i === measured.length - 1 ? land : undefined} />
      ))}
    </h1>
  );
}

/**
 * Home's principle line under the headline (W05): a <p>, not a heading. It is in the DOM from the first paint but
 * transparent; its lines are read from the page once the font has loaded (a late font would rewrap it), while it is
 * still transparent, and then each line fades up 14 px, 120 ms apart, once the headline's last word has landed (`go`).
 * Each line is its own block as wide as its text (w-fit) and fades without blur, so none outweighs the subline as the LCP
 * element at any width (Chrome counts a blurred element at its text box plus the blur's spread: with full-width blocks
 * and a 6 px blur the first line did from about 1280 px up and made desktop LCP late). Nothing hands back afterwards;
 * a change of the window's width shows the plain paragraph again (it is already visible, so nothing repaints late).
 * Under reduced motion it is plain and still from the start.
 */
function PrincipleLine({ lines, go }: { lines: string[]; go: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const [measured, setMeasured] = useState<string[] | null>(null);
  const [plain, setPlain] = useState(false);
  const [late, setLate] = useState(false);
  useLayoutEffect(() => {
    if (reduce || measured || plain || !ref.current) return;
    const el = ref.current;
    if (document.fonts.status === 'loaded') { setMeasured(measureLines(el)); return; }
    let live = true;
    void document.fonts.ready.then(() => { if (live) setMeasured(measureLines(el)); });
    return () => { live = false; };
  }, [reduce, measured, plain]);
  useEffect(() => {
    const w = window.innerWidth;
    const on = () => { if (window.innerWidth !== w) setPlain(true); };
    window.addEventListener('resize', on);
    // if the headline never reports landing (a background tab throttles it), the line still arrives
    const t = window.setTimeout(() => setLate(true), 6000);
    return () => { window.removeEventListener('resize', on); window.clearTimeout(t); };
  }, []);
  if (reduce || plain) return <p data-principle className="t-principle">{lines.map((l) => <span key={l} className="block w-fit">{l}</span>)}</p>;
  const show = (go || late) && !!measured;
  if (!measured) return <p ref={ref} data-principle className="t-principle" style={{ opacity: 0 }}>{lines.map((l) => <span key={l} className="block w-fit">{l}</span>)}</p>;
  return (
    <p data-principle className="t-principle">
      {measured.map((l, i) => (
        <motion.span key={`${i}${l}`} className="block w-fit whitespace-nowrap" initial={{ opacity: 0, y: 14 }}
          animate={show ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, ease: EASE, delay: i * 0.12 }}>{l}</motion.span>
      ))}
    </p>
  );
}

/** A page's hero: (eyebrow,) headline, (home's principle line,) subline, buttons, then the painting band, which blurs in. */
export function Hero({ eyebrow, title, lead, sub, actions, art }: {
  eyebrow?: string; title: ReactNode; lead?: ReactNode; sub: string; actions?: ReactNode;
  art: { src: string; alt: string; position?: string; mask?: string };
}) {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative pt-[150px] md:pt-[190px]">
      <VRules />
      <div className="wrap relative z-[1]">
        {eyebrow && <Eyebrow className="mb-10 md:mb-14">{eyebrow}</Eyebrow>}
        {title}
        {lead && <div className="mt-5 md:mt-7">{lead}</div>}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 md:mt-14 md:grid-cols-12">
          <p className="t-lede md:col-span-6">{sub}</p>
          {actions && <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">{actions}</div>}
        </div>
      </div>
      <motion.div className="relative mt-20 md:mt-24" initial={reduce ? false : { opacity: 0, filter: 'blur(18px) saturate(0.6)' }} animate={{ opacity: 1, filter: 'blur(0px) saturate(1)' }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}>
        <Painting eager src={art.src} alt={art.alt} height="clamp(380px, 54vw, 760px)" position={art.position ?? '50% 50%'} mask={art.mask} />
      </motion.div>
    </section>
  );
}

export const BookHero = () => (
  <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_hero" className="btn btn-orange">Book a demo <Arrow /></a>
);

export function HomeHero() {
  const [landed, setLanded] = useState(false);
  const onLand = useCallback(() => setLanded(true), []);
  return (
    <Hero
      title={<HeroHeadline lines={HEROES.home.lines} light className="max-w-[13ch]" onLand={onLand} />}
      lead={<PrincipleLine lines={HEROES.home.principle} go={landed} />}
      sub={HEROES.home.sub}
      actions={<>
        <BookHero />
        {HOW.clip.src
          ? <a href="#watch" className="btn btn-line" onClick={(e) => { if (scrollToId('watch', 'center')) e.preventDefault(); }}>{HEROES.home.watch}</a>
          : <a href="#how-it-works" className="btn btn-line" onClick={(e) => { if (scrollToId('how-it-works')) e.preventDefault(); }}>{HEROES.home.see}</a>}
      </>}
      art={{ src: '/art/hero.webp', alt: 'Camille Pissarro, The Factory at Pontoise, 1873: factory chimneys on a quiet river bank under a pale sky', position: '50% 42%' }}
    />
  );
}

/** The other pages' heroes: the page's name as the eyebrow, the headline in lines. */
export function PageHero({ eyebrow, lines, narrowLines, narrowBelow, sub, book = false, art, wide }: {
  eyebrow: string; lines: string[]; narrowLines?: string[]; narrowBelow?: number; sub: string; book?: boolean; art: { src: string; alt: string; position?: string; mask?: string }; wide?: string;
}) {
  return <Hero eyebrow={eyebrow} title={<HeroHeadline lines={lines} narrowLines={narrowLines} narrowBelow={narrowBelow} className={wide} />} sub={sub} actions={book ? <BookHero /> : undefined} art={art} />;
}
