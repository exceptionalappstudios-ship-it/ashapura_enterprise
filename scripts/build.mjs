// Generates the static site into /docs (served by GitHub Pages).
// Usage: node scripts/build.mjs
import { writeFileSync, mkdirSync, existsSync, readdirSync, readFileSync, cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brand, products, faqs, testimonials, partners } from '../src/site-data.mjs';
import { posts } from '../src/blog-data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const SITE_URL = (process.env.SITE_URL || 'https://exceptionalappstudios-ship-it.github.io/ashapura_enterprise/').replace(/\/?$/, '/');
const VERSION = Date.now().toString(36);
// Inline minified CSS so the first paint needs no extra round trips
const minCss = (f) => readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'assets', 'css', f), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const CSS_MAIN = minCss('styles.css');
const CSS_BLOG = minCss('blog.css');

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = (r, slug, w = 900) => `${r}assets/img/products/${slug}-${w}.webp`;
const srcset = (r, slug) => `${existsSync(join(ROOT, "assets", "img", "products", `${slug}-360.webp`)) ? `${img(r, slug, 360)} 360w, ` : ""}${img(r, slug, 480)} 480w, ${existsSync(join(ROOT, "assets", "img", "products", `${slug}-640.webp`)) ? `${img(r, slug, 640)} 640w, ` : ""}${img(r, slug, 900)} 900w`;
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
  ['Flavours', '#flavours'],
  ['How it works', '#how-it-works'],
  ['For business', '#business'],
  ['Bulk orders', 'bulk-orders/'],
  ['Distributor', 'distributor/'],
  ['FAQ', '#faq'],
  ['Blog', 'blog/'],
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
      <button class="btn btn--caramel btn--sm nav__sample" data-open-sample><span>Trial pack ₹69</span></button>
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
    <button class="btn btn--caramel btn--lg" data-open-sample>Order trial pack at just ₹69</button>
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
        <li><a href="${r}distributor/">Become a distributor</a></li>
        <li><a href="${r}blog/">Blog</a></li>
        <li><a href="${r}#faq">FAQ</a></li>
      </ul>
    </div>
    <div>
      <h3>Get in touch</h3>
      <ul class="footer__contact">
        <li><a href="#" data-wa-link>${icon('wa')} WhatsApp us</a></li>
        <li><a href="mailto:${brand.email}">${esc(brand.email)}</a></li>
        <li><a href="tel:+919898020939">${esc(brand.phoneDisplay)}</a></li>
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




<aside class="drawer" data-cart-drawer aria-label="Shopping cart" hidden>
  <div class="drawer__scrim" data-close-cart></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabindex="-1">
    <div class="drawer__head">
      <h2 id="cart-title">Your cart</h2>
      <button class="icon-btn" data-close-cart aria-label="Close cart">${icon('close')}</button>
    </div>
    <div class="drawer__items" data-cart-items></div>
    <div class="drawer__foot">
      <div class="drawer__total"><span>Subtotal</span><strong data-cart-subtotal>0</strong></div>
      <p class="tiny muted" data-cart-note></p>
      <a class="btn btn--caramel btn--lg btn--block" href="${r}checkout/" data-checkout-btn>Checkout ${icon('arrow')}</a>
    </div>
  </div>
</aside>
<div class="toast" data-toast role="status" aria-live="polite"></div>`;
}

function page({ path = '', depth = 0, title, description, body, ogImage = 'assets/img/og-image.jpg', jsonld = [], bodyClass = '', isHome = false, noindex = false, extraHead = '' }) {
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
<link rel="preload" href="${r}assets/fonts/anton-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>@font-face{font-family: 'Anton'; font-style: normal; font-weight: 400; font-display: swap; src: url(${r}assets/fonts/anton-latin-ext.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;}@font-face{font-family: 'Anton'; font-style: normal; font-weight: 400; font-display: swap; src: url(${r}assets/fonts/anton-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;}@font-face{font-family: 'Plus Jakarta Sans'; font-style: normal; font-weight: 400 800; font-display: swap; src: url(${r}assets/fonts/plus-jakarta-sans-latin-ext.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;}@font-face{font-family: 'Plus Jakarta Sans'; font-style: normal; font-weight: 400 800; font-display: swap; src: url(${r}assets/fonts/plus-jakarta-sans-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;}@font-face{font-family: 'Shrikhand'; font-style: normal; font-weight: 400; font-display: swap; src: url(${r}assets/fonts/shrikhand-latin-ext.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;}@font-face{font-family: 'Shrikhand'; font-style: normal; font-weight: 400; font-display: swap; src: url(${r}assets/fonts/shrikhand-latin.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;}${CSS_MAIN}</style>
${typeof extraHead === 'function' ? extraHead(r) : extraHead}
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
<script src="${r}assets/js/config.js?v=${VERSION}" defer></script>
<script src="${r}assets/js/products.js?v=${VERSION}" defer></script>
<script src="${r}assets/js/main.js?v=${VERSION}" defer></script>
</body>
</html>`;
}

// ---------- Shared blocks ----------
const productCtas = (p, r) => `
  <div class="pcta">
    <button class="btn btn--ink" data-add-to-cart="${p.slug}" ${p.packSizes[0] ? `data-size="${esc(p.packSizes[0])}"` : ''}>${icon('cart')} Add to cart</button>
    <a class="btn btn--text" href="${r}products/${p.slug}/">Details ${icon('arrow')}</a>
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
// ---------- Generated imagery (dropped into docs/assets/img/scenes/) ----------
const SCENES = join(ROOT, 'assets', 'img', 'scenes');
const has = (n) => existsSync(join(SCENES, n));
const sc = (r, n) => `${r}assets/img/scenes/${n}`;
const COCO_DIR = join(ROOT, 'assets', 'img', 'coco');
const HERO_DIR = join(ROOT, 'assets', 'img', 'hero');
const BURST = existsSync(join(HERO_DIR, 'burst.mp4'));
const HERO_FRAMES = existsSync(join(HERO_DIR, 'd')) ? readdirSync(join(HERO_DIR, 'd')).filter((f) => f.endsWith('.webp')).length : 0;
const COCO_FRAMES = existsSync(join(COCO_DIR, 'd')) ? readdirSync(join(COCO_DIR, 'd')).filter((f) => f.endsWith('.webp')).length : 0;
const glass = (r, p, { cls = '', sizes = '(max-width: 700px) 50vw, 360px', eager = false } = {}) =>
  has(`glass-${p.slug}-900.webp`)
    ? `<img class="${cls}" src="${sc(r, `glass-${p.slug}-900.webp`)}" srcset="${sc(r, `glass-${p.slug}-480.webp`)} 480w, ${has(`glass-${p.slug}-640.webp`) ? `${sc(r, `glass-${p.slug}-640.webp`)} 640w, ` : ''}${sc(r, `glass-${p.slug}-900.webp`)} 900w" sizes="${sizes}" width="900" height="1355" alt="${esc(p.short)} made with AE Foods premix" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
    : '';
const duo = (r, p, opts = {}) => {
  // the glass fills 66% and the pouch 56% of the duo's width, so each gets its own sizes hint
  const g = glass(r, p, { cls: 'duo__glass', ...opts, sizes: opts.glassSizes || opts.sizes });
  return `<div class="duo ${g ? '' : 'duo--solo'}">${pouch(r, p, { cls: 'duo__pouch', eager: opts.eager, sizes: opts.pouchSizes || opts.sizes, alt: `AE Foods ${p.name} pouch` })}${g}</div>`;
};
const photo = (r, n, alt, cls = '', sizes = '100vw') =>
  has(`${n}-1600.webp`)
    ? `<img class="${cls}" src="${sc(r, `${n}-1600.webp`)}" srcset="${sc(r, `${n}-800.webp`)} 800w, ${sc(r, `${n}-1600.webp`)} 1600w" sizes="${sizes}" alt="${esc(alt)}" loading="lazy" decoding="async">`
    : '';

const STRETCH = [
  ['Ta', 'a', 'sty', 'Big flavour in every sip.'],
  ['Thi', 'i', 'ck', 'Thick like the café makes it. Never watery.'],
  ['Cre', 'e', 'amy', 'So smooth it coats the spoon.'],
  ['Qui', 'i', 'ck', 'Just add milk. Ready in minutes.'],
];

const HERO_WORD = { 'cold-coco': 'Coco', 'coffee-frappe': 'Coffee', 'vanilla-frappe': 'Vanilla', 'hot-chocolate': 'Choco', 'choco-frappe': 'Frappe', 'mocha-coffee': 'Mocha' };
function home(r) {
  const p0 = products[0];
  return `
${BURST ? `<section class="hb" data-hb aria-label="AE Foods Cold Coco">
  <div class="hb__glow" aria-hidden="true"></div>
  <div class="wrap hb__in">
    <div class="hb__stage">
      <video class="hb__burst" muted playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="none" aria-hidden="true" tabindex="-1" poster="${r}assets/img/hero/powder-poster.webp" data-src="${r}assets/img/hero/powder.mp4"></video>
      <div class="hb__row">${['coffee-frappe', 'cold-coco', 'vanilla-frappe', 'hot-chocolate', 'mocha-coffee', 'choco-frappe'].map((slug, i) => { const p = products.find((x) => x.slug === slug); const alt = `AE Foods Instant ${esc(p.name)} premix pouch`; const im = slug === 'cold-coco' ? pouch(r, p, { eager: true, sizes: '(max-width: 900px) 120px, 210px', alt }) : `<img data-src="${img(r, p.slug, 480)}" data-srcset="${srcset(r, p.slug)}" sizes="(max-width: 900px) 120px, 210px" width="900" height="${Math.round(900 * 1511 / 990)}" alt="${alt}" decoding="async">`; return `<a class="hb__p hb__p--${i}" href="${r}products/${slug}/">${im}</a>`; }).join('')}</div>
    </div>
    <div class="hb__copy">
      <p class="kicker kicker--light">AE Foods · Instant shake premix</p>
      <h1 class="hero__title">Café-style shakes,<br><em>ready in minutes.</em></h1>
      <p class="hero__sub">Add milk, mix and pour. Thick, creamy shakes at home in a few minutes, and an easy shake menu for your café.</p>
      <div class="hero__ctas">
        <button class="btn btn--pop btn--lg" data-open-sample><span>Order trial pack at just ₹69</span>${icon('arrow')}</button>
        <a class="btn btn--ghost-light btn--lg" href="#flavours">Explore flavours</a>
      </div>
    </div>
  </div>
</section>
` : `<section class="hero" data-hero style="--fbg:${p0.theme.bg};--fglow:${p0.theme.glow}">
  <div class="hero__inner wrap">
    <div class="hero__copy">
      <p class="kicker kicker--light">AE Foods · Instant shake premix</p>
      <h1 class="hero__title">Café-style shakes,<br><em>ready in minutes.</em></h1>
      <p class="hero__sub">Add milk, mix and pour. Thick, creamy shakes at home in a few minutes, and an easy shake menu for your café.</p>
      <div class="hero__ctas">
        <button class="btn btn--caramel btn--lg" data-open-sample>Order trial pack at just ₹69</button>
        <a class="btn btn--ghost-light btn--lg" href="#flavours">Explore flavours</a>
      </div>
      <ul class="hero__proof">
        <li>${icon('check')} 6 flavours</li><li>${icon('check')} Just add milk</li><li>${icon('check')} For home &amp; business</li>
      </ul>
    </div>
    <div class="hero__stage">
      <div class="hero__halo" aria-hidden="true"></div>
      <div class="hero__word" aria-hidden="true">${products.map((p, i) => `<span class="${i === 0 ? 'is-active' : ''}" data-hero-word style="--c:${p.theme.bg}">${HERO_WORD[p.slug].split('').map((c, j) => `<i style="--j:${j}">${c}</i>`).join('')}</span>`).join('')}</div>
      ${products.map((p, i) => `<div class="hero__slide ${i === 0 ? 'is-active' : ''}" data-hero-slide aria-hidden="${i !== 0}">${duo(r, p, { eager: i === 0, sizes: '(max-width: 900px) 46vw, 300px' })}</div>`).join('')}
      <div class="hero__tabs" role="tablist" aria-label="Choose a flavour">
        ${products.map((p, i) => `<button role="tab" aria-selected="${i === 0}" data-hero-tab="${i}" style="--c:${p.theme.bg}"><span class="dot"></span>${p.short}</button>`).join('')}
      </div>
    </div>
  </div>
  <script type="application/json" data-hero-data>${JSON.stringify(products.map((p) => ({ slug: p.slug, bg: p.theme.bg, glow: p.theme.glow })))}</script>
</section>

`}
<section class="ribbon-wrap" aria-label="Highlights">
  <svg class="ribbon" viewBox="0 0 1600 220" preserveAspectRatio="none" aria-hidden="true">
    <path id="ribbon-path" d="M-200 150 C 100 40, 350 40, 600 120 S 1100 210, 1300 100 S 1650 40, 1900 110" fill="none"/>
    <use href="#ribbon-path" class="ribbon__band" />
    <text class="ribbon__text"><textPath href="#ribbon-path" startOffset="0" data-ribbon>Taaasty ✦ Thiiick ✦ Creeeamy ✦ Ready in minutes ✦ Just add milk ✦ Taaasty ✦ Thiiick ✦ Creeeamy ✦ Ready in minutes ✦ Just add milk ✦ Taaasty ✦ Thiiick ✦ Creeeamy ✦ Ready in minutes ✦ Just add milk ✦ Taaasty ✦ Thiiick ✦ Creeeamy ✦ Ready in minutes ✦ Just add milk ✦</textPath></text>
  </svg>
</section>

<section class="stretch" aria-label="Why people love it">
  ${STRETCH.map(([a, v, b, cap], i) => `
  <div class="stretch__row ${i % 2 ? 'stretch__row--r' : ''}" data-stretch-row>
    <p class="stretch__word" aria-label="${a}${v}${b}"><span aria-hidden="true">${a}<span class="stretch__v" data-stretch-v="${v}">${v.repeat(3)}</span>${b}.</span></p>
    
  </div>`).join('')}
</section>

<section class="fw" id="flavours" data-fw style="--fbg:${products[0].theme.bg};--fink:${products[0].theme.ink};--facc:${products[0].theme.accent}">
  <div class="fw__head wrap reveal">
    <h2 class="h2">Pick your favourite.</h2>
    <p class="lead">Six instant premixes. One scoop, a glass of milk and you’re done.</p>
  </div>
  <div class="fw__stage">
    <div class="fw__disc" aria-hidden="true">
      <svg viewBox="0 0 600 600"><defs><path id="fw-ring" d="M300,300 m-252,0 a252,252 0 1,1 504,0 a252,252 0 1,1 -504,0"/></defs>
        <text class="fw__ringtext"><textPath href="#fw-ring" data-fw-ring textLength="1570" lengthAdjust="spacing">${(products[0].name + ' ✦ ').repeat(3)}</textPath></text></svg>
    </div>
    <ul class="fw__wheel" aria-live="polite">
      ${products.map((p, i) => `<li class="fw__item${i === 0 ? ' is-active' : ''}" data-fw-item="${i}" style="--d:${i === 0 ? 0 : i <= products.length / 2 ? i : i - products.length}">
        <button type="button" class="fw__pick" data-fw-go="${i}" aria-label="Show ${esc(p.name)}">${duo(r, p, { glassSizes: '(max-width: 700px) 48vw, 260px', pouchSizes: '(max-width: 700px) 42vw, 220px' })}</button>
      </li>`).join('')}
    </ul>
    <button type="button" class="fw__arrow fw__arrow--prev" data-fw-prev aria-label="Previous flavour">${icon('arrow')}</button>
    <button type="button" class="fw__arrow fw__arrow--next" data-fw-next aria-label="Next flavour">${icon('arrow')}</button>
  </div>
  <div class="fw__info wrap">
    ${products.map((p, i) => `<div class="fw__card${i === 0 ? ' is-active' : ''}" data-fw-card="${i}" ${i ? 'aria-hidden="true"' : ''}>
      <p class="fw__serve">${p.serve}</p>
      <h3 class="fw__name"><a href="${r}products/${p.slug}/">${p.name}</a></h3>
      <p class="fw__tag">${esc(p.tagline)}</p>
      <p class="fw__meta">${packLine(p)} · <span data-price="${p.slug}">Price on request</span> · Trial pack 100 gm, ₹69</p>
      <div class="fw__ctas">
        <button class="btn btn--ink btn--lg" type="button" data-order-wa="${esc(p.name)}" ${p.packSizes[0] ? `data-size="${esc(p.packSizes[0])}"` : ''}>Order now</button>
        <button class="btn btn--line btn--lg" type="button" data-open-sample data-sample-flavour="${p.short}">Order trial pack at just ₹69</button>
      </div>
    </div>`).join('')}
    <div class="fw__dots" role="tablist" aria-label="Flavours">${products.map((p, i) => `<button type="button" role="tab" aria-selected="${i === 0}" aria-label="${esc(p.short)}" data-fw-go="${i}" style="--c:${p.theme.bg}"></button>`).join('')}</div>
  </div>
  <script type="application/json" data-fw-data>${JSON.stringify(products.map((p) => ({ name: p.name, bg: p.theme.bg, ink: p.theme.ink, acc: p.theme.accent })))}</script>
</section>

<section class="how" id="how-it-works" data-how>
  <div class="how__sticky">
    <div class="how__spot" aria-hidden="true"></div>
    <div class="how__dust" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<span style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 100}%;--t:${6 + (i % 5) * 2}s;--dl:${-(i % 7)}s;--sz:${2 + (i % 4)}px"></span>`).join('')}</div>
    <div class="wrap how__grid">
      <div class="how__copy">
        <p class="kicker kicker--light">How it works</p>
        <h2 class="h2 h2--light">Three steps.<br><em>Zero fuss.</em></h2>
        <ol class="how__steps">
          ${[
            ['Ice &amp; chilled milk', 'Drop a few ice cubes into a tall glass and pour in cold milk.'],
            ['Add the premix', 'Add AE Foods Coffee Frappe premix straight on top.'],
            ['Blend &amp; enjoy', 'Blend till it’s thick and frothy. Your cold coffee is ready.'],
          ].map(([t, d], i) => `<li class="how__step ${i === 0 ? 'is-active' : ''}" data-how-step="${i}"><span class="how__n">0${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
        </ol>
        <div class="how__bar" aria-hidden="true"><span data-how-bar></span></div>
      </div>
      <div class="how__stage" aria-hidden="true">
        ${COCO_FRAMES ? `<div class="how__film" data-coco-film data-frames="${COCO_FRAMES}" data-base="${r}assets/img/coco/">
          <img class="how__poster" src="${r}assets/img/coco/poster.webp" alt="" width="720" height="960" loading="lazy" decoding="async">
          <canvas class="how__canvas" data-coco-canvas></canvas>
        </div>
        <div class="how__packwrap" data-coco-pack>${pouch(r, products.find((p) => p.slug === 'coffee-frappe') || products[0], { cls: 'how__pack', sizes: '160px', alt: '' })}</div>` : `<div class="how__pedestal"></div>
        <div class="how__pouchwrap" data-how-pouch>${products.map((p, i) => pouch(r, p, { cls: `how__pouch ${i === 0 ? 'is-active' : ''}`, alt: '' })).join('')}</div>`}
        <div class="how__labels">
          ${['Add ice', 'Pour milk', 'Add Coffee Frappe premix', 'Blend'].map((t, i) => `<span class="how__label" data-how-label="${i}">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="taste" aria-label="Taste">
  <div class="taste__media" aria-hidden="true">
    ${has('hero-loop.mp4') ? `${photo(r, 'hero-splash', '', 'taste__still')}<video class="taste__video" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="none" aria-hidden="true" tabindex="-1" data-src="${sc(r, 'hero-loop.mp4')}"></video>` : photo(r, 'hero-splash', '', 'taste__img') || photo(r, 'macro', '', 'taste__img')}
  </div>
  <div class="wrap taste__copy reveal">
    <h2 class="taste__title">Thick. Creamy.<br><em>Seriously good.</em></h2>
    <p>The shake you’d order at a café, made at home or at your counter in a few minutes.</p>
    <a class="btn btn--caramel btn--lg" href="#" data-wa-link data-wa-text="Hi AE Foods, I'd like to place an order." target="_blank" rel="noopener">${icon('wa')} Order now</a>
  </div>
</section>

<section class="section aud2" id="business">
  <div class="wrap aud2__grid">
    <article class="aud2__panel aud2__panel--home reveal">
      <p class="kicker">For shake lovers</p>
      <h3>Your favourite shakes, whenever you crave them.</h3>
      <ul class="aud2__list">
        <li>${icon('check')} Just add milk and blend</li>
        <li>${icon('check')} Ready in a few minutes</li>
        <li>${icon('check')} Six flavours, hot and cold</li>
      </ul>
      <div class="aud2__packs" aria-hidden="true">${products.slice(0, 3).map((p, i) => `<div class="aud2__pack" style="--i:${i}">${pouch(r, p, { alt: '', sizes: '200px' })}</div>`).join('')}</div>
    </article>
    <article class="aud2__panel aud2__panel--biz reveal" style="--i:1">
      <p class="kicker kicker--light">For business owners</p>
      <h3>Put shakes on your menu without the complicated prep.</h3>
      <ul class="aud2__list">
        <li>${icon('check')} The same shake every time, whoever makes it</li>
        <li>${icon('check')} New staff learn it in minutes</li>
        <li>${icon('check')} Bulk supply for cafés and distributors</li>
      </ul>
      ${partners.length ? `<div class="aud2__served"><p>Already served at</p><ul>${partners.map((pt) => `<li><span class="aud2__pill">${pt.logo ? `<img src="${r}${pt.logo}-160.webp" width="28" height="28" alt="" loading="lazy" decoding="async">` : ''}${esc(pt.name)}</span></li>`).join('')}</ul></div>` : ''}
    </article>
  </div>
</section>

<section class="biz" id="start-business">
  <div class="biz__bg" aria-hidden="true">${photo(r, 'lineup', '', 'biz__photo')}</div>
  <div class="wrap biz__grid">
    <div class="biz__copy reveal">
      <h2 class="h2 h2--light">Your shake business<br><em>could start here.</em></h2>
      <p class="lead lead--light">Thinking of starting a shake counter or a small café? Our premixes keep the menu simple, so you can focus on your customers.</p>
    </div>
    <ul class="biz__list">
      ${[
        ['Easy preparation', 'Just add milk. New staff learn it in minutes.'],
        ['Six flavours, hot & cold', 'A fuller menu from a single supplier.'],
        ['Consistent every cup', 'Same taste, every order, every outlet.'],
        ['Made for food outlets', 'Cafés, juice shops, kiosks and restaurants.'],
        ['Bulk supply', 'Order in the quantities your business needs.'],
      ].map(([t, d], i) => `<li class="reveal" style="--i:${i}"><span class="biz__n">0${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section fixes vs" id="why-ae-foods">
  <div class="wrap">
    <div class="head head--center reveal">
      <p class="kicker kicker--light">Why cafés switch to AE Foods</p>
      <h2 class="h2 h2--light">4 problems<br><em>we fixed.</em></h2>
      <p class="lead lead--light">On the left, the usual café shake. On the right, the same shake made with AE Foods premix.</p>
    </div>
    ${(() => {
      const F = [
        ['Thin, watery coffee shakes', 'Thick, every time.', 'A proper café style thick shake.'],
        ['Milk, ice and coffee splitting', 'Stays mixed.', 'Smooth from the first sip to the last.'],
        ['An extra scoop of ice cream', 'No ice cream needed.', 'Creamy on its own.'],
        ['Shakes loaded with sugar', 'Sweetened naturally.', 'Jaggery powder or monk fruit instead of sugar.'],
      ];
      const img = (i, eager) => `<img src="${r}assets/img/bulk/vs-${i + 1}-896.webp" srcset="${r}assets/img/bulk/vs-${i + 1}-448.webp 448w, ${r}assets/img/bulk/vs-${i + 1}-896.webp 896w" sizes="(max-width: 768px) 84vw, 520px" width="896" height="1120" alt="${F[i][1].replace('.', '')}: a usual shake next to one made with AE Foods premix"${eager ? '' : ' loading="lazy"'} decoding="async">`;
      const badges = `<span class="vs__b vs__b--x" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></span><span class="vs__b vs__b--ok" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><span class="vs__pill">Usual shake</span><span class="vs__pill vs__pill--ae"><img src="${r}assets/img/logo-160.webp" width="28" height="28" alt="" loading="lazy" decoding="async">Made with AE Foods</span>`;
      const tick = `<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
      return `<div class="vs__desk" data-vs>
      <div class="vs__card">${F.map((_, i) => `<div class="vs__ph${i === 0 ? ' is-on' : ''}"${i ? ' aria-hidden="true"' : ''}>${img(i, i === 0)}</div>`).join('')}<div class="vs__badges is-pop">${badges}</div></div>
      <ol class="vs__list">${F.map(([before, title, line], i) => `<li><button type="button" class="vs__row${i === 0 ? ' is-on' : ''}" aria-pressed="${i === 0}"><span class="vs__n">0${i + 1}</span><span class="vs__t"><span class="vs__before"><s>${before}</s></span><span class="vs__title">${title}</span><span class="vs__line">${line}</span></span><span class="vs__ok">${tick}</span></button></li>`).join('')}</ol>
    </div>
    <div class="vs__phone" data-vs-phone>
      <div class="vs__track">${F.map(([before, title, line], i) => `<article class="vs__slide"><div class="vs__card${i === 0 ? ' is-live' : ''}">${img(i, i === 0)}<div class="vs__badges">${badges}</div></div><p class="vs__before"><span class="vs__sn">0${i + 1}</span><s>${before}</s></p><h3 class="vs__title">${title}</h3><p class="vs__line">${line}</p></article>`).join('')}</div>
      <div class="vs__dots">${F.map(([, title], i) => `<button type="button" class="${i === 0 ? 'is-on' : ''}" aria-label="Show ${title}"></button>`).join('')}</div>
    </div>`;
    })()}
  </div>
</section>

${testimonials.some((t) => !t.placeholder) ? `
<section class="section stories" id="stories">
  <div class="wrap">
    <div class="head stories__head reveal"><h2 class="h2">Loved by customers.</h2>
      <div class="stories__nav"><button class="round-btn" data-car-prev aria-label="Previous story">${icon('arrow')}</button><button class="round-btn" data-car-next aria-label="Next story">${icon('arrow')}</button></div></div>
    <div class="stories__track" data-carousel tabindex="0">
      ${testimonials.filter((t) => !t.placeholder).map((t) => `<figure class="story">${t.photo ? `<img src="${r}${t.photo}" alt="${esc(t.business)}" loading="lazy">` : ''}<blockquote>“${esc(t.quote)}”</blockquote><figcaption><strong>${esc(t.name)}</strong><span>${esc(t.business)} · ${esc(t.location)}</span></figcaption></figure>`).join('')}
    </div>
  </div>
</section>` : ''}



${partners.length ? `
<section class="section partners" id="partners">
  <div class="wrap">
    <div class="head partners__head reveal">
      <p class="kicker">Our partners</p>
      <h2 class="h2">On the menu at.</h2>
      <p class="lead">Cafés and dessert spots already serving shakes made with AE Foods premixes.</p>
    </div>
    <ul class="partners__grid">
      ${partners.map((pt, i) => `<li class="pcafe reveal" style="--i:${i}">
        <div class="pcafe__card">
          <span class="pcafe__mark" aria-hidden="true">${pt.logo ? `<img src="${r}${pt.logo}-160.webp" srcset="${r}${pt.logo}-160.webp 1x, ${r}${pt.logo}-320.webp 2x" width="160" height="160" alt="" loading="lazy" decoding="async">` : esc(pt.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2))}</span>
          <span class="pcafe__name">${esc(pt.name)}</span>
        </div>
      </li>`).join('')}
    </ul>
  </div>
</section>` : ''}

<section class="section hblog" id="blog">
  <div class="wrap">
    <div class="head hblog__head reveal">
      <h2 class="h2">From the <em>blog.</em></h2>
      <a class="link hblog__all" href="${r}blog/">All posts</a>
    </div>
    <div class="btiles">${posts.slice(0, 3).map((p, i) => blogTile(r, p, i)).join('')}</div>
  </div>
</section>

<section class="bulk2" id="enquiry">
  <div class="wrap bulk2__inner reveal">
    <div class="bulk2__packs" aria-hidden="true">${products.map((p, i) => `<div class="bulk2__pack" style="--i:${i}">${pouch(r, p, { alt: '', sizes: '140px' })}</div>`).join('')}</div>
    <h2 class="h2 h2--light">Need it in bulk?<br><em>Let’s talk.</em></h2>
    <a class="btn btn--wa btn--lg" href="#" data-wa-link data-wa-text="Hi AE Foods, I'd like to discuss a bulk order." target="_blank" rel="noopener">${icon('wa')} Chat on WhatsApp</a>
  </div>
</section>

<section class="section faq" id="faq">
  <div class="wrap faq__grid">
    <div class="head reveal">
      <h2 class="h2">Questions,<br>answered.</h2>
      <p class="lead">Still curious? <a href="#" data-wa-link class="link">Message us on WhatsApp</a>.</p>
    </div>
    <div class="faq__list">
      ${faqs.map((f, i) => `<details class="faq__item reveal" style="--i:${i}" ${i === 0 ? 'open' : ''}><summary><span>${esc(f.q)}</span><span class="faq__plus" aria-hidden="true">${icon('plus')}</span></summary><div class="faq__a"><p>${esc(f.a).replace(/\[(.+?)\]/g, '<span class="tbc">$1</span>')}</p></div></details>`).join('')}
    </div>
  </div>
</section>

<section class="final" aria-labelledby="final-title">
  <div class="final__pouches" aria-hidden="true">${products.map((p, i) => `<div class="final__p" style="--i:${i}">${pouch(r, p, { alt: '', sizes: '220px' })}</div>`).join('')}</div>
  <div class="wrap final__copy reveal">
    <h2 class="final__title" id="final-title">A little mix.<br><em>A lot of happiness.</em></h2>
    <p class="lead lead--light">Pick a flavour for home, or talk to us about stocking your café.</p>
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
  <div class="wrap pdp__grid">
    <div class="pdp__media">
      <div class="pdp__halo" aria-hidden="true"></div>
      <div class="pdp__duo" data-tilt>${duo(r, p, { eager: true, sizes: '(max-width: 800px) 50vw, 380px' })}</div>
    </div>
    <div class="pdp__info">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${r}">Home</a> / <a href="${r}products/">Products</a> / <span aria-current="page">${p.short}</span></nav>
      <p class="eyebrow">${p.kicker} · ${p.flavour} · ${p.serve}</p>
      <h1 class="pdp__title">${p.name}</h1>
      <p class="pdp__tag">${esc(p.tagline)}</p>
      <p>${esc(p.description)}</p>
      <div class="buy">
        <p class="buy__meta">${packLine(p)} · <span data-price="${p.slug}">Price on request</span> · Trial pack 100 gm, ₹69</p>
        <div class="buy__ctas">
          <button class="btn btn--ink btn--lg" type="button" data-order-wa="${esc(p.name)}" ${p.packSizes[0] ? `data-size="${esc(p.packSizes[0])}"` : ''}>${icon('wa')} Order now</button>
          <button class="btn btn--line btn--lg" type="button" data-open-sample data-sample-flavour="${p.short}">Order trial pack at just ₹69</button>
        </div>
        <a class="link buy__bulk" href="#" data-wa-link data-wa-text="Hi AE Foods, I'd like ${esc(p.short)} in bulk for my business.">Need it in bulk for your business? Message us on WhatsApp</a>
      </div>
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
      ${p.prep ? `<ol class="prep">${p.prep.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>${p.prep.some((x) => /\d/.test(x)) ? '' : '<p class="tbc">Exact quantities as printed on the pack (ratio to be confirmed for the website).</p>'}` : `<p class="tbc">Preparation instructions to be confirmed.</p>`}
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

const card = (p, r, i = 0, eager = false) => `
<article class="pcard reveal" style="--bg:${p.theme.bg};--ink:${p.theme.ink};--accent:${p.theme.accent};--i:${i}">
  <a class="pcard__media" href="${r}products/${p.slug}/" aria-label="${esc(p.name)}">${duo(r, p, { sizes: '(max-width: 700px) 40vw, 220px', eager })}</a>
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
  <p class="lead lead--light">Six flavours, made for home cravings and busy counters. Order on WhatsApp, start with a trial pack, or ask about bulk supply.</p>
</div></section>
<section class="section"><div class="wrap"><div class="cards cards--4">${products.map((p, i) => card(p, r, i, i === 0)).join('')}</div></div></section>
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
      <a class="btn btn--ink btn--lg btn--block" data-pay-online hidden target="_blank" rel="noopener">Pay online</a>
    </div>
  </form>
  <aside class="checkout__summary">
    <h2>Order summary</h2>
    <div data-summary-items></div>
    <div class="drawer__total"><span>Subtotal</span><strong data-summary-total>0</strong></div>
    <p class="tiny muted">Delivery charges confirmed with your order.</p>
  </aside>
  <div class="checkout__empty" data-checkout-empty hidden>
    <p>Your cart is empty.</p><a class="btn btn--ink" href="${r}products/">Browse products</a>
  </div>
</div></section>`;

const confirmed = (r) => `
<section class="section confirm"><div class="wrap confirm__card">
  <div class="done-badge">${icon('check')}</div>
  <p class="eyebrow">Order <span data-order-id></span></p>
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
  <p class="lead lead--light">Bulk shake premix supply for cafés, restaurants, juice shops, hotels and distributors. Message us on WhatsApp and we’ll get back to you.</p>
</div></section>
<section class="section usp"><div class="wrap"><div class="usp__grid usp__grid--3">
  ${[['store', 'For cafés & restaurants', 'Add thick, café-style shakes to your menu without complicated prep.'], ['box', 'Bulk supply', 'All six flavours available for bulk orders.'], ['party', 'Distributors', 'Want to stock AE Foods in your area? Message us on WhatsApp.']].map(([ic, t, d], i) => `<article class="usp__card reveal" style="--i:${i}"><div class="usp__icon">${icon(ic)}</div><h3>${t}</h3><p>${d}</p></article>`).join('')}
</div></div></section>
<section class="section bulk" id="enquiry"><div class="wrap bulk__grid">
  <div class="bulk__info">
    <h2 class="h2 h2--light">Let’s talk <em>business.</em></h2>
    <p class="lead lead--light">Café, restaurant, juice shop, hotel or distributor, we’ll help you find the right premix and quantity.</p>
  </div>
  <div class="bulk__card bulk__card--wa reveal" style="--i:1">
      <p class="kicker">Talk to us directly</p>
      <h3>Send us a message on WhatsApp.</h3>
      <p>Tell us your business name, city, the flavours you want and roughly how many packs. We’ll reply with prices and delivery details.</p>
      <a class="btn btn--wa btn--lg" href="#" data-wa-link data-wa-text="Hi AE Foods, I'd like to discuss a bulk order.">${icon('wa')} Chat on WhatsApp</a>
    </div>
</div></section>`;


// ---------- Blog ----------
const blogCss = () => `<style>${CSS_BLOG}</style>`;
const poster = (r, p, { eager = false, sizes = '(max-width: 900px) 100vw, 1100px' } = {}) =>
  `<img src="${r}assets/img/blog/${p.poster}-1600.webp" srcset="${r}assets/img/blog/${p.poster}-800.webp 800w, ${r}assets/img/blog/${p.poster}-1600.webp 1600w" sizes="${sizes}" width="1600" height="905" alt="${esc(p.posterAlt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// Home blog tiles: stock photo (Pexels), dark shade, big title. First tile is tall.
const TILE = {
  'start-cold-coco-business-vadodara': ['business', 'What to buy, what it costs and how to price each glass.'],
  'sell-shakes-in-cafes-with-premixes': ['cafes', 'Simple ways to sell more shakes from your café counter.'],
  'cold-coco-menu-ideas': ['menu', 'Five drinks you can make from one pack of premix.'],
};
const blogTile = (r, p, i) => {
  const [img, line] = TILE[p.slug] || [null, ''];
  return `<a class="btile${i === 0 ? ' btile--big' : ''} reveal" style="--i:${i}" href="${r}blog/${p.slug}/">
    ${img ? `<img src="${r}assets/img/blog/tiles/${img}-1200.webp" srcset="${r}assets/img/blog/tiles/${img}-600.webp 600w, ${r}assets/img/blog/tiles/${img}-1200.webp 1200w" sizes="(max-width: 768px) 100vw, ${i === 0 ? '420px' : '840px'}" alt="" loading="lazy" decoding="async">` : ''}
    <span class="btile__txt"><span class="btile__t">${esc(p.title)}</span><span class="btile__d">${esc(line)}</span><span class="btile__go">Read the post ${icon('arrow')}</span></span>
  </a>`;
};
const postCard = (r, p, i = 0) => `
<article class="bcard reveal" style="--i:${i}">
  <a class="bcard__media" href="${r}blog/${p.slug}/" tabindex="-1" aria-hidden="true">${poster(r, p, { sizes: '(max-width: 700px) 100vw, 380px' })}</a>
  <div class="bcard__body">
    <p class="eyebrow">${esc(p.tag)}</p>
    <h2><a href="${r}blog/${p.slug}/">${esc(p.title)}</a></h2>
    <p>${esc(p.excerpt)}</p>
    <p class="bcard__meta">${fmtDate(p.date)} · ${p.readMins} min read</p>
  </div>
</article>`;
const blogIndex = (r) => `
<section class="page-hero"><div class="wrap">
  <p class="eyebrow eyebrow--light">The AE Foods blog</p>
  <h1 class="h1">Shake business <em>notes</em></h1>
  <p class="lead lead--light">Practical guides for anyone starting a cold coco counter or adding shakes to a café menu.</p>
</div></section>
<section class="section blog"><div class="wrap"><div class="bgrid">${posts.map((p, i) => postCard(r, p, i)).join('')}</div></div></section>`;
const postPage = (p) => (r) => `
<article class="post">
  <header class="post__head"><div class="wrap">
    <nav class="post__crumbs" aria-label="Breadcrumb"><a href="${r}">Home</a> / <a href="${r}blog/">Blog</a></nav>
    <p class="eyebrow eyebrow--light">${esc(p.tag)}</p>
    <h1 class="post__title">${esc(p.title)}</h1>
    <p class="post__meta">By AE Foods · <time datetime="${p.date}">${fmtDate(p.date)}</time> · ${p.readMins} min read</p>
  </div></header>
  <figure class="post__poster wrap">${poster(r, p, { eager: true })}</figure>
  <div class="wrap post__body prose">${p.body}</div>
  <aside class="wrap post__cta">
    <div>
      <h2>Want to try it with your own milk and blender?</h2>
      <p>Start with a 100 gm trial pack for ₹69, or talk to us about bulk supply.</p>
    </div>
    <div class="post__ctas">
      <button class="btn btn--caramel btn--lg" data-open-sample>Order trial pack at just ₹69</button>
      <a class="btn btn--ghost-light btn--lg" href="${r}bulk-orders/#enquiry">Bulk enquiry</a>
    </div>
  </aside>
  <section class="wrap post__more">
    <h2 class="h2">More <em>reads</em></h2>
    <div class="bgrid bgrid--2">${posts.filter((o) => o.slug !== p.slug).map((o, i) => postCard(r, o, i)).join('')}</div>
  </section>
</article>`;

// ---------- Write ----------
function out(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const pages = [];
// Pages that now come from the Next.js app in web/ (built with `cd web && npx next build`).
const NEXT_PAGES = ['bulk-orders/', 'distributor/'];
pages.push('distributor/'); // has no add() call, built only by Next
const add = (path, opts) => { pages.push(path); if (NEXT_PAGES.includes(path)) return; out(path ? `${path}index.html` : 'index.html', page({ path, depth: path.split('/').filter(Boolean).length, ...opts })); };

add('', {
  isHome: true, bodyClass: 'home',
  title: 'AE Foods | Instant Shake Premixes: Cold Coco, Frappe & Hot Chocolate',
  description: 'Instant milkshake premixes by AE Foods: Cold Coco, Coffee Frappe, Choco Frappe, Mocha Coffee, Vanilla Frappe and Hot Chocolate. Ready in minutes at home, plus bulk shake premix supply for cafés, restaurants and distributors.',
  body: home, jsonld: [faqLd], extraHead: blogCss,
});
add('products/', {
  title: 'Shop Instant Shake Premixes | AE Foods',
  description: 'Shop AE Foods instant shake premixes: Cold Coco, Coffee Frappe, Choco Frappe, Mocha Coffee, Vanilla Frappe and Hot Chocolate. Ready-to-make shakes for home and business.',
  body: listing,
});
for (const p of products) {
  add(`products/${p.slug}/`, {
    title: `${p.name}: Instant ${p.short} Mix | AE Foods`,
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
  description: 'Wholesale shake premix from AE Foods. Bulk supply of Cold Coco, Coffee Frappe, Choco Frappe, Mocha Coffee, Vanilla Frappe and Hot Chocolate premix for cafés, restaurants, hotels and distributors.',
  body: bulkPage,
});
add('checkout/', { title: 'Order on WhatsApp | AE Foods', description: 'Place your AE Foods order on WhatsApp.', noindex: true, body: simple('Order on WhatsApp', `<p>We take all orders on WhatsApp. Tap below, tell us the flavours and number of packs you need, and we’ll reply with the price and delivery details.</p><p><a class="btn btn--wa btn--lg" href="#" data-wa-link data-wa-text="Hi AE Foods, I'd like to place an order.">${icon('wa')} Order on WhatsApp</a></p>`) });
add('order-confirmed/', { title: 'Order received | AE Foods', description: 'Thank you for your order.', body: confirmed, noindex: true });
add('about/', {
  title: 'About AE Foods | Ashapura Enterprise',
  description: 'AE Foods by Ashapura Enterprise makes instant shake premixes for home and business.',
  body: simple('About AE Foods', `<p>${esc(brand.description)}</p><p>Our mission is simple: <strong>delicious shakes, ready in minutes, with business opportunities in every pack.</strong></p><p class="tbc">Brand story, founding year, team and facility details to be added by AE Foods.</p>`),
});
add('contact/', {
  title: 'Contact AE Foods',
  description: 'Get in touch with AE Foods for orders, trial packs, bulk supply and distribution.',
  body: simple('Contact us', (r) => `<p>Get in touch about orders, trial packs, bulk supply or becoming a distributor.</p>
  <ul class="contact-list"><li><a class="btn btn--wa" href="#" data-wa-link>${icon('wa')} WhatsApp us</a></li><li>Email: <a href="mailto:${brand.email}">${esc(brand.email)}</a> <span class="tbc">to be confirmed</span></li><li>Phone and WhatsApp: <a href="tel:+919898020939">${esc(brand.phoneDisplay)}</a></li><li>Address: <span class="tbc">${esc(brand.address)}</span></li></ul>
  <p>For bulk orders and distribution, <a class="link" href="#" data-wa-link data-wa-text="Hi AE Foods, I'd like to discuss a bulk order.">message us on WhatsApp</a>.</p>`),
});
add('privacy/', {
  title: 'Privacy Policy | AE Foods', description: 'AE Foods privacy policy.',
  body: simple('Privacy policy', `<p class="tbc">Placeholder: AE Foods to supply its approved privacy policy.</p><p>Ordering and enquiry buttons on this site open WhatsApp with a message ready to send. Nothing is sent until you press Send in WhatsApp, and the details you share there are used only to respond to your request.</p>`),
});
add('terms/', {
  title: 'Terms & Conditions | AE Foods', description: 'AE Foods terms and conditions.',
  body: simple('Terms &amp; conditions', `<p class="tbc">Placeholder: AE Foods to supply its approved terms and conditions, including pricing, delivery, returns and refund policies.</p>`),
});

add('blog/', {
  title: 'Blog: Cold Coco and Shake Business Guides | AE Foods',
  description: 'Guides for starting a cold coco business, adding shakes to a café menu and new cold coco menu ideas, from AE Foods.',
  ogImage: `assets/img/blog/${posts[0].poster}-og.jpg`,
  body: blogIndex, extraHead: blogCss,
  jsonld: [{ '@context': 'https://schema.org', '@type': 'Blog', name: 'AE Foods Blog', url: SITE_URL + 'blog/', blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: SITE_URL + `blog/${p.slug}/`, datePublished: p.date })) }],
});
for (const p of posts) {
  add(`blog/${p.slug}/`, {
    title: `${p.metaTitle} | AE Foods`,
    description: p.description,
    ogImage: `assets/img/blog/${p.poster}-og.jpg`,
    body: postPage(p), extraHead: blogCss,
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, image: SITE_URL + `assets/img/blog/${p.poster}-1600.webp`, datePublished: p.date, dateModified: p.date, author: { '@type': 'Organization', name: brand.name }, publisher: { '@type': 'Organization', name: brand.name, logo: { '@type': 'ImageObject', url: SITE_URL + 'assets/img/logo-512.png' } }, mainEntityOfPage: SITE_URL + `blog/${p.slug}/` },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE_URL + 'blog/' },
        { '@type': 'ListItem', position: 3, name: p.title, item: SITE_URL + `blog/${p.slug}/` },
      ] },
    ],
  });
}

out('404.html', page({ path: '404.html', depth: 0, title: 'Page not found | AE Foods', description: 'Page not found.', noindex: true, body: (r) => `<section class="section confirm"><div class="wrap confirm__card"><h1 class="h2">This shake got spilled.</h1><p class="lead">We couldn’t find that page.</p><a class="btn btn--ink" href="${SITE_URL}">Back to home</a></div></section>` }).replace(/(href|src|srcset)="\.\/(?!\/)/g, `$1="${SITE_URL}`).replace(/data-root="\.\/"/, `data-root="${SITE_URL}"`));

out('assets/js/products.js', `/* generated by scripts/build.mjs — edit src/site-data.mjs */\nwindow.AE_PRODUCTS = ${JSON.stringify(products.map(({ slug, name, short, packSizes, theme }) => ({ slug, name, short, packSizes, theme })), null, 1)};\n`);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !/checkout|order-confirmed/.test(p)).map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
// Copy the Next.js pages (and their _next runtime) into docs/.
{
  const nextOut = join(ROOT, '..', 'web', 'out');
  if (existsSync(join(nextOut, '_next'))) {
    rmSync(join(ROOT, '_next'), { recursive: true, force: true });
    cpSync(join(nextOut, '_next'), join(ROOT, '_next'), { recursive: true });
    for (const pth of NEXT_PAGES) { rmSync(join(ROOT, pth), { recursive: true, force: true }); cpSync(join(nextOut, pth), join(ROOT, pth), { recursive: true }); }
  } else console.warn('web/out missing: run `cd web && npx next build` first, Next pages were not copied');
}
out('robots.txt', `User-agent: *\nAllow: /\nDisallow: /checkout/\nDisallow: /order-confirmed/\nSitemap: ${SITE_URL}sitemap.xml\n`);
out('.nojekyll', '');
console.log(`Built ${pages.length + 1} pages into docs/`);
