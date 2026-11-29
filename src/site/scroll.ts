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
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) jump(() => el.scrollIntoView({ block: 'start' }));
  }
  window.addEventListener('pagehide', () => {
    try { sessionStorage.setItem(KEY(location.pathname), String(Math.round(window.scrollY))); } catch { /* storage blocked */ }
  });
  // two frames: the jump has been laid out and painted before anything measures where it is
  requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
}

/** Scrolls smoothly to an element (instantly under reduced motion), and keeps its id in the address bar. */
export function scrollToId(id: string, block: ScrollLogicalPosition = 'start') {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block });
  history.replaceState(null, '', `#${id}`);
  return true;
}
