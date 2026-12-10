// Generates the static site into /docs (served by GitHub Pages).
// Usage: node scripts/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brand, products, faqs, testimonials, partners } from '../src/site-data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const SITE_URL = (process.env.SITE_URL || 'https://exceptionalappstudios-ship-it.github.io/ashapura_enterprise/').replace(/\/?$/, '/');
const VERSION = Date.now().toString(36);

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = (r, slug, w = 900) => `${r}assets/img/products/${slug}-${w}.webp`;
const srcset = (r, slug) => `${img(r, slug, 480)} 480w, ${img(r, slug, 900)} 900w`;
const pouch = (r, p, { cls = '', sizes = '(max-width: 700px) 70vw, 420px', eager = false, alt } = {}) =>
  `<img class="${cls}" src="${img(r, p.slug)}" srcset="${srcset(r, p.slug)}" sizes="${sizes}" width="900" height="${Math.round(900 * 1511 / 990)}" alt="${esc(alt || `AE Foods Instant ${p.name} pouch`)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

// ---------- Icons ----------
const icon = (name) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-bolt" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 20s-7-4.4-9.2-9C1.2 7.5 3.4 4 7 4c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.6 0 5.8 3.5 4.2 7-2.2 4.6-9.2 9-9.2 9z"/></symbol>
<symbol id="i-whisk" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 8h14l-1.5 11a2 2 0 0 1-2 1.7h-7a2 2 0 0 1-2-1.7L5 8z"/><path d="M9 8V5a3 3 0 0 1 6 0v3M9 13h6"/></g></symbol>
<symbol id="i-party" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 9 7l8 8-13 5z"/><path d="M14 4v2M19 9h2M17 6l1.5-1.5M15 10c2-2 4-2 5-1"/></g></symbol>
<symbol id="i-store" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 9 5 4h14l2 5M3 9h18v1a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V9z"/><path d="M5 13v7h14v-7M10 20v-4h4v4"/></g></symbol>
<symbol id="i-box" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/></g></symbol>
<symbol id="i-cart" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/><circle cx="9.5" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></g></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-minus" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M5 12h14"/></symbol>
<symbol id="i-gift" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8S10.5 3 8 4s0 4 4 4zm0 0s1.5-5 4-4 0 4-4 4z"/></g></symbol>
<symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h10"/></symbol>
<symbol id="i-insta" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></g></symbol>
<symbol id="i-fb" viewBox="0 0 24 24"><path fill="currentColor" d="M14 8V6.5c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.7 2 14.6 2 12.2 2 10.6 3.4 10.6 6.1V8H8v3.3h2.6V22H14V11.3h2.7L17 8h-3z"/></symbol>
<symbol id="i-yt" viewBox="0 0 24 24"><path fill="currentColor" d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3L10 15z"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
<!-- decorative flavour elements -->
<symbol id="d-chunk" viewBox="0 0 100 100"><defs><linearGradient id="gc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a32"/><stop offset=".55" stop-color="#4a2a1c"/><stop offset="1" stop-color="#2a150d"/></linearGradient></defs><rect x="8" y="8" width="84" height="84" rx="10" fill="url(#gc)"/><rect x="20" y="20" width="27" height="27" rx="5" fill="#5c3523" stroke="#82533a" stroke-width="2"/><rect x="53" y="20" width="27" height="27" rx="5" fill="#5c3523" stroke="#82533a" stroke-width="2"/><rect x="20" y="53" width="27" height="27" rx="5" fill="#4f2d1e" stroke="#73462f" stroke-width="2"/><rect x="53" y="53" width="27" height="27" rx="5" fill="#4f2d1e" stroke="#73462f" stroke-width="2"/></symbol>
<symbol id="d-bean" viewBox="0 0 100 130"><defs><radialGradient id="gb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8b5a3c"/><stop offset=".6" stop-color="#4b2a1a"/><stop offset="1" stop-color="#241109"/></radialGradient></defs><ellipse cx="50" cy="65" rx="40" ry="58" fill="url(#gb)"/><path d="M50 10c-14 22 14 40 0 110" fill="none" stroke="#1d0d06" stroke-width="7" stroke-linecap="round"/></symbol>
<symbol id="d-drop" viewBox="0 0 100 130"><defs><radialGradient id="gd" cx=".35" cy=".55" r=".7"><stop offset="0" stop-color="#9a6243"/><stop offset=".5" stop-color="#5a301d"/><stop offset="1" stop-color="#2b140b"/></radialGradient></defs><path d="M50 4C38 40 12 60 12 88a38 38 0 0 0 76 0C88 60 62 40 50 4z" fill="url(#gd)"/><ellipse cx="36" cy="84" rx="8" ry="14" fill="#fff" opacity=".25"/></symbol>
<symbol id="d-chip" viewBox="0 0 100 100"><defs><linearGradient id="gch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6e412a"/><stop offset="1" stop-color="#2a140b"/></linearGradient></defs><path d="M50 6c6 14 30 40 38 62 6 18-14 26-38 26S6 86 12 68C20 46 44 20 50 6z" fill="url(#gch)"/><path d="M40 40c-6 10-12 20-14 30" stroke="#a46d4c" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none"/></symbol>
<symbol id="d-cream" viewBox="0 0 100 100"><defs><radialGradient id="gw" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#fffaf2"/><stop offset=".7" stop-color="#f0e0c8"/><stop offset="1" stop-color="#d8bf9c"/></radialGradient></defs><circle cx="50" cy="50" r="44" fill="url(#gw)"/></symbol>
</svg>`;

// ---------- Layout ----------
const NAV = [
  ['Products', 'products/'],
  ['How it works', '#how-it-works'],
  ['For business', '#business'],
  ['Bulk orders', 'bulk-orders/'],
  ['FAQ', '#faq'],
];

function header(r, isHome) {
  const link = (h) => (h.startsWith('#') ? (isHome ? h : `${r}${h}`) : `${r}${h}`);
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <div class="nav__inner">
    <a class="nav__brand" href="${r}" aria-label="AE Foods home">
      <img src="${r}assets/img/logo-160.webp" width="44" height="44" alt="AE Foods logo">
      <span>AE Foods</span>
    </a>
    <nav class="nav__links" aria-label="Main">
      ${NAV.map(([t, h]) => `<a href="${link(h)}">${t}</a>`).join('')}
    </nav>
    <div class="nav__actions">
      <button class="btn btn--caramel btn--sm nav__sample" data-open-sample>${icon('gift')}<span>Free sample</span></button>
      <button class="nav__cart" data-open-cart aria-label="Open cart">${icon('cart')}<span class="nav__count" data-cart-count hidden>0</span></button>
      <button class="nav__burger" data-open-menu aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="mmenu" id="mobile-menu" data-menu hidden>
  <div class="mmenu__head">
    <img src="${r}assets/img/logo-160.webp" width="44" height="44" alt="">
    <button class="icon-btn" data-close-menu aria-label="Close menu">${icon('close')}</button>
  </div>
  <nav aria-label="Mobile">
    ${NAV.map(([t, h], i) => `<a href="${link(h)}" style="--i:${i}">${t}</a>`).join('')}
    <a href="${r}contact/" style="--i:${NAV.length}">Contact</a>
  </nav>
  <div class="mmenu__cta">
    <button class="btn btn--caramel btn--lg" data-open-sample>${icon('gift')} Order free sample</button>
    <a class="btn btn--ghost-light btn--lg" href="${r}bulk-orders/">Bulk enquiry</a>
  </div>
</div>`;
}

function footer(r) {
  return `
<footer class="footer">
  <div class="footer__drip" aria-hidden="true"></div>
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <img src="${r}assets/img/logo-320.webp" width="88" height="88" alt="AE Foods logo" loading="lazy">
      <p>${esc(brand.description)}</p>
      <div class="footer__social">
        <a href="${brand.social.instagram}" aria-label="Instagram">${icon('insta')}</a>
        <a href="${brand.social.facebook}" aria-label="Facebook">${icon('fb')}</a>
        <a href="${brand.social.youtube}" aria-label="YouTube">${icon('yt')}</a>
      </div>
    </div>
    <div>
      <h3>Products</h3>
      <ul>${products.map((p) => `<li><a href="${r}products/${p.slug}/">${p.short}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h3>Company</h3>
      <ul>
        <li><a href="${r}about/">About us</a></li>
        <li><a href="${r}contact/">Contact us</a></li>
        <li><a href="${r}bulk-orders/">Bulk orders</a></li>
        <li><a href="${r}bulk-orders/?type=Distributor#enquiry">Become a distributor</a></li>
        <li><a href="${r}#faq">FAQ</a></li>
      </ul>
    </div>
    <div>
      <h3>Get in touch</h3>
      <ul class="footer__contact">
        <li><a href="#" data-wa-link>${icon('wa')} WhatsApp us</a></li>
        <li><a href="mailto:${brand.email}">${esc(brand.email)}</a></li>
        <li>${esc(brand.phoneDisplay)}</li>
        <li>${esc(brand.address)}</li>
      </ul>
    </div>
  </div>
  <div class="wrap footer__base">
    <p>© <span data-year>2026</span> ${brand.name} · ${brand.legalName}. All rights reserved.</p>
    <p><a href="${r}privacy/">Privacy policy</a> · <a href="${r}terms/">Terms &amp; conditions</a></p>
  </div>
  <div class="footer__word" aria-hidden="true">AE FOODS</div>
</footer>`;
}

const qtyOptions = ['Free sample', '10+', '50+', '100+'];

function overlays(r) {
  return `
<div class="sticky-cta" data-sticky-cta>
  <button class="btn btn--caramel" data-open-sample>${icon('gift')} Free sample</button>
  <a class="btn btn--cream" href="${r}products/">${icon('cart')} Shop</a>
</div>

<dialog class="modal" data-sample-modal aria-labelledby="sample-title">
  <form class="modal__card" data-sample-form novalidate>
    <button type="button" class="icon-btn modal__close" data-close-modal aria-label="Close">${icon('close')}</button>
    <div class="modal__head">
      <div class="modal__pouches" aria-hidden="true">${products.map((p, i) => `<img src="${img(r, p.slug, 480)}" alt="" style="--i:${i}" loading="lazy">`).join('')}</div>
      <p class="eyebrow">Try before you buy</p>
      <h2 id="sample-title">Order your free sample</h2>
      <p class="muted">Tell us where to send it. Your request opens in WhatsApp, ready to send.</p>
    </div>
    <div class="modal__body" data-form-body>
      <div class="field">
        <label for="s-name">Full name</label>
        <input id="s-name" name="name" autocomplete="name" required minlength="2" placeholder="Your name">
        <p class="field__err" aria-live="polite"></p>
      </div>
      <div class="field">
        <label for="s-phone">Phone number</label>
        <input id="s-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="10-digit mobile number" pattern="^(\\+?91[\\s-]?)?[6-9]\\d{4}[\\s-]?\\d{5}$">
        <p class="field__err" aria-live="polite"></p>
      </div>
      <div class="field">
        <label for="s-address">Delivery address</label>
        <textarea id="s-address" name="address" autocomplete="street-address" rows="3" required minlength="10" placeholder="House / shop no., street, area, city, PIN code"></textarea>
        <p class="field__err" aria-live="polite"></p>
      </div>
      <fieldset class="field">
        <legend>Required quantity</legend>
        <div class="chips" role="radiogroup">
          ${qtyOptions.map((q, i) => `<label class="chip"><input type="radio" name="quantity" value="${q}" ${i === 0 ? 'checked' : ''} required><span>${q === 'Free sample' ? icon('gift') : ''}${q}${q !== 'Free sample' ? ' packs' : ''}</span></label>`).join('')}
        </div>
      </fieldset>
      <fieldset class="field">
        <legend>Flavours you want to try <span class="muted">(optional)</span></legend>
        <div class="chips">
          ${products.map((p) => `<label class="chip chip--flavour" style="--c:${p.theme.bg}"><input type="checkbox" name="flavours" value="${p.short}"><span>${p.short}</span></label>`).join('')}
        </div>
      </fieldset>
      <button class="btn btn--wa btn--lg btn--block" type="submit">${icon('wa')} Send request on WhatsApp</button>
      <p class="tiny muted">By submitting you agree to be contacted about your request on WhatsApp or phone.</p>
    </div>
    <div class="modal__done" data-form-done hidden>
      <div class="done-badge">${icon('check')}</div>
      <h3>Almost there!</h3>
      <p>WhatsApp has opened with your request. Just tap <strong>Send</strong> and our team will confirm your sample.</p>
      <p class="muted tiny">WhatsApp didn’t open? <a href="#" data-wa-retry>Tap here</a>.</p>
      <button type="button" class="btn btn--dark" data-close-modal>Done</button>
    </div>
  </form>
</dialog>

<aside class="drawer" data-cart-drawer aria-label="Shopping cart" hidden>
  <div class="drawer__scrim" data-close-cart></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabindex="-1">
    <div class="drawer__head">
      <h2 id="cart-title">Your cart</h2>
      <button class="icon-btn" data-close-cart aria-label="Close cart">${icon('close')}</button>
    </div>
    <div class="drawer__items" data-cart-items></div>
    <div class="drawer__foot">
      <div class="drawer__total"><span>Subtotal</span><strong data-cart-subtotal>—</strong></div>
      <p class="tiny muted" data-cart-note></p>
      <a class="btn btn--caramel btn--lg btn--block" href="${r}checkout/" data-checkout-btn>Checkout ${icon('arrow')}</a>
    </div>
  </div>
</aside>
<div class="toast" data-toast role="status" aria-live="polite"></div>`;
}

function page({ path = '', depth = 0, title, description, body, ogImage = 'assets/img/og-image.jpg', jsonld = [], bodyClass = '', isHome = false, noindex = false }) {
  const r = depth ? '../'.repeat(depth) : './';
  const url = SITE_URL + path;
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Organization', name: brand.name, legalName: brand.legalName,
      url: SITE_URL, logo: SITE_URL + 'assets/img/logo-512.png', description: brand.description,
    },
    ...jsonld,
  ];
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#25140F">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${brand.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}${ogImage}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE_URL}${ogImage}">
<link rel="icon" href="${r}favicon.png" type="image/png">
<link rel="apple-touch-icon" href="${r}apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=DM+Sans:opsz,wght@9..40,400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}assets/css/styles.css?v=${VERSION}">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body class="${bodyClass}" data-root="${r}">
${SPRITE}
${header(r, isHome)}
<main id="main">
${body(r)}
</main>
${footer(r)}
${overlays(r)}
<script src="${r}assets/js/config.js?v=${VERSION}"></script>
<script src="${r}assets/js/products.js?v=${VERSION}"></script>
<script src="${r}assets/js/main.js?v=${VERSION}" defer></script>
</body>
</html>`;
}

// ---------- Shared blocks ----------
const floaters = (set) =>
  set.map(([sym, x, y, s, rot, depth, blur]) =>
    `<svg class="floater" style="--x:${x}%;--y:${y}%;--s:${s};--r:${rot}deg;--d:${depth};--b:${blur}px" aria-hidden="true"><use href="#d-${sym}"/></svg>`).join('');

const HERO_FLOATERS = [
  ['chunk', 8, 18, 9, -18, 0.9, 6], ['drop', 82, 14, 6, 22, 0.6, 0], ['bean', 88, 62, 8, 40, 1.2, 4],
  ['chip', 14, 70, 6, -30, 0.5, 0], ['chunk', 45, 70, 4.5, 25, 0.4, 0], ['cream', 40, 12, 3, 0, 0.3, 2],
  ['bean', 62, 8, 4, -50, 0.25, 3], ['drop', 70, 88, 3.5, 160, 0.35, 0], ['chip', 92, 36, 4, 15, 0.3, 2],
];

const productCtas = (p, r) => `
  <div class="pcta">
    <a class="btn btn--dark" href="${r}products/${p.slug}/">Product details ${icon('arrow')}</a>
    <button class="btn btn--line" data-add-to-cart="${p.slug}" ${p.packSizes[0] ? `data-size="${esc(p.packSizes[0])}"` : ''}>${icon('cart')} Order now</button>
  </div>`;

const packLine = (p) => (p.packSizes.length ? p.packSizes.join(' · ') : '<span class="tbc">Pack size to be confirmed</span>');

const bulkForm = (r) => `
<form class="bulk-form" data-bulk-form novalidate>
  <div class="grid-2">
    <div class="field"><label for="b-name">Full name *</label><input id="b-name" name="name" autocomplete="name" required minlength="2"><p class="field__err" aria-live="polite"></p></div>
    <div class="field"><label for="b-biz">Business name *</label><input id="b-biz" name="business" autocomplete="organization" required minlength="2"><p class="field__err" aria-live="polite"></p></div>
    <div class="field"><label for="b-phone">Phone number *</label><input id="b-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required pattern="^(\\+?91[\\s-]?)?[6-9]\\d{4}[\\s-]?\\d{5}$" placeholder="10-digit mobile"><p class="field__err" aria-live="polite"></p></div>
    <div class="field"><label for="b-email">Email address *</label><input id="b-email" name="email" type="email" autocomplete="email" required><p class="field__err" aria-live="polite"></p></div>
    <div class="field"><label for="b-city">City / location *</label><input id="b-city" name="city" autocomplete="address-level2" required minlength="2"><p class="field__err" aria-live="polite"></p></div>
    <div class="field"><label for="b-type">Business type *</label>
      <select id="b-type" name="businessType" required>
        <option value="">Select…</option>
        ${['Café', 'Restaurant', 'Juice / shake shop', 'Hotel', 'Caterer', 'Retailer', 'Distributor', 'Starting a new business', 'Other'].map((o) => `<option>${o}</option>`).join('')}
      </select><p class="field__err" aria-live="polite"></p></div>
    <div class="field"><label for="b-qty">Approximate quantity required *</label>
      <select id="b-qty" name="quantity" required>
        <option value="">Select…</option>
        ${['10+ packs', '50+ packs', '100+ packs', '500+ packs', 'Not sure yet'].map((o) => `<option>${o}</option>`).join('')}
      </select><p class="field__err" aria-live="polite"></p></div>
    <fieldset class="field"><legend>Products interested in *</legend>
      <div class="chips">${products.map((p) => `<label class="chip chip--flavour" style="--c:${p.theme.bg}"><input type="checkbox" name="products" value="${p.short}"><span>${p.short}</span></label>`).join('')}</div>
      <p class="field__err" aria-live="polite"></p>
    </fieldset>
  </div>
  <div class="field"><label for="b-msg">Additional message</label><textarea id="b-msg" name="message" rows="4" placeholder="Tell us about your outlet, menu or distribution area"></textarea></div>
  <input type="text" name="company_website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="bulk-form__actions">
    <button class="btn btn--caramel btn--lg" type="submit" data-submit>Submit bulk enquiry ${icon('arrow')}</button>
    <p class="tiny muted">We reply on WhatsApp, phone or email.</p>
  </div>
  <div class="form-status" data-form-status role="status" aria-live="polite" hidden></div>
</form>`;

// ---------- Home ----------
function home(r) {
  const p0 = products[0];
  return `
<section class="hero" data-hero style="--hbg:${p0.theme.bg};--hglow:${p0.theme.glow};--hink:${p0.theme.ink}">
  <div class="hero__bg" aria-hidden="true"><div class="hero__glow"></div><div class="hero__grain"></div></div>
  <div class="hero__word" aria-hidden="true">${products.map((p, i) => `<span class="${i === 0 ? 'is-active' : ''}" data-hero-word>${p.word.split('').map((c, j) => `<i style="--j:${j}">${c === ' ' ? '&nbsp;' : c}</i>`).join('')}</span>`).join('')}</div>
  <div class="hero__stage" data-parallax-root>
    <div class="hero__floaters" data-depth="1">${floaters(HERO_FLOATERS)}</div>
    <div class="hero__pouches" data-tilt-hero>
      ${products.map((p, i) => pouch(r, p, { cls: `hero__pouch ${i === 0 ? 'is-active' : ''}`, eager: i === 0, sizes: '(max-width: 700px) 62vw, 400px' })).join('')}
    </div>
    <div class="hero__shadow" aria-hidden="true"></div>
  </div>
  <div class="hero__copy">
    <p class="eyebrow eyebrow--light"><span class="dot"></span> AE Foods instant premix shakes</p>
    <h1 class="hero__title"><span class="line"><span>Your favourite shakes.</span></span><span class="line"><span>Ready in <em>minutes.</em></span></span></h1>
    <p class="hero__sub">Experience delicious, creamy shakes without the hassle. Just prepare, pour and enjoy. Perfect for everyday cravings and growing food businesses.</p>
    <div class="hero__ctas">
      <a class="btn btn--caramel btn--lg" href="#products">Explore our products ${icon('arrow')}</a>
      <a class="btn btn--ghost-light btn--lg" href="#start-business">Start your business</a>
    </div>
  </div>
  <div class="hero__switch">
    <button class="round-btn" data-hero-prev aria-label="Previous flavour">${icon('arrow')}</button>
    <div class="hero__meta">
      <span class="hero__count"><b data-hero-index>01</b> / 0${products.length}</span>
      <a class="hero__name" data-hero-name href="${r}products/${p0.slug}/">${p0.name}</a>
    </div>
    <button class="round-btn" data-hero-next aria-label="Next flavour">${icon('arrow')}</button>
  </div>
  <div class="hero__dots" role="tablist" aria-label="Choose flavour">
    ${products.map((p, i) => `<button role="tab" aria-selected="${i === 0}" aria-label="${p.short}" data-hero-dot="${i}" style="--c:${p.theme.bg}"></button>`).join('')}
  </div>
  <script type="application/json" data-hero-data>${JSON.stringify(products.map((p) => ({ slug: p.slug, name: p.name, ...p.theme })))}</script>
</section>

<section class="ribbon-wrap" aria-label="Highlights">
  <svg class="ribbon" viewBox="0 0 1600 220" preserveAspectRatio="none" aria-hidden="true">
    <path id="ribbon-path" d="M-200 150 C 100 40, 350 40, 600 120 S 1100 210, 1300 100 S 1650 40, 1900 110" fill="none"/>
    <use href="#ribbon-path" class="ribbon__band" />
    <text class="ribbon__text"><textPath href="#ribbon-path" startOffset="0" data-ribbon>READY IN MINUTES ✦ THICK &amp; CREAMY ✦ CAFÉ STYLE ✦ JUST ADD MILK ✦ INSTANT &amp; EASY ✦ READY IN MINUTES ✦ THICK &amp; CREAMY ✦ CAFÉ STYLE ✦ JUST ADD MILK ✦ INSTANT &amp; EASY ✦ READY IN MINUTES ✦ THICK &amp; CREAMY ✦ CAFÉ STYLE ✦</textPath></text>
  </svg>
</section>

<section class="section usp" id="why">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">Why AE Foods</p>
      <h2 class="h2">Big taste. <em>Zero fuss.</em></h2>
      <p class="lead">Instant shake premixes that make café-style drinks simple — at home, at the counter and at scale.</p>
    </div>
    <div class="usp__grid">
      ${[
        ['bolt', 'Ready in minutes', 'Instant premixes — just add milk and mix or blend.'],
        ['heart', 'Irresistible taste', 'Thick, creamy shakes in four crowd-favourite flavours.'],
        ['whisk', 'Easy to prepare', 'No complicated recipes, no special skills, no mess.'],
        ['party', 'Every occasion', 'Chilled frappes for summer, rich hot chocolate for winter.'],
        ['store', 'Ideal for businesses', 'Consistent drinks for cafés, restaurants and juice shops.'],
        ['box', 'Convenient premix', 'Easy to store, easy to serve, easy to scale.'],
      ].map(([ic, t, d], i) => `<article class="usp__card reveal" style="--i:${i}"><div class="usp__icon">${icon(ic)}</div><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="products" id="products" aria-labelledby="products-title">
  <div class="wrap section-head section-head--center reveal">
    <p class="eyebrow">Explore our products</p>
    <h2 class="h2" id="products-title">Four flavours. <em>Endless cravings.</em></h2>
    <p class="lead">Instant milkshake premixes for home and for business. Pick your favourite — or try them all.</p>
  </div>
  ${products.map((p, i) => `
  <article class="chapter ${i % 2 ? 'chapter--flip' : ''}" style="--bg:${p.theme.bg};--ink:${p.theme.ink};--accent:${p.theme.accent};--glow:${p.theme.glow}" data-chapter>
    <div class="chapter__num" aria-hidden="true">0${i + 1}</div>
    <div class="chapter__media">
      <div class="chapter__disc" aria-hidden="true"></div>
      <a href="${r}products/${p.slug}/" class="chapter__pouch" data-tilt aria-label="${esc(p.name)} details">${pouch(r, p, { sizes: '(max-width: 800px) 70vw, 440px' })}</a>
      <div class="chapter__floaters" aria-hidden="true">${floaters(p.slug.includes('coffee') ? [['bean', 8, 20, 6, 20, 1, 0], ['bean', 84, 70, 5, -40, 0.6, 2], ['drop', 80, 14, 4, 10, 0.4, 0]] : p.slug.includes('vanilla') ? [['cream', 10, 24, 6, 0, 1, 0], ['cream', 84, 68, 4, 0, 0.5, 2], ['drop', 82, 16, 3.5, 10, 0.4, 0]] : [['chunk', 6, 22, 7, -20, 1, 0], ['chip', 86, 66, 5, 20, 0.6, 2], ['drop', 80, 12, 4, 10, 0.4, 0]])}</div>
    </div>
    <div class="chapter__body reveal">
      <p class="eyebrow">${p.kicker} · ${p.serve}</p>
      <h3 class="chapter__title">${p.name.replace(' Premix', '')}<span> premix</span></h3>
      <p class="chapter__tag">${esc(p.tagline)}</p>
      <p>${esc(p.description)}</p>
      <ul class="claims">${p.packClaims.slice(0, 3).map((c) => `<li>${icon('check')}${esc(c)}</li>`).join('')}</ul>
      <dl class="chapter__facts">
        <div><dt>Pack size</dt><dd>${packLine(p)}</dd></div>
        <div><dt>Price</dt><dd data-price="${p.slug}">Price on request</dd></div>
      </dl>
      ${productCtas(p, r)}
    </div>
  </article>`).join('')}
</section>

<section class="how" id="how-it-works" data-how>
  <div class="how__sticky">
    <div class="how__spot" aria-hidden="true"></div>
    <div class="how__dust" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<span style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 100}%;--t:${6 + (i % 5) * 2}s;--dl:${-(i % 7)}s;--sz:${2 + (i % 4)}px"></span>`).join('')}</div>
    <div class="wrap how__grid">
      <div class="how__copy">
        <p class="eyebrow eyebrow--light">How it works</p>
        <h2 class="h2 h2--light">Three steps to a <em>perfect shake.</em></h2>
        <ol class="how__steps">
          ${[
            ['Choose your favourite flavour', 'Cold Coco, Coffee Frappe, Vanilla Frappe or Hot Chocolate.'],
            ['Prepare in just minutes', 'Add chilled milk and blend for frappes, or hot milk and mix for hot chocolate.'],
            ['Enjoy a delicious shake', 'Pour, top it your way and serve — thick, creamy and café-style.'],
          ].map(([t, d], i) => `<li class="how__step ${i === 0 ? 'is-active' : ''}" data-how-step="${i}"><span class="how__n">0${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
        </ol>
        <div class="how__bar" aria-hidden="true"><span data-how-bar></span></div>
      </div>
      <div class="how__stage" aria-hidden="true">
        <div class="how__pedestal"></div>
        <div class="how__pouchwrap" data-how-pouch>${products.map((p, i) => pouch(r, p, { cls: `how__pouch ${i === 0 ? 'is-active' : ''}`, alt: '' })).join('')}</div>
        <div class="how__labels">
          <span class="how__label" data-how-label="0">${products.length} flavours</span>
          <span class="how__label" data-how-label="1">Just add milk</span>
          <span class="how__label" data-how-label="2">Pour &amp; enjoy</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section split" id="business">
  <div class="wrap">
    <div class="section-head section-head--center reveal">
      <p class="eyebrow">Made for everyone</p>
      <h2 class="h2">From your kitchen <em>to your counter.</em></h2>
    </div>
    <div class="split__grid">
      <article class="split__card split__card--b2c reveal">
        <div class="split__art" aria-hidden="true">${pouch(r, products[2], { alt: '' })}${pouch(r, products[0], { alt: '' })}</div>
        <p class="eyebrow">For shake lovers</p>
        <h3>Your favourite shakes, whenever you crave them.</h3>
        <p>Thick, creamy, café-style shakes at home in minutes. No barista needed.</p>
        <a class="btn btn--dark btn--lg" href="${r}products/">Shop now ${icon('arrow')}</a>
      </article>
      <article class="split__card split__card--b2b reveal" style="--i:1">
        <div class="split__art" aria-hidden="true">${pouch(r, products[1], { alt: '' })}${pouch(r, products[3], { alt: '' })}</div>
        <p class="eyebrow eyebrow--light">For business owners</p>
        <h3>Shakes on your menu, without the complicated prep.</h3>
        <p>Give your customers delicious shakes without complicated preparation. Our premixes make it easier to expand your menu and serve consistently delicious drinks.</p>
        <a class="btn btn--caramel btn--lg" href="${r}bulk-orders/">Explore bulk orders ${icon('arrow')}</a>
      </article>
    </div>
  </div>
</section>

<section class="biz" id="start-business">
  <div class="wrap biz__grid">
    <div class="biz__copy reveal">
      <p class="eyebrow eyebrow--light">Start your own shake business</p>
      <h2 class="h2 h2--light">Your shake business <em>could start here.</em></h2>
      <p class="lead lead--light">Dreaming of starting your own food business? Our easy-to-prepare shake premixes help you serve delicious shakes without complicated preparation.</p>
      <ul class="biz__list">
        ${[
          ['whisk', 'Easy preparation', 'Just add milk — train new staff in minutes.'],
          ['heart', 'Multiple flavour options', 'Four flavours, hot and cold, for a fuller menu.'],
          ['bolt', 'Convenient operations', 'Fewer ingredients to manage, consistent taste every cup.'],
          ['store', 'Made for food outlets', 'Suits cafés, juice shops, kiosks and restaurants.'],
          ['box', 'Bulk supply options', 'Order in quantities that fit your business.'],
        ].map(([ic, t, d], i) => `<li class="reveal" style="--i:${i}"><span class="biz__ic">${icon(ic)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
      </ul>
      <div class="biz__ctas">
        <a class="btn btn--caramel btn--lg" href="${r}bulk-orders/?type=Starting%20a%20new%20business#enquiry">Start your business today ${icon('arrow')}</a>
        <button class="btn btn--ghost-light btn--lg" data-open-sample>Try a free sample</button>
      </div>
    </div>
    <div class="biz__fan" data-fan aria-hidden="true">
      ${products.map((p, i) => `<div class="biz__card" style="--i:${i}">${pouch(r, p, { alt: '', sizes: '260px' })}</div>`).join('')}
    </div>
  </div>
</section>

<section class="section stories" id="stories">
  <div class="wrap">
    <div class="section-head stories__head reveal">
      <div>
        <p class="eyebrow">Customer stories</p>
        <h2 class="h2">Real people. <em>Real shakes.</em></h2>
      </div>
      <div class="stories__nav">
        <button class="round-btn round-btn--dark" data-car-prev aria-label="Previous story">${icon('arrow')}</button>
        <button class="round-btn round-btn--dark" data-car-next aria-label="Next story">${icon('arrow')}</button>
      </div>
    </div>
    <div class="stories__track" data-carousel tabindex="0" aria-label="Customer stories">
      ${testimonials.map((t) => {
        const p = products.find((x) => x.slug === t.product) || products[0];
        return `<figure class="story ${t.placeholder ? 'story--placeholder' : ''}" style="--bg:${p.theme.bg};--ink:${p.theme.ink}">
          ${t.placeholder ? '<span class="story__flag">Placeholder — add a real story</span>' : ''}
          <div class="story__media">${t.photo ? `<img src="${t.photo}" alt="${esc(t.business)}" loading="lazy">` : `<div class="story__ph">${icon('store')}<span>Customer / business photo</span></div>`}</div>
          <blockquote>“${esc(t.quote)}”</blockquote>
          <figcaption><strong>${esc(t.name)}</strong><span>${esc(t.business)} · ${esc(t.location)}</span></figcaption>
        </figure>`;
      }).join('')}
    </div>
  </div>
</section>

<section class="partners" aria-labelledby="partners-title">
  <div class="wrap section-head section-head--center reveal">
    <p class="eyebrow">Our brand partners</p>
    <h2 class="h2" id="partners-title">Trusted by businesses. <em>Loved by customers.</em></h2>
  </div>
  <div class="marquee" data-marquee>
    <div class="marquee__track">
      ${[0, 1].map((k) => `<div class="marquee__set" ${k ? 'aria-hidden="true"' : ''}>${partners.map((pt) => `<div class="logo-slot">${pt.logo ? `<img src="${r}${pt.logo}" alt="${esc(pt.name)}" loading="lazy">` : `<span>${esc(pt.name)}<small>logo placeholder</small></span>`}</div>`).join('')}</div>`).join('')}
    </div>
  </div>
</section>

<section class="section bulk" id="enquiry">
  <div class="wrap bulk__grid">
    <div class="bulk__info reveal">
      <p class="eyebrow eyebrow--light">Bulk orders &amp; business enquiries</p>
      <h2 class="h2 h2--light">Looking for bulk supply? <em>Let’s talk business.</em></h2>
      <p class="lead lead--light">Whether you’re running a café, restaurant, juice shop, hotel or distribution business, we can help you find the right premix solutions.</p>
      <ul class="bulk__points">
        <li>${icon('check')} Wholesale shake premix for cafés &amp; restaurants</li>
        <li>${icon('check')} All four flavours available for bulk supply</li>
        <li>${icon('check')} Distributor enquiries welcome</li>
      </ul>
      <a class="btn btn--wa" href="#" data-wa-link data-wa-text="Hi AE Foods, I'd like to discuss a bulk order.">${icon('wa')} Chat on WhatsApp</a>
    </div>
    <div class="bulk__card reveal" style="--i:1">${bulkForm(r)}</div>
  </div>
</section>

<section class="section faq" id="faq">
  <div class="wrap faq__grid">
    <div class="section-head reveal">
      <p class="eyebrow">FAQ</p>
      <h2 class="h2">Questions? <em>We’ve got answers.</em></h2>
      <p class="lead">Can’t find what you need? <a href="#" data-wa-link class="link">Message us on WhatsApp</a>.</p>
    </div>
    <div class="faq__list">
      ${faqs.map((f, i) => `<details class="faq__item reveal" style="--i:${i}" ${i === 0 ? 'open' : ''}><summary><span>${esc(f.q)}</span><span class="faq__plus" aria-hidden="true">${icon('plus')}</span></summary><div class="faq__a"><p>${esc(f.a).replace(/\[(.+?)\]/g, '<span class="tbc">$1</span>')}</p></div></details>`).join('')}
    </div>
  </div>
</section>

<section class="final" aria-labelledby="final-title">
  <div class="final__pouches" aria-hidden="true">${products.map((p, i) => `<div class="final__p" style="--i:${i}">${pouch(r, p, { alt: '', sizes: '240px' })}</div>`).join('')}</div>
  <div class="wrap final__copy reveal">
    <h2 class="final__title" id="final-title">A little mix.<br><em>A lot of happiness.</em></h2>
    <p class="lead lead--light">Discover your favourite flavours or take the first step towards your next business opportunity.</p>
    <div class="hero__ctas hero__ctas--center">
      <a class="btn btn--caramel btn--lg" href="${r}products/">Shop products ${icon('arrow')}</a>
      <a class="btn btn--ghost-light btn--lg" href="${r}bulk-orders/">Bulk enquiry</a>
    </div>
  </div>
</section>`;
}

const faqLd = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.filter((f) => !/\[/.test(f.a)).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

// ---------- Product page ----------
function productPage(p) {
  const others = products.filter((x) => x.slug !== p.slug);
  return (r) => `
<section class="pdp" style="--bg:${p.theme.bg};--ink:${p.theme.ink};--accent:${p.theme.accent};--glow:${p.theme.glow}">
  <div class="pdp__word" aria-hidden="true">${esc(p.word)}</div>
  <div class="wrap pdp__grid">
    <div class="pdp__media">
      <div class="chapter__disc" aria-hidden="true"></div>
      <div class="pdp__pouch" data-tilt>${pouch(r, p, { eager: true, sizes: '(max-width: 800px) 80vw, 520px' })}</div>
    </div>
    <div class="pdp__info">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${r}">Home</a> / <a href="${r}products/">Products</a> / <span aria-current="page">${p.short}</span></nav>
      <p class="eyebrow">${p.kicker} · ${p.flavour} · ${p.serve}</p>
      <h1 class="pdp__title">${p.name}</h1>
      <p class="pdp__tag">${esc(p.tagline)}</p>
      <p>${esc(p.description)}</p>
      <form class="buy" data-buy="${p.slug}">
        <fieldset class="field"><legend>Pack size</legend>
          <div class="chips">${p.packSizes.length ? p.packSizes.map((s, i) => `<label class="chip"><input type="radio" name="size" value="${esc(s)}" ${i ? '' : 'checked'}><span>${esc(s)}</span></label>`).join('') : `<label class="chip"><input type="radio" name="size" value="Standard pack" checked><span>Standard pack</span></label><span class="tbc">Pack size to be confirmed</span>`}</div>
        </fieldset>
        <div class="buy__row">
          <div class="stepper" data-stepper><button type="button" data-step="-1" aria-label="Decrease quantity">${icon('minus')}</button><input name="qty" type="number" min="1" max="999" value="1" aria-label="Quantity" inputmode="numeric"><button type="button" data-step="1" aria-label="Increase quantity">${icon('plus')}</button></div>
          <p class="buy__price" data-price="${p.slug}">Price on request</p>
        </div>
        <div class="buy__ctas">
          <button class="btn btn--dark btn--lg" type="submit">${icon('cart')} Add to cart</button>
          <button class="btn btn--line btn--lg" type="button" data-open-sample data-sample-flavour="${p.short}">${icon('gift')} Free sample</button>
        </div>
        <a class="link buy__bulk" href="${r}bulk-orders/?product=${encodeURIComponent(p.short)}#enquiry">Need it in bulk for your business? Send a bulk enquiry →</a>
      </form>
      <ul class="claims claims--row">${p.packClaims.map((c) => `<li>${icon('check')}${esc(c)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section pdp-details">
  <div class="wrap pdp-details__grid">
    <article class="pd-card reveal">
      <h2>Flavour</h2>
      <p>${esc(p.tagline)} ${esc(p.benefit)}</p>
    </article>
    <article class="pd-card reveal" style="--i:1">
      <h2>How to prepare</h2>
      ${p.prep ? `<ol class="prep">${p.prep.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><p class="tbc">Exact quantities as printed on the pack (ratio to be confirmed for the website).</p>` : `<p class="tbc">Preparation instructions to be confirmed.</p>`}
    </article>
    <article class="pd-card pd-card--wide reveal" style="--i:2">
      <h2>Specifications</h2>
      <table class="spec">
        <tr><th>Product</th><td>${p.name}</td></tr>
        <tr><th>Type</th><td>${p.kicker} premix</td></tr>
        <tr><th>Serve</th><td>${p.serve}</td></tr>
        <tr><th>Pack sizes</th><td>${packLine(p)}</td></tr>
        <tr><th>Ingredients</th><td><span class="tbc">To be confirmed</span></td></tr>
        <tr><th>Nutrition</th><td><span class="tbc">To be confirmed</span></td></tr>
        <tr><th>Shelf life &amp; storage</th><td><span class="tbc">To be confirmed</span></td></tr>
        <tr><th>Bulk packaging</th><td><span class="tbc">To be confirmed</span></td></tr>
      </table>
    </article>
    <article class="pd-card pd-card--dark reveal" style="--i:3">
      <h2>For your business</h2>
      <p>${esc(p.benefit)} Ask us about bulk supply for your café, restaurant or outlet.</p>
      <a class="btn btn--caramel" href="${r}bulk-orders/?product=${encodeURIComponent(p.short)}#enquiry">Bulk enquiry ${icon('arrow')}</a>
    </article>
  </div>
</section>

<section class="section more">
  <div class="wrap">
    <h2 class="h2 reveal">More <em>flavours</em></h2>
    <div class="cards">${others.map((o, i) => card(o, r, i)).join('')}</div>
  </div>
</section>`;
}

const card = (p, r, i = 0) => `
<article class="pcard reveal" style="--bg:${p.theme.bg};--ink:${p.theme.ink};--accent:${p.theme.accent};--i:${i}">
  <a class="pcard__media" href="${r}products/${p.slug}/" data-tilt aria-label="${esc(p.name)}">${pouch(r, p, { sizes: '(max-width: 700px) 70vw, 300px' })}</a>
  <div class="pcard__body">
    <p class="eyebrow">${p.serve}</p>
    <h3><a href="${r}products/${p.slug}/">${p.name}</a></h3>
    <p>${esc(p.tagline)}</p>
    <p class="pcard__meta">${packLine(p)} · <span data-price="${p.slug}">Price on request</span></p>
    ${productCtas(p, r)}
  </div>
</article>`;

// ---------- Other pages ----------
const simple = (title, inner) => (r) => `
<section class="page-hero"><div class="wrap"><h1 class="h1">${title}</h1></div></section>
<section class="section"><div class="wrap prose">${typeof inner === 'function' ? inner(r) : inner}</div></section>`;

const listing = (r) => `
<section class="page-hero"><div class="wrap">
  <p class="eyebrow eyebrow--light">Shop</p>
  <h1 class="h1">Instant shake premixes</h1>
  <p class="lead lead--light">Four flavours, made for home cravings and busy counters. Order online, try a free sample, or send a bulk enquiry.</p>
</div></section>
<section class="section"><div class="wrap"><div class="cards cards--4">${products.map((p, i) => card(p, r, i)).join('')}</div></div></section>
<section class="section split"><div class="wrap"><article class="split__card split__card--b2b reveal">
  <p class="eyebrow eyebrow--light">Buying for a business?</p>
  <h3>Bulk shake premix supply for cafés, restaurants and distributors.</h3>
  <a class="btn btn--caramel btn--lg" href="${r}bulk-orders/">Explore bulk orders ${icon('arrow')}</a>
</article></div></section>`;

const checkout = (r) => `
<section class="page-hero page-hero--sm"><div class="wrap"><h1 class="h1">Checkout</h1></div></section>
<section class="section"><div class="wrap checkout" data-checkout>
  <form class="checkout__form" data-checkout-form novalidate>
    <h2>Delivery details</h2>
    <div class="grid-2">
      <div class="field"><label for="c-name">Full name *</label><input id="c-name" name="name" autocomplete="name" required minlength="2"><p class="field__err"></p></div>
      <div class="field"><label for="c-phone">Phone *</label><input id="c-phone" name="phone" type="tel" autocomplete="tel" required pattern="^(\\+?91[\\s-]?)?[6-9]\\d{4}[\\s-]?\\d{5}$"><p class="field__err"></p></div>
      <div class="field"><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email"><p class="field__err"></p></div>
      <div class="field"><label for="c-pin">PIN code *</label><input id="c-pin" name="pincode" inputmode="numeric" autocomplete="postal-code" required pattern="^\\d{6}$"><p class="field__err"></p></div>
    </div>
    <div class="field"><label for="c-addr">Address *</label><textarea id="c-addr" name="address" rows="3" autocomplete="street-address" required minlength="10"></textarea><p class="field__err"></p></div>
    <div class="grid-2">
      <div class="field"><label for="c-city">City *</label><input id="c-city" name="city" autocomplete="address-level2" required><p class="field__err"></p></div>
      <div class="field"><label for="c-state">State *</label><input id="c-state" name="state" autocomplete="address-level1" required><p class="field__err"></p></div>
    </div>
    <div class="field"><label for="c-notes">Order notes</label><textarea id="c-notes" name="notes" rows="2"></textarea></div>
    <div class="checkout__pay">
      <h2>Place your order</h2>
      <p class="muted" data-pay-note>Your order is sent to our team on WhatsApp. We confirm the total, delivery charges and payment details with you there.</p>
      <button class="btn btn--wa btn--lg btn--block" type="submit">${icon('wa')} Place order via WhatsApp</button>
      <a class="btn btn--dark btn--lg btn--block" data-pay-online hidden target="_blank" rel="noopener">Pay online</a>
    </div>
  </form>
  <aside class="checkout__summary">
    <h2>Order summary</h2>
    <div data-summary-items></div>
    <div class="drawer__total"><span>Subtotal</span><strong data-summary-total>—</strong></div>
    <p class="tiny muted">Delivery charges confirmed with your order.</p>
  </aside>
  <div class="checkout__empty" data-checkout-empty hidden>
    <p>Your cart is empty.</p><a class="btn btn--dark" href="${r}products/">Browse products</a>
  </div>
</div></section>`;

const confirmed = (r) => `
<section class="section confirm"><div class="wrap confirm__card">
  <div class="done-badge">${icon('check')}</div>
  <p class="eyebrow">Order <span data-order-id>—</span></p>
  <h1 class="h2">Thank you! Your order is on its way to us.</h1>
  <p class="lead">WhatsApp has opened with your order details. Tap <strong>Send</strong> so our team can confirm availability, total and delivery.</p>
  <div data-order-items class="confirm__items"></div>
  <div class="hero__ctas hero__ctas--center">
    <a class="btn btn--wa" href="#" data-order-resend>${icon('wa')} Open WhatsApp again</a>
    <a class="btn btn--line" href="${r}">Back to home</a>
  </div>
</div></section>`;

const bulkPage = (r) => `
<section class="page-hero"><div class="wrap">
  <p class="eyebrow eyebrow--light">Wholesale shake premix</p>
  <h1 class="h1">Bulk orders &amp; distribution</h1>
  <p class="lead lead--light">Bulk shake premix supply for cafés, restaurants, juice shops, hotels and distributors. Tell us what you need and we’ll get back to you.</p>
</div></section>
<section class="section usp"><div class="wrap"><div class="usp__grid usp__grid--3">
  ${[['store', 'For cafés & restaurants', 'Add thick, café-style shakes to your menu without complicated prep.'], ['box', 'Bulk supply', 'All four flavours available for bulk orders.'], ['party', 'Distributors', 'Want to stock AE Foods in your area? Choose “Distributor” below.']].map(([ic, t, d], i) => `<article class="usp__card reveal" style="--i:${i}"><div class="usp__icon">${icon(ic)}</div><h3>${t}</h3><p>${d}</p></article>`).join('')}
</div></div></section>
<section class="section bulk" id="enquiry"><div class="wrap bulk__grid">
  <div class="bulk__info">
    <h2 class="h2 h2--light">Let’s talk <em>business.</em></h2>
    <p class="lead lead--light">Share a few details. Prefer to chat? Message us directly on WhatsApp.</p>
    <a class="btn btn--wa" href="#" data-wa-link data-wa-text="Hi AE Foods, I'd like to discuss a bulk order.">${icon('wa')} Chat on WhatsApp</a>
  </div>
  <div class="bulk__card">${bulkForm(r)}</div>
</div></section>`;

// ---------- Write ----------
function out(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const pages = [];
const add = (path, opts) => { pages.push(path); out(path ? `${path}index.html` : 'index.html', page({ path, depth: path.split('/').filter(Boolean).length, ...opts })); };

add('', {
  isHome: true, bodyClass: 'home',
  title: 'AE Foods — Instant Shake Premixes | Cold Coco, Frappe & Hot Chocolate',
  description: 'Instant milkshake premixes by AE Foods: Cold Coco, Coffee Frappe, Vanilla Frappe and Hot Chocolate. Ready in minutes at home — and bulk shake premix supply for cafés, restaurants and distributors.',
  body: home, jsonld: [faqLd],
});
add('products/', {
  title: 'Shop Instant Shake Premixes | AE Foods',
  description: 'Shop AE Foods instant shake premixes — Cold Coco, Coffee Frappe, Vanilla Frappe and Hot Chocolate. Ready-to-make shakes for home and business.',
  body: listing,
});
for (const p of products) {
  add(`products/${p.slug}/`, {
    title: `${p.name} — Instant ${p.short} Mix | AE Foods`,
    description: `${p.description} ${p.packSizes.length ? `Available in ${p.packSizes.join(', ')}.` : ''} Order online or enquire for bulk supply.`.trim(),
    ogImage: `assets/img/products/${p.slug}-og.jpg`,
    body: productPage(p),
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'Product', name: `AE Foods ${p.name}`, brand: { '@type': 'Brand', name: brand.name }, description: p.description, image: SITE_URL + `assets/img/products/${p.slug}-900.webp`, category: 'Shake premix' },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Products', item: SITE_URL + 'products/' },
        { '@type': 'ListItem', position: 3, name: p.name, item: SITE_URL + `products/${p.slug}/` },
      ] },
    ],
  });
}
add('bulk-orders/', {
  title: 'Bulk Shake Premix Supplier for Cafés & Restaurants | AE Foods',
  description: 'Wholesale shake premix from AE Foods. Bulk supply of Cold Coco, Coffee Frappe, Vanilla Frappe and Hot Chocolate premix for cafés, restaurants, hotels and distributors.',
  body: bulkPage,
});
add('checkout/', { title: 'Checkout | AE Foods', description: 'Complete your AE Foods order.', body: checkout, noindex: true, bodyClass: 'no-sticky' });
add('order-confirmed/', { title: 'Order received | AE Foods', description: 'Thank you for your order.', body: confirmed, noindex: true });
add('about/', {
  title: 'About AE Foods | Ashapura Enterprise',
  description: 'AE Foods by Ashapura Enterprise makes instant shake premixes for home and business.',
  body: simple('About AE Foods', `<p>${esc(brand.description)}</p><p>Our mission is simple: <strong>delicious shakes, ready in minutes, with business opportunities in every pack.</strong></p><p class="tbc">Brand story, founding year, team and facility details to be added by AE Foods.</p>`),
});
add('contact/', {
  title: 'Contact AE Foods',
  description: 'Get in touch with AE Foods for orders, samples, bulk supply and distribution.',
  body: simple('Contact us', (r) => `<p>We’d love to hear from you — for orders, free samples, bulk supply or distribution.</p>
  <ul class="contact-list"><li><a class="btn btn--wa" href="#" data-wa-link>${icon('wa')} WhatsApp us</a></li><li>Email: <a href="mailto:${brand.email}">${esc(brand.email)}</a> <span class="tbc">to be confirmed</span></li><li>Phone: ${esc(brand.phoneDisplay)} <span class="tbc">to be confirmed</span></li><li>Address: <span class="tbc">${esc(brand.address)}</span></li></ul>
  <p>For business enquiries, use our <a class="link" href="${r}bulk-orders/#enquiry">bulk enquiry form</a>.</p>`),
});
add('privacy/', {
  title: 'Privacy Policy | AE Foods', description: 'AE Foods privacy policy.',
  body: simple('Privacy policy', `<p class="tbc">Placeholder — AE Foods to supply its approved privacy policy.</p><p>Information you enter in our sample, order and enquiry forms (name, phone, address, email and business details) is used only to respond to your request. Forms open WhatsApp with your message ready to send; nothing is sent until you press Send in WhatsApp.</p>`),
});
add('terms/', {
  title: 'Terms & Conditions | AE Foods', description: 'AE Foods terms and conditions.',
  body: simple('Terms &amp; conditions', `<p class="tbc">Placeholder — AE Foods to supply its approved terms and conditions, including pricing, delivery, returns and refund policies.</p>`),
});

out('404.html', page({ path: '404.html', depth: 0, title: 'Page not found | AE Foods', description: 'Page not found.', noindex: true, body: (r) => `<section class="section confirm"><div class="wrap confirm__card"><h1 class="h2">This shake got spilled.</h1><p class="lead">We couldn’t find that page.</p><a class="btn btn--dark" href="${SITE_URL}">Back to home</a></div></section>` }).replace(/(href|src|srcset)="\.\/(?!\/)/g, `$1="${SITE_URL}`).replace(/data-root="\.\/"/, `data-root="${SITE_URL}"`));

out('assets/js/products.js', `/* generated by scripts/build.mjs — edit src/site-data.mjs */\nwindow.AE_PRODUCTS = ${JSON.stringify(products.map(({ slug, name, short, packSizes, theme }) => ({ slug, name, short, packSizes, theme })), null, 1)};\n`);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !/checkout|order-confirmed/.test(p)).map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nDisallow: /checkout/\nDisallow: /order-confirmed/\nSitemap: ${SITE_URL}sitemap.xml\n`);
out('.nojekyll', '');
console.log(`Built ${pages.length + 1} pages into docs/`);
