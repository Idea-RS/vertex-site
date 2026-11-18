// The shell every page but home shares: head, nav pill, fold-out menu, footer. Pages are written as small modules in
// site-src/pages/ and rendered to public/<path>index.html by site-src/build.mjs (`npm run pages`). Home stays its own
// file (public/landing-pages/sublevel-studio.html) because of the 3D loft.

export const SITE = 'https://www.tryvertex.tech';
export const BOOK = 'https://bookings.cloud.microsoft/bookwithme/user/b8199dfdbb07462ba17cbdcd5a7cf1e8@tryvertex.tech/meetingtype/EudswSDco0ucZoZGBuzbCQ2?anonymous&amp;ismsaljsauthenabled&amp;ep=mlink';
export const MAIL = 'founder@tryvertex.tech';
export const LOGIN = 'https://app.tryvertex.tech/sign-in';
/** while tryvertex.tech still shows the gate on home (body.waitlist-mode), the other pages ask not to be indexed */
export const GATED = true;

/** a Book a demo link: opens the booking page in a new tab; cta names the click for analytics */
export const book = (cta, cls = '', label = 'Book a demo') =>
  `<a class="${cls}" href="${BOOK}" target="_blank" rel="noopener" data-book data-cta="${cta}">${label}</a>`;
export const mail = (cta, label = MAIL) => `<a href="mailto:${MAIL}" data-cta="${cta}">${label}</a>`;

export const C = '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';
export const kick = (n, label) => `<div class="sec-head"><span class="kick">${n ? `${n} · ` : ''}${label}</span><hr class="rule" data-line></div>`;
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const NAV = [
  ['flip', '/flip/', 'FLIP'],
  ['how', '/how-it-works/', 'How it works'],
  ['samples', '/samples/', 'Samples'],
  ['security', '/security/', 'Security'],
  ['about', '/about/', 'About'],
  ['resources', '/resources/', 'Resources'],
];
const MENU = [...NAV, ['use-cases', '/use-cases/', 'Use cases']];

/** the clipped orange button and its quiet partner */
export const ctas = (cta = 'demo_page', ghost = null) =>
  `<div class="hero-ctas">${book(cta, 'cta-clip', '<span>Book a demo</span><span class="arr" aria-hidden="true">↗</span>')}${ghost ? `<a class="cta-ghost" href="${ghost[0]}">${ghost[1]} <span class="arr" aria-hidden="true">${ghost[2] || '→'}</span></a>` : ''}</div>`;

/** the page's opening: eyebrow, framed headline, framed lede, buttons */
export const hero = ({ eyebrow, right = '2D → 3D CAD', h1, lede, buttons = '' }) => `
  <section class="grid-layout phero">
    <div class="eyebrow"><span>${eyebrow}</span><hr class="rule" data-line><span>${right}</span></div>
    <article>
      <div class="framed">${C}<h1 class="f-h0" data-ps>${h1}</h1></div>
      ${lede ? `<div class="framed lede">${C}<p class="f-h4" data-ps>${lede}</p></div>` : ''}
      ${buttons}
    </article>
  </section>`;

/** the closing call: the same box as home's */
export const closing = (lead = 'Bring your hardest drawing.', desc = 'A 30-minute call. Bring a 2D drawing and we convert it to a 3D CAD model live, then go through every dimension FLIP measured.') => `
  <section class="grid-layout contact" id="people">
    <div class="box framed">${C}
      <div class="lines with-diagonal-lines"></div>
      <p class="tag">Book a Demo</p>
      <h2 class="lead f-h1" data-ps>${lead}</h2>
      <p class="desc f-h4" data-ps>${desc}</p>
      <div class="mail">${book('demo_page', 'cta-clip big', '<span>Book a demo</span><span class="arr" aria-hidden="true">↗</span>')}</div>
      <p class="alt f-p">or email ${mail('email_page')}</p>
    </div>
  </section>`;

function nav(active) {
  const links = NAV.map(([k, href, label]) => `<a class="blink${k === active ? ' active' : ''}" href="${href}"${k === active ? ' aria-current="page"' : ''}>${label}</a>`).join('\n      ');
  return `<nav id="topnav" class="f-nav" aria-label="Main">
  <div class="pillbar">
    <i class="ex ex-b" aria-hidden="true"></i>
    <i class="frame" aria-hidden="true"></i>
    <i class="glint" aria-hidden="true"></i>
    <i class="cnr tl" aria-hidden="true"></i><i class="cnr tr" aria-hidden="true"></i><i class="cnr bl" aria-hidden="true"></i><i class="cnr br" aria-hidden="true"></i>
    <a class="logo" href="/" aria-label="Vertex, home"><span class="wordmark">VERTEX</span></a>
    <div class="center">
      ${links}
    </div>
    <div class="right">
      <span class="term arcade metal" aria-hidden="true"><span class="led"></span><span class="prompt">vertex</span><span class="txt">online</span><span class="cur"></span></span>
      <a class="icon mail blink arcade metal" href="mailto:${MAIL}" aria-label="Email the founders" title="${MAIL}" data-cta="email_nav"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm.6 1.5 6.4 4.9L16.4 6H3.6ZM3.5 7.6v7.3h13V7.6L10 12.5 3.5 7.6Z"/></svg></a>
      <a class="login blink" href="${LOGIN}" data-cta="login_nav">Log in</a>
      ${book('demo_nav', 'btn-join arcade metal')}
      <button class="icon burger arcade metal" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="5" width="14" height="1.6" rx=".8"/><rect x="3" y="9.2" width="14" height="1.6" rx=".8"/><rect x="3" y="13.4" width="14" height="1.6" rx=".8"/></svg></button>
    </div>
  </div>
</nav>

<div class="menu" id="menu" hidden>
  <div class="menu-panel framed">${C}
    <button class="menu-close" type="button" aria-label="Close menu">[✕] close</button>
    <nav class="menu-nav" aria-label="Full menu">
      <a href="/">Home</a>
      ${MENU.map(([, href, label]) => `<a href="${href}">${label}</a>`).join('\n      ')}
      <a href="${LOGIN}">Log in</a>
      ${book('demo_menu', '', 'Book a demo')}
    </nav>
    <div class="menu-foot">
      <p><b>${MAIL}</b></p>
      <p>Ahmedabad, India &amp; Georgia, USA</p>
      <p>2D drawings → 3D CAD</p>
    </div>
  </div>
</div>`;
}

function footer() {
  return `<footer id="blog">
  <div class="grid-layout"><hr class="rule" data-line style="grid-column:1/-1"></div>
  <div class="grid-layout fcard-wrap" id="waitlist">
    <div class="fcard framed">${C}
      <p class="tag">Book a Demo</p>
      <h3 class="f-h2">Bring your hardest drawing.</h3>
      <p class="sub f-h4">A 30-minute call. Bring a 2D drawing and we convert it to a 3D CAD model live.</p>
      <div class="signup">
        <div class="threeui-page-button-stage threeui-page-button-stage--ember-keycap" data-mode="dark" data-variant="ember-keycap">
          <span class="threeui-page-button-ember-wrap">
            <a class="threeui-page-button threeui-page-button--ember-keycap" href="${BOOK}" target="_blank" rel="noopener" data-book data-cta="demo_card">
              <svg class="threeui-page-button__spark" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4 L61 39 L96 50 L61 61 L50 96 L39 61 L4 50 L39 39 Z" /></svg>
              <span class="lbl">Book a demo</span>
              <span class="threeui-page-button__price">30 min</span>
            </a>
            <span class="threeui-page-button-ember-glow" aria-hidden="true"></span>
            <span class="threeui-page-button-ember-bloom" aria-hidden="true"></span>
          </span>
        </div>
      </div>
      <p class="fine">Or write to <a href="mailto:${MAIL}" data-cta="email_footer">${MAIL}</a></p>
    </div>
  </div>
  <div class="grid-layout mark-wrap">
    <div class="mark"><svg viewBox="0 0 1673 149" xmlns="http://www.w3.org/2000/svg" aria-label="VERTEX"><text x="50%" y="132" text-anchor="middle" font-family="Geist, 'Geist Fallback', Arial, sans-serif" font-weight="600" font-size="168" letter-spacing="40">VERTEX</text></svg></div>
  </div>
  <div class="grid-layout bottom">
    <div class="links f-h3">${[...MENU.map(([, h, l]) => `<a class="blink" href="${h}">${l}</a>`), book('demo_footer', 'blink', 'Book a Demo'), `<a class="blink" href="mailto:${MAIL}" data-cta="email_footer">Contact</a>`].join('')}</div>
    <div class="social"><a href="mailto:${MAIL}" aria-label="Email" title="Email" data-cta="email_footer"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm.6 1.5 6.4 4.9L16.4 6H3.6ZM3.5 7.6v7.3h13V7.6L10 12.5 3.5 7.6Z"/></svg></a></div>
    <p class="copy f-p">© 2026 Vertex · tryvertex.tech · <a href="/privacy/">Privacy (draft)</a> · <a href="/terms/">Terms (draft)</a></p>
  </div>
</footer>`;
}

/** the whole document */
export function page({ path, title, description, nav: active = '', body, head = '', scripts = '', noindex = false, cls = '' }) {
  const url = SITE + path;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex || GATED ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="Vertex">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/site/base.css">
<link rel="stylesheet" href="/site/components.css">
<link rel="stylesheet" href="/site/pages.css">
${head}</head>
<body class="page ${cls}">
<a class="skip" href="#main">Skip to the content</a>
<div class="grain" aria-hidden="true"></div>
${nav(active)}

<div id="layout">
<div class="vrules" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
<main id="main">
${body}
</main>

${footer()}
</div>
<script src="/js/particle-scroll.js" defer></script>
<script src="/site/site.js" defer></script>
${scripts}</body>
</html>
`;
}
