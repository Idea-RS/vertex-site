import { StrictMode, useEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '../site.css';
import { Analytics } from '../Analytics';
import Noise from '@/components/reactbits/Noise';
import { Nav } from '@/sections/Nav';
import { Footer } from '@/sections/Footer';
import type { PageKey } from '@/content/site';
import { settleScroll } from './scroll';

/** What every page shares: the skip link, the nav, the footer and the film grain. */
function Shell({ page, children }: { page: PageKey; children: ReactNode }) {
  // after the first render: put the page where it belongs (a fragment, or a reload's position), then let motion arm
  useEffect(() => { settleScroll(); }, []);
  // the film grain starts once the page has loaded and the main thread is idle (3 s at most), so its frames don't
  // compete with the first render
  const [grain, setGrain] = useState(false);
  useEffect(() => {
    let t = 0;
    let idle = 0;
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const go = () => {
      if (ric) idle = ric(() => setGrain(true), { timeout: 3000 });
      else t = window.setTimeout(() => setGrain(true), 1500);
    };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      window.clearTimeout(t);
      if (idle) (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(idle);
    };
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav page={page} />
      <main id="main">{children}</main>
      <Footer page={page} />
      {grain && <Noise fixed opacity={0.05} blendMode="multiply" fps={12} contrast={0.55} zIndex={60} />}
    </>
  );
}

/** Each page's entry calls this once with its sections. */
export function mount(page: PageKey, sections: ReactNode) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Shell page={page}>{sections}</Shell>
      <Analytics />
    </StrictMode>,
  );
}
