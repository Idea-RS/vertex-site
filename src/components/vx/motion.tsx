// Vertex's motion helpers (W04, Part 4). The rules: one thing moves per screen at a time; only transform, opacity,
// filter and colour animate; ease [0.22, 1, 0.36, 1], 400 to 900 ms; entry effects play once; the page is complete at
// rest; under prefers-reduced-motion nothing moves and the final state shows. A starting state (hidden, light) is set
// only after mount, once the scroll position has settled (src/site/scroll.ts), and only on blocks still below their
// trigger, so a deep link or a reload halfway down shows everything above in its final state. Each block gets its
// starting state late, as it comes within 30% of a screen of the viewport, so the page's text is in its final colour
// until then (and the work is spread over the scroll instead of all at load).
import { createElement, useEffect, useLayoutEffect, useMemo, useRef, useState, type ElementType, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, type MotionValue } from 'motion/react';
import BlurText from '@/components/reactbits/BlurText';
import { whenSettled } from '@/site/scroll';
import { cn } from '@/lib/utils';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** whether a media query matches, kept current */
export function useMedia(q: string) {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setNarrow(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [q]);
  return narrow;
}

/** true below 640 px (phones): some headings break into shorter lines there, so no word is left alone on a line */
export const useNarrow = () => useMedia('(max-width: 639px)');

/**
 * Once the scroll position has settled, waits for the element to come within 30% of a screen below the viewport, then
 * calls back once: true if its top is still below `line` (a fraction of the screen height). An element the reader
 * has already scrolled past (or jumped onto) gets false and stays final. Returns the cleanup.
 */
function whenNear(el: Element, line: number, cb: (armed: boolean) => void) {
  let io: IntersectionObserver | null = null;
  let live = true;
  void whenSettled().then(() => {
    if (!live) return;
    io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io?.disconnect();
      cb(e.boundingClientRect.top > window.innerHeight * line);
    }, { rootMargin: '0px 0px 30% 0px' });
    io.observe(el);
  });
  return () => { live = false; io?.disconnect(); };
}

/** Whether an element gets an entry effect: false at first (the final state renders); see whenNear. */
export function useArmed<T extends Element>(line = 1) {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (reduce || !el) return;
    return whenNear(el, line, (a) => { if (a) setArmed(true); });
  }, [reduce, line]);
  return [ref, armed] as const;
}

/* Cards that enter in the same moment come in 60 ms apart. */
let batchAt = 0;
let batchN = 0;
function nextDelay() {
  const now = performance.now();
  if (now - batchAt > 120) { batchAt = now; batchN = 0; }
  return Math.min(batchN++, 8) * 0.06;
}

/** A card or cell that fades up 12 px as it enters. Wrap the grid item; the card inside takes h-full. */
/** Fades a block up into place once, when it comes into view (`y` px, 12 by default; `after` s more than its turn). */
export function Rise({ children, className, as = 'div', y = 12, after = 0 }: { children: ReactNode; className?: string; as?: 'div' | 'li'; y?: number; after?: number }) {
  const [ref, armed] = useArmed<HTMLDivElement>(1);
  const [delay, setDelay] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!armed || !el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setDelay(nextDelay()); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [armed, ref]);
  const hidden = armed && delay === null;
  const Tag = as === 'li' ? motion.li : motion.div;
  return (
    <Tag ref={ref as never} className={className} initial={false}
      animate={hidden ? { opacity: 0, y } : { opacity: 1, y: 0 }}
      transition={hidden ? { duration: 0 } : { duration: 0.6, ease: EASE, delay: (delay ?? 0) + after }}>
      {children}
    </Tag>
  );
}

const HEAD_FX = { delay: 70, animateBy: 'words' as const, direction: 'bottom' as const, blur: 10, distance: 18, stepDuration: 0.3, easing: [...EASE] as [number, number, number, number] };

/**
 * The lines a heading's text is laid out in (it wraps balanced, site.css), read from the page: the words' boxes, grouped
 * by the line they sit on. Text a screen reader alone reads (.sr-only) is left out.
 */
export function measureLines(el: Element): string[] {
  const words: { w: string; top: number; h: number; glued: boolean }[] = [];
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement?.closest('.sr-only') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  for (let n = walk.nextNode() as Text | null; n; n = walk.nextNode() as Text | null) {
    for (const m of n.data.matchAll(/[^\s\u00a0]+/g)) {
      const range = document.createRange();
      range.setStart(n, m.index!);
      range.setEnd(n, m.index! + m[0].length);
      const r = range.getClientRects()[0];
      // punctuation in a text node of its own (the "." after home's "lights-out" span) belongs to the word before it
      if (r) words.push({ w: m[0], top: r.top, h: r.height, glued: words.length > 0 && /^[.,;:!?’”)]+$/.test(m[0]) });
    }
  }
  const lines: { top: number; text: string }[] = [];
  for (const w of words) {
    const line = lines.find((l) => Math.abs(l.top - w.top) < w.h * 0.5);
    if (line) line.text += w.glued ? w.w : ` ${w.w}`;
    else lines.push({ top: w.top, text: w.w });
  }
  return lines.sort((a, b) => a.top - b.top).map((l) => l.text);
}

/**
 * A section heading that comes in word by word (React Bits' BlurText) once 30% of it is in view. It is a plain
 * heading before that, after it (so it rewraps on resize), and whenever it was already on screen at load. For the
 * entry it is laid out as the plain heading was, one BlurText per line, so nothing moves when it hands back.
 * `narrowLines` replaces `lines` below 640 px.
 */
export function Heading({ as = 'h2', lines, narrowLines, className, center = false }: { as?: 'h1' | 'h2' | 'h3' | 'p'; lines: string | string[]; narrowLines?: string[]; className?: string; center?: boolean }) {
  const [ref, armed] = useArmed<HTMLHeadingElement>(1);
  const narrow = useNarrow();
  const list = narrow && narrowLines ? narrowLines : Array.isArray(lines) ? lines : [lines];
  const [measured, setMeasured] = useState<string[] | null>(null);
  const [done, setDone] = useState(false);
  useLayoutEffect(() => {
    if (armed && !done && !measured && ref.current) setMeasured(measureLines(ref.current));
  }, [armed, done, measured, ref]);
  if (!armed || done || !measured) {
    return createElement(as, { ref, className }, list.length > 1 ? list.map((l) => <span key={l} className="block">{l}</span>) : list[0]);
  }
  return createElement(as, { className }, measured.map((l, i) => (
    <BlurText key={`${i}${l}`} as="span" text={l} trigger="view" threshold={0.3} className={cn('!flex !flex-nowrap', center && 'justify-center')}
      onAnimationComplete={i === measured.length - 1 ? () => setDone(true) : undefined} {...HEAD_FX} />
  )));
}

type Rgb = [number, number, number];
function parseColor(c: string): Rgb | null {
  const s = c.trim();
  const hex = s.match(/^#([0-9a-f]{6})$/i);
  if (hex) return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)) as Rgb;
  const rgb = s.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : null;
}
const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as Rgb;
const css = (c: Rgb) => `rgb(${c.map((v) => Math.round(v)).join(', ')})`;

/** the light starting tint: 18% of the line's own colour over the paper */
const START_SHARE = 0.18;

function RevealLine({ progress, range, colors, children, className, lineRef }: { progress: MotionValue<number>; range: [number, number]; colors: [Rgb, Rgb] | null; children: ReactNode; className?: string; lineRef: (el: HTMLSpanElement | null) => void }) {
  const color = useMotionValue('');
  useEffect(() => {
    if (!colors) return;
    const [from, to] = colors;
    const update = (p: number) => color.set(css(mixRgb(from, to, Math.min(1, Math.max(0, (p - range[0]) / (range[1] - range[0]))))));
    update(progress.get());
    return progress.on('change', update);
  }, [colors, progress, range, color]);
  return <motion.span ref={lineRef} className={cn('block [text-wrap:balance]', className)} style={colors ? { color } : undefined}>{children}</motion.span>;
}

/**
 * Scroll-reveal text: short lines that start in a very light tint and darken one by one, each to its own colour, as
 * the block scrolls up the screen. The mechanics are Magic UI's Text Reveal (motion's useScroll, a transform per
 * segment), by line instead of by word and with no sticky wrapper: nothing pins. Progress runs from the block's top at
 * 85% of the screen height to its bottom at 40%; line i of n darkens across its own slice. Scroll-linked, so it
 * follows the scroll both ways. Used in four places only: home's problem lines and "Meet Vertex" heading, Product's
 * brain subline, and Security's details.
 */
export function ScrollRevealLines({ lines, as = 'div', className, lineClassName }: { lines: string[]; as?: ElementType; className?: string; lineClassName?: string }) {
  const ref = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduce = useReducedMotion();
  const [colors, setColors] = useState<[Rgb, Rgb][] | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  useEffect(() => {
    const el = ref.current;
    if (reduce || !el) return;
    return whenNear(el, 0.85, (armed) => {
      if (!armed) return;
      const paper = parseColor(getComputedStyle(document.documentElement).getPropertyValue('--paper')) ?? [238, 234, 227];
      setColors(lineRefs.current.map((l) => {
        const end = (l && parseColor(getComputedStyle(l).color)) || [20, 18, 16];
        return [mixRgb(paper, end, START_SHARE), end] as [Rgb, Rgb];
      }));
    });
  }, [reduce]);
  const n = lines.length;
  const ranges = useMemo(() => lines.map((_, i) => [i / n, (i + 1) / n] as [number, number]), [lines, n]);
  const Tag = as;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <RevealLine key={l} lineRef={(el) => { lineRefs.current[i] = el; }} progress={scrollYProgress} range={ranges[i]} colors={colors ? colors[i] : null} className={lineClassName}>{l}</RevealLine>
      ))}
    </Tag>
  );
}
