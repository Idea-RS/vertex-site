import { StrictMode, useEffect, type ReactNode } from 'react';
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
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav page={page} />
      <main id="main">{children}</main>
      <Footer page={page} />
      <Noise fixed opacity={0.05} blendMode="multiply" fps={12} contrast={0.55} zIndex={60} />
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
