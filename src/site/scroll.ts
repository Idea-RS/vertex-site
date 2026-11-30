// Where the page sits once it has loaded. Home and the other pages render in the browser, so the browser's own scroll
// restoration and fragment scroll can run before or after the content exists. This file does both itself, once, right
// after the first render, and then resolves whenSettled(): the motion helpers (src/components/vx/motion.tsx) decide
// which blocks get a starting state only after that, so a deep link or a reload halfway down shows final states.

const KEY = (path: string) => `vx-scroll:${path}`;
let settled: Promise<void> | null = null;
let resolve: () => void = () => {};

export function whenSettled(): Promise<void> {
  if (!settled) settled = new Promise<void>((r) => { resolve = r; });
  return settled;
}

/** Every in-page link lands its section's eyebrow this far below the nav's pill. */
const GAP = 24;

function navBottom() {
  const bar = document.querySelector('header .pillbar');
  return bar ? bar.getBoundingClientRect().bottom : 64;
}

/** The scroll position that shows section `id`: its eyebrow (`[data-eyebrow]`, else the section's top) GAP px below the
 *  nav; a pinned section (`[data-pin]`, "How it works") at the start of its first step, where it is pinned. The section's
 *  own padding above its eyebrow is why `scroll-margin` alone landed short. */
export function landingY(id: string): number | null {
  const el = document.getElementById(id);
  if (!el) return null;
  const pin = el.querySelector<HTMLElement>('[data-pin]');
  const at = pin
    ? pin.getBoundingClientRect().top + window.scrollY + Number(pin.dataset.pin || 0)
    : (el.querySelector('[data-eyebrow]') ?? el).getBoundingClientRect().top + window.scrollY - navBottom() - GAP;
  return Math.max(0, Math.min(Math.round(at), document.documentElement.scrollHeight - window.innerHeight));
}

/** Keeps the page on section `id` while the page is still settling (fonts, images and measured headings above it
 *  change heights after the first jump), until it has been still for a while or the reader scrolls themselves. */
function holdOn(id: string) {
  let stop = false;
  const off = () => { stop = true; };
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  events.forEach((t) => window.addEventListener(t, off, { passive: true, once: true }));
  const start = performance.now();
  let still = start;
  const tick = (now: number) => {
    if (stop) return;
    const y = landingY(id);
    if (y !== null && Math.abs(y - window.scrollY) > 1) { jump(() => window.scrollTo(0, y)); still = now; }
    const loaded = document.readyState === 'complete';
    if (now - start < 6000 && (!loaded || now - still < 800)) requestAnimationFrame(tick);
    else events.forEach((t) => window.removeEventListener(t, off));
  };
  requestAnimationFrame(tick);
}

/** Goes to section `id` (smoothly unless reduced motion or `instant`), then corrects once it has stopped. */
function goTo(id: string, instant = false) {
  const y = landingY(id);
  if (y === null) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (instant || reduce) { jump(() => window.scrollTo(0, y)); holdOn(id); return true; }
  window.scrollTo({ top: y, behavior: 'smooth' });
  // once the smooth scroll has stopped (it arrived, or something stopped it), land exactly; the reader scrolling first
  // cancels the correction
  const from = window.scrollY; const start = performance.now();
  let last = from; let same = 0; let cancelled = false;
  const off = () => { cancelled = true; };
  window.addEventListener('wheel', off, { passive: true, once: true });
  window.addEventListener('touchstart', off, { passive: true, once: true });
  const settle = (now: number) => {
    if (cancelled) return;
    const moved = window.scrollY !== from || now - start > 400;
    if (window.scrollY === last) same++; else { same = 0; last = window.scrollY; }
    if (!moved || same < 6) { if (now - start < 4000) requestAnimationFrame(settle); return; }
    window.removeEventListener('wheel', off); window.removeEventListener('touchstart', off);
    const end = landingY(id);
    if (end !== null && Math.abs(end - window.scrollY) > 1) jump(() => window.scrollTo(0, end));
  };
  requestAnimationFrame(settle);
  return true;
}

function jump(fn: () => void) {
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  fn();
  html.style.scrollBehavior = prev;
}

/** Called once by the shell after its first render. */
export function settleScroll() {
  whenSettled();
  try { history.scrollRestoration = 'manual'; } catch { /* older browsers */ }
  const type = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;
  let saved = 0;
  try { saved = Number(sessionStorage.getItem(KEY(location.pathname))) || 0; } catch { /* storage blocked */ }
  if ((type === 'reload' || type === 'back_forward') && saved > 0) {
    jump(() => window.scrollTo(0, saved));
  } else if (location.hash.length > 1) {
    const id = decodeURIComponent(location.hash.slice(1));
    const y = landingY(id);
    if (y !== null) { jump(() => window.scrollTo(0, y)); holdOn(id); }
  }
  // a link to a part of this page (the menus, the footer, any #link): land it the same way, not where the browser would
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) return;
    const id = decodeURIComponent(url.hash.slice(1));
    if (id === 'main' || !document.getElementById(id)) return; // the skip link moves focus the browser's way
    e.preventDefault();
    if (goTo(id)) history.pushState(null, '', url.hash);
  });
  window.addEventListener('popstate', () => {
    if (location.hash.length > 1) goTo(decodeURIComponent(location.hash.slice(1)), true);
  });
  window.addEventListener('pagehide', () => {
    try { sessionStorage.setItem(KEY(location.pathname), String(Math.round(window.scrollY))); } catch { /* storage blocked */ }
  });
  // two frames: the jump has been laid out and painted before anything measures where it is
  requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
}

/** Scrolls to a section the way an in-page link does (smoothly, instantly under reduced motion) and keeps its id in
 *  the address bar. `block: 'center'` centres the element instead (the clip, #watch). */
export function scrollToId(id: string, block: ScrollLogicalPosition = 'start') {
  const el = document.getElementById(id);
  if (!el) return false;
  if (block === 'start') goTo(id);
  else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block });
  }
  history.replaceState(null, '', `#${id}`);
  return true;
}
