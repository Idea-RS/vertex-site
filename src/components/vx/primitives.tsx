import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type ElementType } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import { LOGOS } from './logo-data';

/** Adds `in` once the element has scrolled into view (used by rules that draw themselves). */
export function useInView<T extends Element>(margin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, inView] as const;
}

export function VRules() {
  const [ref, inView] = useInView<HTMLDivElement>('0px');
  return (
    <div ref={ref} className={cn('vrules', inView && 'in')} aria-hidden="true">
      <i /><i /><i /><i /><i /><i />
    </div>
  );
}

/** A box with corner brackets; `hatch` turns on the moving diagonal lines on hover. */
export function Framed({ as: Tag = 'div', className, children, hatch = false, dark = false, style, ...rest }: {
  as?: ElementType; className?: string; children?: ReactNode; hatch?: boolean; dark?: boolean; style?: CSSProperties; [k: string]: unknown;
}) {
  return (
    <Tag className={cn('framed', hatch && 'hatch', className)} style={style} {...rest}>
      {hatch && <span className={cn('lines', dark && 'on-dark')} aria-hidden="true" />}
      <span className="cnr tl" aria-hidden="true" /><span className="cnr tr" aria-hidden="true" />
      <span className="cnr bl" aria-hidden="true" /><span className="cnr br" aria-hidden="true" />
      {children}
    </Tag>
  );
}

/** "[01]  HOW IT WORKS ———" (W02's approved style) with the rule wiping in. Without `index` it shows the label alone;
 *  `heading` makes the label the section's h2 (for sections whose copy has no heading of their own). */
/** A section's eyebrow, `[01]  LABEL` and a rule. `onArt`: it sits over a painting, so the label gets a paper ground
 *  (the grey mono text needs it for 4.5:1; no painted pixel under it is light enough). */
export function Eyebrow({ index, children, className, heading = false, onArt = false }: { index?: string; children: ReactNode; className?: string; heading?: boolean; onArt?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const Label = heading ? 'h2' : 'span';
  return (
    <div ref={ref} data-eyebrow="" className={cn('flex items-center gap-4 text-[var(--ink-3)]', className)}>
      <Label className={cn('t-mono m-0 whitespace-nowrap', onArt && '-ml-2.5 bg-[var(--paper)] px-2.5 py-1.5')}>{index && <><span className="text-[var(--orange-ink)]">[{index}]</span>&nbsp;&nbsp;</>}{children}</Label>
      <span className={cn('rule flex-1', inView && 'in')} />
    </div>
  );
}

/* The Vertex logo, from Vertex-logos/Vertex_D9.svg: the mark (two triangles and two strokes) and the wordmark. */
const MARK_INK = [
  { t: 'polygon', d: '538.48 417.12 500.6 417.12 519.54 441.52 538.48 417.12' },
  { t: 'path', d: 'M462.36,422.06h21.48l25.4,32.72,3.14-4-26.12-33.61h-34L494.11,471a1.6,1.6,0,0,0,1.26.62h0a1.62,1.62,0,0,0,1.27-.62l3.36-4.33h-3Z' },
];
const MARK_ORANGE = [
  { t: 'path', d: 'M504.63,461.74h0a1.6,1.6,0,0,0-1.26.62L500,466.69h3l34.65,44.62H516.16l-25.4-32.71-3.14,4,26.12,33.61h34l-41.85-53.9A1.6,1.6,0,0,0,504.63,461.74Z' },
  { t: 'polygon', d: '461.52 516.26 499.41 516.26 480.46 491.86 461.52 516.26' },
];
const WORD = [
  { t: 'polygon', d: '361.17 579.26 340.41 539.61 334.13 539.61 356.85 582.88 364.78 582.88 387.48 539.61 381.91 539.61 361.17 579.26' },
  { t: 'polygon', d: '395.43 582.88 438.7 582.88 438.7 578.38 400.84 578.38 400.84 563.05 436.9 563.05 436.9 558.54 400.84 558.54 400.84 544.12 438.7 544.12 438.7 539.61 395.43 539.61 395.43 582.88' },
  { t: 'path', d: 'M495.65,545.22a6.19,6.19,0,0,0-1.75-2.45,9.51,9.51,0,0,0-3.41-1.75,28.17,28.17,0,0,0-5.6-1,81.39,81.39,0,0,0-8.36-.36H445.91v43.27h5.41V565.76h24.31q3.62,0,6.07.12a27,27,0,0,1,4.07.47,6.48,6.48,0,0,1,2.48,1,3.56,3.56,0,0,1,1.28,1.63,7.19,7.19,0,0,1,.48,2.44c.05,1,.07,2.08.07,3.39v8.11h5.41v-8.11a33.18,33.18,0,0,0-.24-4.22,9.22,9.22,0,0,0-1-3.22,5.82,5.82,0,0,0-2.08-2.19,9.51,9.51,0,0,0-3.61-1.19,10.68,10.68,0,0,0,3.75-1.19,6.84,6.84,0,0,0,2.39-2.3A9.88,9.88,0,0,0,496,557a25.59,25.59,0,0,0,.38-4.75c0-1.4,0-2.69-.09-3.86A10.55,10.55,0,0,0,495.65,545.22Zm-4.74,10.41a7.45,7.45,0,0,1-.47,2.44,3.64,3.64,0,0,1-1.29,1.63,6.75,6.75,0,0,1-2.48,1,27.13,27.13,0,0,1-4.07.46q-2.46.14-6.07.13H451.32V544.12h25.21q3.62,0,6.07.09a27.15,27.15,0,0,1,4.07.38,7.08,7.08,0,0,1,2.48.83,3.18,3.18,0,0,1,1.29,1.43,6.19,6.19,0,0,1,.47,2.23c0,.88.08,1.93.08,3.15S491,554.68,490.91,555.63Z' },
  { t: 'polygon', d: '503.61 544.12 525.24 544.12 525.24 582.88 530.65 582.88 530.65 544.12 552.29 544.12 552.29 539.61 503.61 539.61 503.61 544.12' },
  { t: 'polygon', d: '561.3 582.88 604.57 582.88 604.57 578.38 566.71 578.38 566.71 563.05 602.77 563.05 602.77 558.54 566.71 558.54 566.71 544.12 604.57 544.12 604.57 539.61 561.3 539.61 561.3 582.88' },
  { t: 'polygon', d: '640.43 560.06 662.46 539.61 654.8 539.61 636.54 556.57 617.64 539.61 609.98 539.61 632.77 560.06 608.18 582.88 615.84 582.88 636.67 563.56 658.21 582.88 665.87 582.88 640.43 560.06' },
];
const shape = (x: { t: string; d: string }, fill: string, k: number) =>
  x.t === 'polygon' ? <polygon key={k} points={x.d} style={{ fill }} /> : <path key={k} d={x.d} style={{ fill }} />;

/** The Vertex mark on its own. `ink` colours the dark half, `accent` the orange half. */
export function VertexMark({ size = 40, ink = 'var(--ink)', accent = 'var(--orange)', className, label }: { size?: number; ink?: string; accent?: string; className?: string; label?: string }) {
  return (
    <svg role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} width={size} height={size} viewBox="447 414 104 105" className={className} style={{ display: 'block' }}>
      {MARK_INK.map((x, k) => shape(x, ink, k))}
      {MARK_ORANGE.map((x, k) => shape(x, accent, k + 10))}
    </svg>
  );
}

/** The VERTEX wordmark letters. Height sets the size; width follows. */
export function VertexWordmark({ height = 12, color = 'var(--ink)', className }: { height?: number; color?: string; className?: string }) {
  return (
    <svg aria-hidden="true" height={height} width={(height * 334) / 45} viewBox="333 538.5 334 45.5" className={className} style={{ display: 'block' }}>
      {WORD.map((x, k) => shape(x, color, k))}
    </svg>
  );
}

export function Seal({ size = 140, className }: { size?: number; className?: string }) {
  return (
    <svg role="img" aria-label="The Vertex seal" width={size} height={size} viewBox="0 0 140 140" className={className} style={{ display: 'block' }}>
      <circle cx="70" cy="70" r="68" style={{ fill: 'var(--paper)', stroke: 'var(--ink)', strokeWidth: 1.5 }} />
      <circle cx="70" cy="70" r="56" style={{ fill: 'none', stroke: 'var(--line)', strokeWidth: 1 }} />
      <g transform="translate(70 70) scale(0.62) translate(-499 -466.5)">
        {MARK_INK.map((x, k) => shape(x, 'var(--ink)', k))}
        {MARK_ORANGE.map((x, k) => shape(x, 'var(--orange)', k + 10))}
      </g>
    </svg>
  );
}

export function Logo({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const l = LOGOS[name];
  if (!l) return null;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox={`0 0 ${l.w} ${l.h}`} className={className} style={{ display: 'block', fill: 'currentColor' }}
      dangerouslySetInnerHTML={{ __html: l.body }} />
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className={cn('arr', className)} style={{ display: 'block' }}>
      <path d="M2.5 8h10M8.5 4l4 4-4 4" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} />
    </svg>
  );
}

/**
 * A painting as a full-width band. It fades into the page at the top and bottom only,
 * through a painterly alpha mask, and drifts slower than the page as you scroll.
 */
export function Painting({ src, alt, className, height, position = '50% 50%', mask = '/art/mask-tb.png', drift = 0.12, children, imgClassName, eager = false }: {
  src: string; alt: string; className?: string; height: string; position?: string; mask?: string; drift?: number; children?: ReactNode; imgClassName?: string; eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : [`${-drift * 50}%`, `${drift * 50}%`]);
  return (
    <div ref={ref} data-painting={mask} className={cn('relative w-full overflow-hidden', className)}
      style={{ height, WebkitMaskImage: `url(${mask})`, maskImage: `url(${mask})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' } as CSSProperties}>
      <motion.img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" {...(eager ? { fetchpriority: 'high' } : {})}
        className={cn('absolute left-0 w-full object-cover', imgClassName)}
        style={{ top: `${-drift * 60}%`, height: `${100 + drift * 120}%`, objectPosition: position, y }} />
      {children}
    </div>
  );
}

/** Where a screen recording from the live demo will play: until there is one, a quiet hatched panel with its label
 *  (no play button, no note: nothing that looks clickable or promises a video). */
export function ClipSlot({ label, tone = 'light' }: { label: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div data-clip="" className={cn('relative flex size-full items-center justify-center overflow-hidden px-6 text-center', dark ? 'bg-[#1b1916] text-[#bdb7ac]' : 'bg-[var(--paper-3)] text-[var(--ink-3)]')}>
      <span className={cn('lines', dark && 'on-dark')} style={{ opacity: 1 }} aria-hidden="true" />
      {/* on the panel's own colour: the hatch lines behind it took the grey label to 3.5:1 */}
      <span className={cn('t-mono relative px-2 py-1', dark ? 'bg-[#1b1916]' : 'bg-[var(--paper-3)]')}>{label}</span>
    </div>
  );
}
