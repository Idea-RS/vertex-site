import { useRef, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import BlurText from '@/components/reactbits/BlurText';
import { Arrow, Eyebrow, Framed, Logo, Painting, VertexMark, VertexWordmark, VRules } from '@/components/vx/primitives';
import { BOOK } from '@/lib/links';

export function Nav() {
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
        <a href="#top" aria-label="Vertex, back to top" className="relative z-[1] flex items-center gap-2.5 text-[var(--ink)] no-underline">
          <VertexMark size={26} />
          <VertexWordmark height={12} />
        </a>
        <nav aria-label="Main" className="relative z-[1] hidden items-center gap-1 md:flex">
          <a className="navlink" href="#how">How it works</a>
          <a className="navlink" href="#systems">Systems</a>
          <a className="navlink" href="#security">Security</a>
          <a className="navlink" href="#faq">FAQ</a>
        </nav>
        <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_nav" className="btn btn-ink relative z-[1] !min-h-[38px] !px-4 font-mono !text-[11.5px] uppercase tracking-[0.08em]">Book a demo</a>
      </div>
    </header>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative pt-[150px] md:pt-[190px]">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="00">An AI coworker for manufacturers</Eyebrow>
        <h1 className="t-hero mt-10 md:mt-14">
          <BlurText as="span" text="Twelve systems." delay={90} animateBy="words" direction="bottom" blur={14} distance={28} trigger="load" className="!flex" />
          <BlurText as="span" text="One coworker who reads them all." delay={90} animateBy="words" direction="bottom" blur={14} distance={28} trigger="load" className="!flex text-[var(--ink-2)]" />
        </h1>
        <div className="mt-10 grid grid-cols-1 items-end gap-8 md:mt-14 md:grid-cols-12">
          <p className="t-lede md:col-span-6">Vertex works across your ERP, supplier portals, CRM and inbox. It finds the customer orders that are slipping, answers questions with sources, and drafts what to do next.</p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_hero" className="btn btn-orange">Book a demo <Arrow /></a>
            <a href="#how" className="btn btn-line">See how it reads</a>
          </div>
        </div>
      </div>
      <motion.div className="relative mt-20 md:mt-24" initial={reduce ? false : { opacity: 0, filter: 'blur(18px) saturate(0.6)' }} animate={{ opacity: 1, filter: 'blur(0px) saturate(1)' }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}>
        <Painting eager src="art/hero.webp" alt="Camille Pissarro, The Factory at Pontoise, 1873: factory chimneys on a quiet river bank under a pale sky" height="clamp(380px, 54vw, 760px)" position="50% 42%" />
      </motion.div>
    </section>
  );
}

type Sys = { logo?: string; name: string; tag: string; wordmark?: 'caps' | 'wide' | 'serif' };
const SYSTEMS: Sys[] = [
  { logo: 'sap', name: 'SAP', tag: 'ERP' },
  { logo: 'oracle', name: 'NetSuite', tag: 'ERP' },
  { logo: 'dynamics365', name: 'Dynamics 365', tag: 'ERP' },
  { logo: 'odoo', name: 'Odoo', tag: 'ERP' },
  { logo: 'sage', name: 'Sage', tag: 'ERP' },
  { name: 'Epicor', tag: 'ERP', wordmark: 'caps' },
  { name: 'Coupa', tag: 'Procurement', wordmark: 'wide' },
  { logo: 'sap', name: 'SAP Ariba', tag: 'Procurement' },
  { logo: 'salesforce', name: 'Salesforce', tag: 'CRM' },
  { logo: 'hubspot', name: 'HubSpot', tag: 'CRM' },
  { logo: 'zoho', name: 'Zoho CRM', tag: 'CRM' },
  { logo: 'quickbooks', name: 'QuickBooks', tag: 'Accounts' },
  { logo: 'microsoftoutlook', name: 'Outlook', tag: 'Email' },
  { logo: 'gmail', name: 'Gmail', tag: 'Email' },
  { logo: 'microsoftteams', name: 'Teams', tag: 'Chat' },
  { logo: 'slack', name: 'Slack', tag: 'Chat' },
  { logo: 'microsoftexcel', name: 'Excel', tag: 'Sheets' },
  { logo: 'googledrive', name: 'Drive', tag: 'Files' },
];

export function Systems() {
  return (
    <section id="systems" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="01">Works with what you already run</Eyebrow>
        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <h2 className="t-h2 md:col-span-7">Every system your team signs into.</h2>
          <p className="t-lede md:col-span-5">ERPs, supplier and procurement portals, CRMs, email and office apps. Vertex uses an app's own connector where there is one, and its own read-only account everywhere else.</p>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" role="list">
          {SYSTEMS.map((s) => (
            <li key={s.name}>
              <Framed hatch className="group grid aspect-[202/110] place-items-center text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]">
                <span className="t-mono absolute left-3 top-2.5 z-[2] !text-[10px] text-[var(--ink-3)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">{s.tag}</span>
                <span className="relative z-[2] flex items-center gap-2.5 whitespace-nowrap px-3">
                  {s.logo && <Logo name={s.logo} size={22} className="opacity-90" />}
                  <span className={
                    s.wordmark === 'caps' ? 'text-[15px] font-semibold uppercase tracking-[0.16em]'
                      : s.wordmark === 'wide' ? 'text-[19px] font-bold tracking-[0.02em]'
                      : 'text-[18px] font-medium tracking-[-0.03em]'}>{s.name}</span>
                </span>
              </Framed>
            </li>
          ))}
        </ul>
        <Framed hatch className="mt-3 flex flex-col items-start justify-between gap-3 px-5 py-5 sm:flex-row sm:items-center">
          <p className="relative z-[1] text-[15.5px] text-[var(--ink-2)]">Don't see yours? If your team signs into it in a browser, Vertex can read it, screen by screen.</p>
          <a href={BOOK} target="_blank" rel="noopener noreferrer" data-cta="demo_card" className="actionable relative z-[1] flex items-center gap-2 text-[15px] font-medium text-[var(--ink)]">Ask about your system <Arrow /></a>
        </Framed>
      </div>
    </section>
  );
}

const PLACES = [
  { label: 'ERP', logos: ['sap', 'odoo', 'dynamics365'], has: 'has the stock.', knows: 'Stock, BOMs, work orders' },
  { label: 'Supplier portal', logos: ['sap', 'oracle'], has: 'has the PO.', knows: 'POs, confirmations, ship dates' },
  { label: 'CRM', logos: ['salesforce', 'hubspot', 'zoho'], has: 'has the customer.', knows: 'Accounts, orders, promise dates' },
  { label: 'Inbox', logos: ['microsoftoutlook', 'gmail'], has: 'has the truth.', knows: 'What actually changed' },
];

export function Problem() {
  return (
    <section id="why" className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1]">
        <Eyebrow index="02">The problem</Eyebrow>
        <div className="mt-10 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <h2 className="t-h2 md:col-span-7">Every answer lives in four places.</h2>
          <p className="t-lede md:col-span-5">A supplier slips by email. The PO sits in the supplier portal, the stock in the ERP, the promise date in the CRM. Connecting them is someone's whole morning.</p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLACES.map((p) => (
            <Framed key={p.label} hatch className="flex min-h-[260px] flex-col justify-between p-6">
              <div className="relative z-[1] flex items-center justify-between">
                <span className="t-mono text-[var(--ink-3)]">{p.label}</span>
                <span className="flex items-center gap-2 text-[var(--ink-3)]">{p.logos.map((l) => <Logo key={l} name={l} size={15} />)}</span>
              </div>
              <div className="relative z-[1]">
                <p className="text-[clamp(28px,2.6vw,38px)] leading-[1.05] tracking-[-0.035em]">{p.has}</p>
                <p className="t-mono mt-4 !normal-case !tracking-[0.02em] text-[var(--ink-3)]">{p.knows}</p>
              </div>
            </Framed>
          ))}
        </div>
        <Framed hatch dark className="mt-3 flex flex-col gap-5 border-[var(--ink)] bg-[var(--ink)] p-6 text-[var(--paper)] sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-7" style={{ background: 'var(--ink)' }}>
          <div className="relative z-[1] flex items-center gap-4">
            <VertexMark size={34} ink="var(--paper)" />
            <p className="text-[clamp(24px,2.3vw,34px)] leading-[1.1] tracking-[-0.03em]">Vertex reads all four, and connects them.</p>
          </div>
          <p className="t-mono relative z-[1] text-[#b9b2a7]">One answer · with its sources</p>
        </Framed>
      </div>
    </section>
  );
}
