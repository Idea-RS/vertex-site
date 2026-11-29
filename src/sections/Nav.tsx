import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@/components/ui/navigation-menu';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { VertexMark, VertexWordmark } from '@/components/vx/primitives';
import { INDUSTRIES_MENU, NAV_LINKS, PATHS, PRODUCT_MENU, type NavItem, type PageKey } from '@/content/site';
import { BOOK } from '@/lib/links';
import { scrollToId } from '@/site/scroll';
import { cn } from '@/lib/utils';

/** a link to the page being shown (its path, whatever the fragment) */
const isHere = (href: string, page: PageKey) => href.split('#')[0] === PATHS[page];

const Corners = () => (<><span className="cnr tl" aria-hidden="true" /><span className="cnr tr" aria-hidden="true" /><span className="cnr bl" aria-hidden="true" /><span className="cnr br" aria-hidden="true" /></>);

/** One cell of a menu panel: a framed box with the hatch hover, the item's name and its line. */
function MenuCell({ item, page, className }: { item: NavItem; page: PageKey; className?: string }) {
  return (
    <NavigationMenuLink asChild active={isHere(item.href, page)}>
      <a href={item.href} className={cn('framed hatch block p-4 no-underline outline-offset-[-3px]', className)}>
        <span className="lines" aria-hidden="true" />
        <Corners />
        <span className="relative z-[1] block text-[15px] font-medium tracking-[-0.01em] text-[var(--ink)]">{item.name}</span>
        <span className="relative z-[1] mt-1 block text-[13.5px] leading-[1.45] text-[var(--ink-2)]">{item.line}</span>
      </a>
    </NavigationMenuLink>
  );
}

export function Nav({ page }: { page: PageKey }) {
  const bar = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = bar.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
    el.style.setProperty('--lit', '1');
  };
  return (
    <header className="fixed inset-x-0 z-50 flex justify-center px-3" style={{ top: 'calc(12px + env(safe-area-inset-top, 0px))' }}>
      <div ref={bar} onPointerMove={move} onPointerLeave={() => bar.current?.style.setProperty('--lit', '0')}
        className="pillbar flex h-[52px] w-full max-w-[1100px] items-center justify-between bg-[rgba(238,234,227,0.74)] pl-4 pr-2 shadow-[0_18px_40px_-24px_rgba(20,18,16,0.35)] backdrop-blur-[18px] backdrop-saturate-[1.2]">
        <span className="frame" aria-hidden="true" /><span className="glint" aria-hidden="true" />
        <span className="cnr tl" aria-hidden="true" /><span className="cnr tr" aria-hidden="true" /><span className="cnr bl" aria-hidden="true" /><span className="cnr br" aria-hidden="true" />
        <a href="/" aria-label="Vertex, home" aria-current={page === 'home' ? 'page' : undefined} className="relative z-[1] flex items-center gap-2.5 text-[var(--ink)] no-underline">
          <VertexMark size={26} />
          {/* below 360 px the mark alone, so the wordmark doesn't run into Book a demo */}
          <span className="max-[359px]:hidden"><VertexWordmark height={12} /></span>
        </a>
        <NavigationMenu aria-label="Main" className="hidden md:flex">
          <NavigationMenuList className="relative z-[1]">
            <NavigationMenuItem>
              <NavigationMenuTrigger aria-current={page === 'product' ? 'page' : undefined}>Product</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[min(600px,calc(100vw-48px))] grid-cols-2 gap-2">
                  {PRODUCT_MENU.map((item, i) => (
                    <li key={item.href} className={cn(i === PRODUCT_MENU.length - 1 && 'col-span-2')}><MenuCell item={item} page={page} className="h-full" /></li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger aria-current={page === 'manufacturing' ? 'page' : undefined}>Industries</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[300px] gap-2">
                  {INDUSTRIES_MENU.map((item) => <li key={item.href}><MenuCell item={item} page={page} /></li>)}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {NAV_LINKS.map((l) => (
              <NavigationMenuItem key={l.href}>
                <NavigationMenuLink asChild active={isHere(l.href, page)}>
                  <a className="navlink" href={l.href}>{l.name}</a>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="relative z-[1] flex items-center gap-1.5">
          <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_nav" className="btn btn-ink !min-h-[38px] !px-4 font-mono !text-[11.5px] uppercase tracking-[0.08em]">Book a demo</a>
          <MobileMenu page={page} />
        </div>
      </div>
    </header>
  );
}

/** Below md: a menu button that opens a full-height sheet with the same items. */
function MobileMenu({ page }: { page: PageKey }) {
  const [open, setOpen] = useState(false);
  const pending = useRef<string | null>(null);
  // following a link closes the sheet; a link to a part of this page scrolls there once the sheet has gone
  const follow = (e: MouseEvent<HTMLAnchorElement>) => {
    const url = new URL(e.currentTarget.href, window.location.href);
    if (url.pathname === window.location.pathname && url.hash.length > 1) {
      e.preventDefault();
      pending.current = decodeURIComponent(url.hash.slice(1));
    }
    setOpen(false);
  };
  const link = (item: { name: string; href: string; line?: string }, big = false) => (
    <a href={item.href} onClick={follow} aria-current={isHere(item.href, page) ? 'page' : undefined}
      className={cn('block border-b border-[var(--line)] py-3.5 no-underline', big && 'py-4')}>
      <span className={cn('block font-medium tracking-[-0.015em] text-[var(--ink)]', big ? 'text-[24px]' : 'text-[18px]')}>{item.name}</span>
      {item.line && <span className="mt-0.5 block text-[14px] leading-[1.45] text-[var(--ink-2)]">{item.line}</span>}
    </a>
  );
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label="Menu" className="grid size-[38px] place-items-center border border-[var(--line)] bg-[rgba(255,255,255,.25)] text-[var(--ink)] md:hidden">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M2.5 5h13M2.5 9h13M2.5 13h13" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }} /></svg>
      </SheetTrigger>
      <SheetContent side="right" aria-describedby={undefined}
        onCloseAutoFocus={(e) => {
          const id = pending.current;
          if (!id) return;
          pending.current = null;
          e.preventDefault();
          // after the sheet has unmounted and released the page's scroll lock
          window.setTimeout(() => scrollToId(id), 60);
        }}>
        <div className="flex h-[64px] shrink-0 items-center border-b border-[var(--line)] px-5">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <a href="/" onClick={() => setOpen(false)} aria-label="Vertex, home" aria-current={page === 'home' ? 'page' : undefined} className="flex items-center gap-2.5 text-[var(--ink)] no-underline">
            <VertexMark size={26} /><VertexWordmark height={12} />
          </a>
        </div>
        <nav aria-label="Main" className="flex-1 overflow-y-auto px-5 pb-6">
          <p className="t-mono mt-2 pt-4 text-[var(--ink-3)]">Product</p>
          {PRODUCT_MENU.map((item) => <div key={item.href}>{link(item)}</div>)}
          <p className="t-mono mt-6 text-[var(--ink-3)]">Industries</p>
          {INDUSTRIES_MENU.map((item) => <div key={item.href}>{link(item)}</div>)}
          <div className="mt-4">{NAV_LINKS.map((l) => <div key={l.href}>{link(l, true)}</div>)}</div>
          <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_nav" onClick={() => setOpen(false)} className="btn btn-orange mt-7 w-full">Book a demo</a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
