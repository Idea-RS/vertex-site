import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Framed, VRules } from '@/components/vx/primitives';
import { FOOTER, PATHS, type PageKey } from '@/content/site';
import { BOOK } from '@/lib/links';

export function Footer({ page }: { page: PageKey }) {
  const word = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: word, offset: ['start end', 'end start'] });
  const pos = useTransform(scrollYProgress, [0, 1], reduce ? ['50% 46%', '50% 46%'] : ['50% 18%', '50% 74%']);
  // the painting inside the wordmark is a CSS background: load it only when the footer is near (art below the fold)
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = word.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '900px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <footer className="relative mt-32 pb-10 md:mt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <Framed hatch className="flex flex-col justify-end p-6 md:col-span-7 md:p-8">
            <p className="relative z-[1] max-w-[18ch] text-[clamp(28px,3vw,40px)] [text-wrap:balance] leading-[1.08] tracking-[-0.035em]">{FOOTER.brand}</p>
          </Framed>
          <Framed hatch className="p-6 md:col-span-5 md:p-8">
            <nav aria-label="Footer" className="relative z-[1]">
              <ul className="space-y-2.5 text-[16px]">
                {FOOTER.links.map((l) => (
                  <li key={l.href}><a className="actionable" href={l.href} aria-current={PATHS[page] === l.href ? 'page' : undefined}>{l.name}</a></li>
                ))}
                <li><a className="actionable" href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_footer">Book a demo</a></li>
              </ul>
            </nav>
          </Framed>
        </div>
        <div className="mt-16 flex items-end gap-5 md:mt-20 md:gap-8">
          <motion.p ref={word} aria-hidden="true" className="paint-text m-0 pb-[0.04em] text-[clamp(96px,19vw,292px)] font-bold leading-[0.8] tracking-[-0.06em]"
            style={{ backgroundImage: near ? 'url(/art/ivry.webp)' : 'none', backgroundPosition: pos }}>Vertex</motion.p>
        </div>
        <div className="mt-12 border-t border-[var(--line)] pt-5 font-mono text-[11.5px] leading-[1.6] text-[var(--ink-3)]">
          <span>{FOOTER.bottom}</span>
        </div>
      </div>
    </footer>
  );
}
