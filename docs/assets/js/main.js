/* ==========================================================================
   AE Foods — interactions
   ========================================================================== */
(() => {
  'use strict';
  const CFG = window.AE_CONFIG || {};
  const PRODUCTS = window.AE_PRODUCTS || [];
  const ROOT = document.body.dataset.root || './';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const bySlug = (s) => PRODUCTS.find((p) => p.slug === s);
  const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

  /* ---------------- Analytics (only if IDs configured) ---------------- */
  const track = (event, params = {}) => {
    try {
      if (window.gtag) window.gtag('event', event, params);
      if (window.fbq) window.fbq('trackCustom', event, params);
    } catch (_) { /* noop */ }
  };
  if (CFG.GA_MEASUREMENT_ID) {
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CFG.GA_MEASUREMENT_ID);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', CFG.GA_MEASUREMENT_ID);
  }
  if (CFG.META_PIXEL_ID) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', CFG.META_PIXEL_ID); window.fbq('track', 'PageView');
  }

  /* ---------------- WhatsApp ---------------- */
  const waNumber = String(CFG.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  const waUrl = (text) => (waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`);
  const openWa = (text) => {
    const url = waUrl(text);
    const w = window.open(url, '_blank', 'noopener');
    if (!w) location.href = url;
    return url;
  };
  if (!waNumber) console.warn('[AE Foods] WHATSAPP_NUMBER is not set in assets/js/config.js, so WhatsApp will open without a recipient.');
  $$('[data-wa-link]').forEach((a) => {
    a.href = waUrl(a.dataset.waText || 'Hi AE Foods!');
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* ---------------- Prices ---------------- */
  const priceOf = (slug, size) => {
    const p = (CFG.PRICES || {})[slug] || {};
    const v = size ? p[size] : Object.values(p).find((x) => x != null);
    return typeof v === 'number' ? v : null;
  };
  $$('[data-price]').forEach((el) => {
    const v = priceOf(el.dataset.price);
    if (v != null) el.textContent = inr(v);
  });

  /* ---------------- Toast ---------------- */
  const toastEl = $('[data-toast]');
  let toastT;
  const toast = (html) => {
    if (!toastEl) return;
    toastEl.innerHTML = html; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  };

  /* ---------------- Nav ---------------- */
  const nav = $('[data-nav]');
  let lastY = scrollY;
  const onScrollNav = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > 500 && y > lastY + 4 && !document.body.classList.contains('menu-open'));
    if (y < lastY - 4) nav.classList.remove('is-hidden');
    lastY = y;
    const sc = $('[data-sticky-cta]');
    if (sc) sc.classList.toggle('is-on', y > innerHeight * 0.6);
  };
  addEventListener('scroll', onScrollNav, { passive: true }); onScrollNav();

  const menu = $('[data-menu]');
  const burger = $('[data-open-menu]');
  const setMenu = (open) => {
    if (!menu) return;
    menu.hidden = !open; burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('a', menu)?.focus();
  };
  burger?.addEventListener('click', () => setMenu(true));
  $$('[data-close-menu]').forEach((b) => b.addEventListener('click', () => setMenu(false)));
  menu?.addEventListener('click', (e) => { if (e.target.closest('a') || e.target.closest('[data-open-sample]')) setMenu(false); });

  $$('[data-year]').forEach((e) => (e.textContent = new Date().getFullYear()));

  /* ---------------- Button glow follows pointer ---------------- */
  if (finePointer) {
    document.addEventListener('pointermove', (e) => {
      const b = e.target.closest?.('.btn');
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--mx', `${e.clientX - r.left}px`);
      b.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.reveal, [data-fan]').forEach((el) => io.observe(el));

  /* ---------------- 3D tilt ---------------- */
  if (finePointer && !reduced) {
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ty', `${x * 16}deg`);
        el.style.setProperty('--tx', `${-y * 12}deg`);
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--ty', '0deg'); el.style.setProperty('--tx', '0deg'); });
    });
  }

  /* ---------------- Hero flavour switcher ---------------- */

  /* ---------- Flavour wheel ---------- */
  const fw = $('[data-fw]');
  if (fw) {
    const data = JSON.parse($('[data-fw-data]', fw).textContent);
    const items = $$('[data-fw-item]', fw); const cards = $$('[data-fw-card]', fw); const dots = $$('.fw__dots button', fw);
    const ring = $('[data-fw-ring]', fw); const n = items.length; let cur = 0; let timer;
    const go = (k) => {
      cur = (k + n) % n;
      items.forEach((it, i) => {
        let d = (i - cur + n) % n; if (d > n / 2) d -= n;
        it.style.setProperty('--d', d);
        it.classList.toggle('is-active', d === 0); it.classList.toggle('is-far', Math.abs(d) > 1);
      });
      cards.forEach((c, i) => { c.classList.toggle('is-active', i === cur); c.setAttribute('aria-hidden', String(i !== cur)); });
      dots.forEach((b, i) => b.setAttribute('aria-selected', String(i === cur)));
      const f = data[cur];
      fw.style.setProperty('--fbg', f.bg); fw.style.setProperty('--fink', f.ink); fw.style.setProperty('--facc', f.acc);
      if (ring) ring.textContent = `${f.name} ✦ `.repeat(3);
    };
    const restart = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => { if (!document.hidden) go(cur + 1); }, 5200); };
    fw.addEventListener('click', (e) => {
      const g = e.target.closest('[data-fw-go]');
      if (g) {
        const k = +g.dataset.fwGo;
        if (k === cur && g.classList.contains('fw__pick')) { location.href = $(`[data-fw-card="${k}"] .fw__name a`, fw).href; return; }
        go(k); restart(); return;
      }
      if (e.target.closest('[data-fw-prev]')) { go(cur - 1); restart(); }
      if (e.target.closest('[data-fw-next]')) { go(cur + 1); restart(); }
    });
    let sx = null;
    fw.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    fw.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); restart(); } });
    fw.addEventListener('mouseenter', () => clearInterval(timer));
    fw.addEventListener('mouseleave', restart);
    go(0); restart();
  }

  const hero = $('[data-hero]');
  if (hero) {
    const data = JSON.parse($('[data-hero-data]', hero).textContent);
    const slides = $$('[data-hero-slide]', hero);
    const tabs = $$('[data-hero-tab]', hero);
    const words = $$('[data-hero-word]', hero);
    let cur = 0; let timer;
    const go = (n) => {
      n = (n + data.length) % data.length;
      if (n === cur) return;
      slides[cur].classList.remove('is-active'); slides[cur].setAttribute('aria-hidden', 'true');
      slides[n].classList.add('is-active'); slides[n].setAttribute('aria-hidden', 'false');
      tabs.forEach((t, i) => t.setAttribute('aria-selected', String(i === n)));
      if (words.length) {
        const w = words[cur];
        w.classList.remove('is-active'); w.classList.add('is-leaving');
        setTimeout(() => w.classList.remove('is-leaving'), 700);
        words[n].classList.remove('is-leaving'); words[n].classList.add('is-active');
      }
      hero.style.setProperty('--fbg', data[n].bg); hero.style.setProperty('--fglow', data[n].glow);
      const tb = tabs[n];
      if (tb && tb.parentElement.scrollWidth > tb.parentElement.clientWidth) tb.parentElement.scrollTo({ left: tb.offsetLeft - 24, behavior: reduced ? 'auto' : 'smooth' });
      cur = n;
    };
    const auto = () => { clearInterval(timer); if (!reduced) timer = setInterval(() => go(cur + 1), 4800); };
    tabs.forEach((t) => t.addEventListener('click', () => { go(+t.dataset.heroTab); auto(); }));
    let sx = null;
    const stage = $('.hero__stage', hero);
    stage.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 45) { go(cur + (dx < 0 ? 1 : -1)); auto(); }
    });
    new IntersectionObserver(([en]) => (en.isIntersecting ? auto() : clearInterval(timer))).observe(hero);
    document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(timer) : auto()));
    if (finePointer && !reduced) {
      hero.addEventListener('pointermove', (e) => {
        const x = e.clientX / innerWidth - 0.5; const y = e.clientY / innerHeight - 0.5;
        slides.forEach((s) => { s.style.setProperty('--ty', `${x * 12}deg`); s.style.setProperty('--tx', `${-y * 8}deg`); });
      });
    }
  }

  /* ---------------- Stretch words: vowels stretch as you scroll ---------------- */
  const rows = $$('[data-stretch-row]');
  if (rows.length && !reduced) {
    const upd = () => {
      const vh = innerHeight;
      rows.forEach((row, i) => {
        const r = row.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const v = $('[data-stretch-v]', row);
        const n = 1 + Math.round(Math.sin(p * Math.PI) * (innerWidth < 700 ? 2 : 5));
        const t = v.dataset.stretchV.repeat(n);
        if (v.textContent !== t) v.textContent = t;
        row.style.setProperty('--x', `${((i % 2 ? 1 : -1) * (p - 0.5) * 8).toFixed(2)}vw`);
      });
    };
    addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
    upd();
  }

  /* ---------------- Hero: scroll-scrubbed Cold Coco film ---------------- */
  const hf = (() => {
    const root = $('[data-hero-film]');
    if (!root || reduced) return null;
    const film = $('[data-film]', root);
    const canvas = $('[data-film-canvas]', root);
    const ctx = canvas.getContext('2d');
    const n = +film.dataset.frames;
    const set = innerWidth <= 900 ? 'm' : 'd';
    const fx = set === 'm' ? 0.5 : 0.6;
    const url = (i) => `${film.dataset.base}${set}/${String(i + 1).padStart(4, '0')}.webp`;
    const frames = new Array(n);
    const pack = $('[data-hf-pack]', root);
    const copy = $('[data-hf-copy]', root);
    const word = $('[data-hf-word]', root);
    const beats = $$('[data-hf-beat]', root);
    const st = { target: 0, cur: 0, drawn: -1, raf: 0 };
    // [p, x vw, y vh, scale, rotateY, rotateZ]
    const KEYS = [
      [0, 0, 0, 1, 0, -6], [0.1, 0, 0, 1, 0, -6], [0.24, 0, -8, 1.06, -12, 4], [0.38, 0, -4, 1, 22, -3],
      [0.48, -3, 3, 1.45, 0, 0], [0.6, 3, -1, 1.6, -6, 0], [0.7, 0, -6, 1.05, -25, 10], [0.8, 0, 0, 1, 10, -4],
      [0.92, 0, 0, 1, 0, -6], [1, 0, 0, 1, 0, -6],
    ];
    const BEATS = [[0.13, 0.29], [0.29, 0.45], [0.45, 0.61], [0.61, 0.8], [0.8, 1.01]];
    const ease = (t) => t * t * (3 - 2 * t);
    const clamp = (v) => Math.min(1, Math.max(0, v));
    const size = () => {
      const r = canvas.getBoundingClientRect(); const d = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); st.drawn = -1;
    };
    const nearest = (i) => { for (let k = 0; k < n; k++) { if (frames[i - k] && frames[i - k].ok) return i - k; if (frames[i + k] && frames[i + k].ok) return i + k; } return -1; };
    const draw = (i) => {
      const j = nearest(i); if (j < 0 || j === st.drawn) return;
      const im = frames[j]; const cw = canvas.width; const ch = canvas.height;
      const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      const w = im.naturalWidth * s; const h = im.naturalHeight * s;
      const dx = Math.min(0, Math.max(cw - w, cw / 2 - w * fx));
      ctx.drawImage(im, dx, (ch - h) / 2, w, h);
      st.drawn = j;
      if (!film.classList.contains('is-ready')) film.classList.add('is-ready');
    };
    const apply = (p) => {
      let k = 1; while (k < KEYS.length - 1 && KEYS[k][0] < p) k++;
      const a = KEYS[k - 1]; const b = KEYS[k];
      const t = ease(clamp((p - a[0]) / (b[0] - a[0] || 1)));
      const v = (i) => a[i] + (b[i] - a[i]) * t;
      const ps = pack.style;
      ps.setProperty('--px', `${v(1).toFixed(2)}vw`); ps.setProperty('--py', `${v(2).toFixed(2)}vh`);
      ps.setProperty('--ps', v(3).toFixed(3)); ps.setProperty('--pry', `${v(4).toFixed(1)}deg`); ps.setProperty('--prz', `${v(5).toFixed(1)}deg`);
      const co = clamp((p - 0.03) / 0.09);
      root.style.setProperty('--co', co.toFixed(3));
      copy.style.setProperty('--cv', co >= 1 ? 'hidden' : 'visible');
      word.style.setProperty('--wo', clamp((p - 0.02) / 0.12).toFixed(3));
      beats.forEach((el, i) => el.classList.toggle('is-active', p >= BEATS[i][0] && p < BEATS[i][1]));
    };
    const tick = () => {
      st.cur += (st.target - st.cur) * 0.1;
      if (Math.abs(st.target - st.cur) < 0.0004) st.cur = st.target;
      apply(st.cur);
      draw(Math.round(clamp((st.cur - 0.06) / 0.9) * (n - 1)));
      st.raf = st.cur !== st.target ? requestAnimationFrame(tick) : 0;
    };
    st.update = () => {
      const r = root.getBoundingClientRect();
      st.target = clamp(-r.top / (r.height - innerHeight));
      if (!st.raf) st.raf = requestAnimationFrame(tick);
    };
    const order = []; const seen = new Set();
    [16, 8, 4, 2, 1].forEach((step) => { for (let i = 0; i < n; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); } });
    if (!seen.has(n - 1)) order.splice(1, 0, n - 1);
    let q = 0; let active = 0;
    const next = () => {
      while (active < 6 && q < order.length) {
        const i = order[q++]; const im = new Image(); active++;
        im.decoding = 'async';
        im.onload = () => { im.ok = true; active--; st.drawn = -1; draw(Math.round(clamp((st.cur - 0.06) / 0.9) * (n - 1))); next(); };
        im.onerror = () => { active--; next(); };
        im.src = url(i); frames[i] = im;
      }
    };
    size();
    // Frames wait until the page has loaded (or the visitor scrolls), so they never compete with first paint
    let started = false;
    const start = () => { if (started) return; started = true; next(); };
    addEventListener('scroll', start, { passive: true, once: true });
    addEventListener('touchstart', start, { passive: true, once: true });
    if (document.readyState === 'complete') setTimeout(start, 1200); else addEventListener('load', () => setTimeout(start, 1200), { once: true });
    addEventListener('resize', () => { size(); st.update(); });
    addEventListener('scroll', st.update, { passive: true });
    st.update();
    return st;
  })();

  /* ---------------- Cold Coco scroll film (canvas frame sequence) ---------------- */
  const coco = (() => {
    const film = $('[data-coco-film]');
    if (!film || reduced) return null;
    const canvas = $('[data-coco-canvas]', film);
    const ctx = canvas.getContext('2d');
    const n = +film.dataset.frames;
    const set = innerWidth <= 900 ? 'm' : 'd';
    const url = (i) => `${film.dataset.base}${set}/${String(i + 1).padStart(4, '0')}.webp`;
    const frames = new Array(n);
    const st = { target: 0, cur: 0, drawn: -1, raf: 0, pack: $('[data-coco-pack]') };
    const size = () => {
      const r = canvas.getBoundingClientRect(); const d = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); st.drawn = -1;
    };
    const nearest = (i) => { for (let k = 0; k < n; k++) { if (frames[i - k] && frames[i - k].ok) return i - k; if (frames[i + k] && frames[i + k].ok) return i + k; } return -1; };
    const draw = (i) => {
      const j = nearest(i); if (j < 0 || j === st.drawn) return;
      const im = frames[j]; const cw = canvas.width; const ch = canvas.height;
      const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      const w = im.naturalWidth * s; const h = im.naturalHeight * s;
      ctx.drawImage(im, (cw - w) / 2, (ch - h) * 0.62, w, h);
      st.drawn = j;
      if (!film.classList.contains('is-ready')) film.classList.add('is-ready');
    };
    const tick = () => {
      st.cur += (st.target - st.cur) * 0.1;
      if (Math.abs(st.target - st.cur) < 0.0005) st.cur = st.target;
      draw(Math.round(st.cur * (n - 1)));
      st.raf = st.cur !== st.target ? requestAnimationFrame(tick) : 0;
    };
    st.kick = () => { if (!st.raf) st.raf = requestAnimationFrame(tick); };
    // load coarse-to-fine so the whole film can be scrubbed early
    const order = []; const seen = new Set();
    [16, 8, 4, 2, 1].forEach((step) => { for (let i = 0; i < n; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); } });
    if (!seen.has(n - 1)) order.splice(1, 0, n - 1);
    let started = false;
    const load = () => {
      if (started) return; started = true;
      let q = 0; let active = 0;
      const next = () => {
        while (active < 6 && q < order.length) {
          const i = order[q++]; const im = new Image(); active++;
          im.decoding = 'async';
          im.onload = () => { im.ok = true; active--; st.drawn = -1; draw(Math.round(st.cur * (n - 1))); next(); };
          im.onerror = () => { active--; next(); };
          im.src = url(i); frames[i] = im;
        }
      };
      next();
    };
    const watch = () => new IntersectionObserver(([en]) => { if (en.isIntersecting) load(); }, { rootMargin: '60% 0px' }).observe(film);
    // wait for the page to finish loading so these frames never slow the first screen
    if (document.readyState === 'complete') watch(); else addEventListener('load', watch, { once: true });
    size();
    addEventListener('resize', () => { size(); draw(Math.round(st.cur * (n - 1))); });
    return st;
  })();

  /* ---------------- Scroll-driven effects ---------------- */
  const ribbon = $('[data-ribbon]');
  const how = $('[data-how]');
  const chapters = $$('[data-chapter]');
  const finals = $$('.final__p');
  const heroStage = $('[data-parallax-root]');
  let ticking = false;
  let ribbonOffset = 0;
  const desktop = () => innerWidth > 900;

  const onScroll = () => {
    ticking = false;
    const y = scrollY; const vh = innerHeight;
    if (heroStage && y < vh * 1.2) heroStage.style.setProperty('--sy', (y * 0.35).toFixed(1));

    chapters.forEach((c) => {
      const r = c.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (vh - r.top) / (vh + r.height); // 0..1
      c.querySelector('.chapter__floaters')?.style.setProperty('--sy', ((p - 0.5) * 160).toFixed(1));
      const num = c.querySelector('.chapter__num');
      if (num) num.style.transform = `translateY(${((0.5 - p) * 80).toFixed(1)}px)`;
    });

    finals.forEach((f, i) => {
      const r = f.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      f.style.setProperty('--sy', (((vh - r.top) / (vh + r.height) - 0.5) * (i % 2 ? 120 : 200)).toFixed(1));
    });

    if (how && (coco || desktop())) {
      const r = how.getBoundingClientRect();
      const total = r.height - vh;
      const p = Math.min(1, Math.max(0, -r.top / total));
      $('[data-how-bar]', how).style.setProperty('--p', p.toFixed(3));
      if (coco) {
        coco.target = Math.min(1, p / 0.9); // last 10% of the scroll holds the finished glass
        const f = coco.target;
        // film beats (clips 5s, 5s, 5s, 6s): ice, milk, premix, blend
        const step = f < 0.476 ? 0 : f < 0.714 ? 1 : 2;
        const beat = f >= 0.995 ? 4 : f < 0.238 ? 0 : f < 0.476 ? 1 : f < 0.714 ? 2 : 3;
        $$('[data-how-step]', how).forEach((el, i) => el.classList.toggle('is-active', i === step));
        $$('[data-how-label]', how).forEach((el, i) => el.classList.toggle('is-active', i === beat));
        if (coco.pack) {
          // Pack enters big over the glass, then zooms out and settles in the corner
          coco.pack.classList.toggle('is-active', f > 0.44 && f < 0.71);
          const k = Math.min(1, Math.max(0, (f - 0.44) / 0.14));
          coco.pack.style.setProperty('--pk', (1 - Math.pow(1 - k, 3)).toFixed(3));
        }
        $('[data-coco-film]', how)?.classList.toggle('is-done', f >= 0.995);
        coco.kick();
      } else {
        const step = Math.min(2, Math.floor(p * 3));
        $$('[data-how-step]', how).forEach((el, i) => el.classList.toggle('is-active', i === step));
        $$('[data-how-label]', how).forEach((el, i) => el.classList.toggle('is-active', i === step));
        const pw = $('[data-how-pouch]', how);
        pw.style.setProperty('--ry', `${(-24 + p * 48).toFixed(1)}deg`);
        pw.style.setProperty('--rz', `${(Math.sin(p * Math.PI * 2) * 3).toFixed(2)}deg`);
        pw.style.setProperty('--ty', `${(Math.sin(p * Math.PI) * -24).toFixed(1)}px`);
        pw.style.setProperty('--sc', (0.92 + Math.sin(p * Math.PI) * 0.1).toFixed(3));
        const pouchIdx = Math.min(PRODUCTS.length - 1, Math.floor(p * PRODUCTS.length * 0.999));
        $$('.how__pouch', how).forEach((im, i) => im.classList.toggle('is-active', i === pouchIdx));
      }
    }
  };
  if (!reduced) {
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener('resize', onScroll);
    onScroll();
  }
  // mobile: cycle pouches in the how-it-works spotlight
  if (how && !reduced && !coco) {
    let hi = 0;
    setInterval(() => {
      if (desktop()) return;
      hi = (hi + 1) % PRODUCTS.length;
      $$('.how__pouch', how).forEach((im, i) => im.classList.toggle('is-active', i === hi));
      $$('[data-how-label]', how).forEach((el, i) => el.classList.toggle('is-active', i === hi % 3));
    }, 2600);
  }

  // ribbon text flows continuously
  if (ribbon && !reduced) {
    let last = performance.now(); let visible = true;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(ribbon.closest('svg'));
    const loop = (t) => {
      const dt = t - last; last = t;
      if (visible) {
        ribbonOffset = (ribbonOffset - dt * 0.004) % 50;
        ribbon.setAttribute('startOffset', `${ribbonOffset}%`);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------------- FAQ accordion (animated) ---------------- */
  $$('.faq__item').forEach((d) => {
    const sum = $('summary', d); const body = $('.faq__a', d);
    sum.addEventListener('click', (e) => {
      if (reduced) return;
      e.preventDefault();
      const opening = !d.open;
      if (opening) {
        $$('.faq__item[open]').forEach((o) => { if (o !== d) o.querySelector('summary').click(); });
        d.open = true;
        const h = body.scrollHeight;
        body.style.height = '0px'; body.classList.add('is-animating');
        requestAnimationFrame(() => { body.style.height = h + 'px'; });
      } else {
        body.style.height = body.scrollHeight + 'px'; body.classList.add('is-animating');
        requestAnimationFrame(() => { body.style.height = '0px'; });
      }
      body.addEventListener('transitionend', function done() {
        body.removeEventListener('transitionend', done);
        body.classList.remove('is-animating'); body.style.height = '';
        if (!opening) d.open = false;
      });
    });
  });

  /* ---------------- Carousel ---------------- */
  const track_ = $('[data-carousel]');
  if (track_) {
    const step = () => (track_.firstElementChild?.getBoundingClientRect().width || 300) + 20;
    $('[data-car-next]')?.addEventListener('click', () => track_.scrollBy({ left: step(), behavior: reduced ? 'auto' : 'smooth' }));
    $('[data-car-prev]')?.addEventListener('click', () => track_.scrollBy({ left: -step(), behavior: reduced ? 'auto' : 'smooth' }));
  }

  /* ---------------- Form validation ---------------- */
  const MSG = {
    valueMissing: 'This field is required.',
    typeMismatch: 'Please enter a valid value.',
    patternMismatch: 'Please check the format.',
    tooShort: 'Please enter a little more detail.',
  };
  const fieldMsg = (el) => {
    if (el.name === 'phone' && (el.validity.patternMismatch || el.validity.valueMissing)) return el.validity.valueMissing ? 'Please enter your phone number.' : 'Please enter a valid 10-digit Indian mobile number.';
    if (el.name === 'pincode' && el.validity.patternMismatch) return 'Please enter a 6-digit PIN code.';
    if (el.type === 'email' && el.validity.typeMismatch) return 'Please enter a valid email address.';
    for (const k in MSG) if (el.validity[k]) return MSG[k];
    return '';
  };
  const setErr = (el, msg) => {
    const f = el.closest('.field'); if (!f) return;
    f.classList.toggle('is-invalid', !!msg);
    const p = $('.field__err', f); if (p) p.textContent = msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  const validate = (form, extra) => {
    let first = null;
    $$('input, select, textarea', form).forEach((el) => {
      if (el.type === 'radio' || el.type === 'checkbox' || el.classList.contains('hp')) return;
      el.value = el.value.trim() === el.value ? el.value : el.value.trim();
      const m = fieldMsg(el); setErr(el, m); if (m && !first) first = el;
    });
    if (extra) { const bad = extra(); if (bad && !first) first = bad; }
    if (first) first.focus();
    return !first;
  };
  $$('form[novalidate]').forEach((form) => {
    form.addEventListener('input', (e) => { const el = e.target; if (el.closest('.field.is-invalid') && el.type !== 'checkbox') setErr(el, fieldMsg(el)); });
    form.addEventListener('blur', (e) => { const el = e.target; if (el.matches?.('input:not([type=radio]):not([type=checkbox]), textarea, select') && el.value) setErr(el, fieldMsg(el)); }, true);
  });

  /* ---------------- Free sample modal ---------------- */
  const modal = $('[data-sample-modal]');
  const sampleForm = $('[data-sample-form]');
  let lastSampleUrl = '';
  const openSample = (flavour) => {
    openWa(`Hi AE Foods, I'd like to order the 100 gm trial pack (₹69)${flavour ? ` of ${flavour}` : ''}. Please share the details.`);
    track('sample_whatsapp', { flavour: flavour || 'any' });
  };
  const closeSample = () => { if (modal) modal.close ? modal.close() : modal.removeAttribute('open'); };
  modal?.addEventListener('close', () => { document.body.style.overflow = ''; });
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeSample(); });
  document.addEventListener('click', (e) => {
    const ow = e.target.closest('[data-order-wa]');
    if (ow) { e.preventDefault(); openWa(`Hi AE Foods, I'd like to order ${ow.dataset.orderWa}${ow.dataset.size ? ` (${ow.dataset.size})` : ''}. Please share the price and delivery details.`); track('order_whatsapp', { item: ow.dataset.orderWa }); }
    const b = e.target.closest('[data-open-sample]');
    if (b) { e.preventDefault(); openSample(b.dataset.sampleFlavour); }
    if (e.target.closest('[data-close-modal]')) closeSample();
  });
  sampleForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(sampleForm)) return;
    const fd = new FormData(sampleForm);
    const flavours = fd.getAll('flavours');
    const msg = [
      '*Sample request from the AE Foods website*',
      '',
      `Name: ${fd.get('name')}`,
      `Phone: ${fd.get('phone')}`,
      `Address: ${fd.get('address')}`,
      `Quantity: ${fd.get('quantity') === 'Free sample' ? 'Free sample' : fd.get('quantity') + ' packs'}`,
      `Flavours: ${flavours.length ? flavours.join(', ') : 'Any / not sure'}`,
      '',
      `Sent from ${location.hostname || 'website'}`,
    ].join('\n');
    lastSampleUrl = openWa(msg);
    track('sample_request', { quantity: fd.get('quantity') });
    $('[data-form-body]', modal).hidden = true; $('[data-form-done]', modal).hidden = false;
    sampleForm.reset();
  });
  $('[data-wa-retry]')?.addEventListener('click', (e) => { e.preventDefault(); if (lastSampleUrl) window.open(lastSampleUrl, '_blank', 'noopener'); });

  /* ---------------- Cart ---------------- */
  const KEY = 'ae_cart_v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) { return []; } };
  let cart = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (_) { /* private mode */ } render(); };
  const count = () => cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = () => {
    let sum = 0; let unknown = false;
    cart.forEach((l) => { const p = priceOf(l.slug, l.size); if (p == null) unknown = true; else sum += p * l.qty; });
    return { sum, unknown };
  };
  const add = (slug, size, qty = 1) => {
    const p = bySlug(slug); if (!p) return;
    size = size || p.packSizes[0] || 'Standard pack';
    const ex = cart.find((l) => l.slug === slug && l.size === size);
    if (ex) ex.qty = Math.min(999, ex.qty + qty); else cart.push({ slug, size, qty });
    save();
    const c = $('[data-cart-count]'); c?.classList.remove('bump'); void c?.offsetWidth; c?.classList.add('bump');
    toast(`Added ${p.short} to cart · <a href="#" data-open-cart>View cart</a>`);
    track('add_to_cart', { item: slug, size, qty });
  };
  const lineHtml = (l, i, editable = true) => {
    const p = bySlug(l.slug); if (!p) return '';
    const price = priceOf(l.slug, l.size);
    return `<div class="cline" style="--bg:${p.theme.bg}">
      <div class="cline__img"><img src="${ROOT}assets/img/products/${p.slug}-480.webp" alt="" width="60" height="92"></div>
      <div><h3>${p.name}</h3><p>${l.size}${editable ? '' : ` · Qty ${l.qty}`}</p>
      ${editable ? `<div class="stepper stepper--sm"><button type="button" data-line-step="-1" data-i="${i}" aria-label="Decrease">−</button><input value="${l.qty}" data-line-qty="${i}" inputmode="numeric" aria-label="Quantity of ${p.name}"><button type="button" data-line-step="1" data-i="${i}" aria-label="Increase">+</button></div>
      <button class="cline__remove" data-line-remove="${i}">Remove</button>` : ''}</div>
      <div class="cline__price">${price != null ? inr(price * l.qty) : '<span class="muted tiny">Price on<br>request</span>'}</div>
    </div>`;
  };
  const totalText = () => { const { sum, unknown } = subtotal(); return unknown ? (sum ? `${inr(sum)} + TBC` : 'To be confirmed') : inr(sum); };
  const render = () => {
    const n = count();
    $$('[data-cart-count]').forEach((c) => { c.textContent = n; c.hidden = !n; });
    const items = $('[data-cart-items]');
    if (items) {
      items.innerHTML = cart.length ? cart.map((l, i) => lineHtml(l, i)).join('') : `<div class="empty"><img src="${ROOT}assets/img/products/cold-coco-480.webp" alt="" width="110" height="168"><p>Your cart is empty.</p><a class="btn btn--dark" href="${ROOT}products/">Browse flavours</a></div>`;
      $('[data-cart-subtotal]').textContent = cart.length ? totalText() : '0';
      $('[data-cart-note]').textContent = cart.length && subtotal().unknown ? 'Prices for some items are confirmed with you on WhatsApp before payment.' : '';
      const cb = $('[data-checkout-btn]'); cb.toggleAttribute('aria-disabled', !cart.length); cb.style.pointerEvents = cart.length ? '' : 'none'; cb.style.opacity = cart.length ? '' : '.5';
    }
    renderCheckout();
  };
  const drawer = $('[data-cart-drawer]');
  let lastFocus;
  const openCart = () => {
    lastFocus = document.activeElement;
    drawer.hidden = false; drawer.classList.remove('is-closing');
    toastEl?.classList.remove('is-on');
    document.body.style.overflow = 'hidden';
    $('.drawer__panel', drawer).focus();
  };
  const closeCart = () => {
    drawer.classList.add('is-closing');
    setTimeout(() => { drawer.hidden = true; drawer.classList.remove('is-closing'); document.body.style.overflow = ''; lastFocus?.focus?.(); }, 330);
  };
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest('[data-open-cart]')) { e.preventDefault(); openCart(); }
    if (t.closest('[data-close-cart]')) closeCart();
    const a = t.closest('[data-add-to-cart]');
    if (a) { e.preventDefault(); add(a.dataset.addToCart, a.dataset.size); }
    const st = t.closest('[data-line-step]');
    if (st) { const l = cart[+st.dataset.i]; l.qty = Math.max(1, Math.min(999, l.qty + +st.dataset.lineStep)); save(); }
    const rm = t.closest('[data-line-remove]');
    if (rm) { cart.splice(+rm.dataset.lineRemove, 1); save(); }
  });
  document.addEventListener('change', (e) => {
    const q = e.target.closest('[data-line-qty]');
    if (q) { const n = parseInt(q.value, 10); const l = cart[+q.dataset.lineQty]; if (n > 0) l.qty = Math.min(999, n); else cart.splice(+q.dataset.lineQty, 1); save(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (drawer && !drawer.hidden) closeCart();
    if (menu && !menu.hidden) setMenu(false);
  });
  // focus trap for the drawer
  drawer?.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('a[href], button, input', $('.drawer__panel', drawer)).filter((x) => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  // product page buy box
  $$('[data-buy]').forEach((form) => {
    const qty = $('input[name=qty]', form);
    const priceEl = $('[data-price]', form);
    const upd = () => { const v = priceOf(form.dataset.buy, $('input[name=size]:checked', form)?.value); priceEl.textContent = v != null ? inr(v) : 'Price on request'; };
    form.addEventListener('change', upd); upd();
    $$('[data-step]', form).forEach((b) => b.addEventListener('click', () => { qty.value = Math.max(1, Math.min(999, (parseInt(qty.value, 10) || 1) + +b.dataset.step)); }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      add(form.dataset.buy, $('input[name=size]:checked', form)?.value, Math.max(1, parseInt(qty.value, 10) || 1));
      openCart();
    });
  });

  /* ---------------- Checkout ---------------- */
  function renderCheckout() {
    const box = $('[data-checkout]'); if (!box) return;
    box.classList.toggle('is-empty', !cart.length);
    $('[data-checkout-empty]', box).hidden = !!cart.length;
    $('[data-summary-items]', box).innerHTML = cart.map((l, i) => lineHtml(l, i)).join('');
    $('[data-summary-total]', box).textContent = cart.length ? totalText() : '0';
  }
  const coForm = $('[data-checkout-form]');
  if (coForm) {
    track('begin_checkout', { items: count() });
    const pay = $('[data-pay-online]');
    if (CFG.PAYMENT_URL) { pay.hidden = false; pay.href = CFG.PAYMENT_URL; }
    coForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!cart.length) return;
      if (!validate(coForm)) return;
      const fd = new FormData(coForm);
      const id = 'AE' + Date.now().toString(36).toUpperCase().slice(-6);
      const lines = cart.map((l) => { const p = bySlug(l.slug); const pr = priceOf(l.slug, l.size); return `• ${p.name} (${l.size}) × ${l.qty}${pr != null ? `: ${inr(pr * l.qty)}` : ''}`; });
      const msg = [
        `*New order ${id} from the AE Foods website*`, '', ...lines, '', `Subtotal: ${totalText()}`, '',
        `Name: ${fd.get('name')}`, `Phone: ${fd.get('phone')}`, fd.get('email') ? `Email: ${fd.get('email')}` : null,
        `Address: ${fd.get('address')}, ${fd.get('city')}, ${fd.get('state')} ${fd.get('pincode')}`,
        fd.get('notes') ? `Notes: ${fd.get('notes')}` : null,
      ].filter((x) => x != null).join('\n');
      const order = { id, items: cart, msg, at: Date.now() };
      try { sessionStorage.setItem('ae_last_order', JSON.stringify(order)); } catch (_) { /* noop */ }
      openWa(msg);
      track('purchase_request', { id, items: count() });
      cart = []; save();
      location.href = `${ROOT}order-confirmed/`;
    });
  }
  const conf = $('[data-order-id]');
  if (conf) {
    let o = null; try { o = JSON.parse(sessionStorage.getItem('ae_last_order')); } catch (_) { /* noop */ }
    if (o) {
      conf.textContent = '#' + o.id;
      $('[data-order-items]').innerHTML = o.items.map((l, i) => lineHtml(l, i, false)).join('');
      $('[data-order-resend]').href = waUrl(o.msg);
      $('[data-order-resend]').target = '_blank';
    } else {
      $('[data-order-resend]').href = waUrl('Hi AE Foods!');
    }
  }

  /* ---------------- Bulk enquiry ---------------- */
  const params = new URLSearchParams(location.search);
  $$('[data-bulk-form]').forEach((form) => {
    if (params.get('type')) { const s = $('select[name=businessType]', form); [...s.options].forEach((o) => { if (o.value === params.get('type')) s.value = o.value; }); }
    if (params.get('product')) $$('input[name=products]', form).forEach((c) => { if (c.value === params.get('product')) c.checked = true; });
    const status = $('[data-form-status]', form);
    const btn = $('[data-submit]', form);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if ($('.hp', form).value) return; // bot
      const prodField = $('input[name=products]', form).closest('.field');
      const ok = validate(form, () => {
        const any = $$('input[name=products]:checked', form).length;
        prodField.classList.toggle('is-invalid', !any);
        $('.field__err', prodField).textContent = any ? '' : 'Please choose at least one product.';
        return any ? null : $('input[name=products]', form);
      });
      if (!ok) return;
      const fd = new FormData(form);
      const data = {
        name: fd.get('name'), business: fd.get('business'), phone: fd.get('phone'), email: fd.get('email'),
        city: fd.get('city'), businessType: fd.get('businessType'), quantity: fd.get('quantity'),
        products: fd.getAll('products').join(', '), message: fd.get('message') || '', page: location.href,
      };
      const msg = [
        '*Bulk enquiry from the AE Foods website*', '',
        `Name: ${data.name}`, `Business: ${data.business}`, `Type: ${data.businessType}`, `City: ${data.city}`,
        `Phone: ${data.phone}`, `Email: ${data.email}`, `Products: ${data.products}`, `Quantity: ${data.quantity}`,
        data.message ? `Message: ${data.message}` : null,
      ].filter((x) => x !== null).join('\n');
      status.hidden = true; status.className = 'form-status';
      btn.classList.add('is-loading');
      let stored = false;
      try {
        if (CFG.ENQUIRY_ENDPOINT) {
          const res = await fetch(CFG.ENQUIRY_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          stored = true;
        }
        const url = waUrl(msg);
        if (!stored) openWa(msg);
        status.hidden = false; status.classList.add('is-ok');
        status.innerHTML = stored
          ? `Thank you, ${data.name.split(' ')[0]}! We’ve got your enquiry and our team will call you soon.<br><a class="btn btn--wa btn--sm" href="${url}" target="_blank" rel="noopener">Also chat on WhatsApp</a>`
          : `Thank you, ${data.name.split(' ')[0]}! WhatsApp has opened with your enquiry. Tap <strong>Send</strong> to reach our team.<br><a class="btn btn--wa btn--sm" href="${url}" target="_blank" rel="noopener">Open WhatsApp again</a>`;
        track('generate_lead', { type: data.businessType, quantity: data.quantity });
        form.reset();
      } catch (err) {
        status.hidden = false; status.classList.add('is-err');
        status.innerHTML = `Sorry, we couldn’t submit your enquiry right now. Please try again, or <a class="link" href="${waUrl(msg)}" target="_blank" rel="noopener">send it on WhatsApp</a>.`;
      } finally {
        btn.classList.remove('is-loading');
        status.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
      }
    });
  });

  render();
})();

/* Autoplay background videos on iOS (Low Power Mode or strict autoplay may block it) */
(() => {
  const vids = document.querySelectorAll('video.taste__video');
  if (!vids.length) return;
  const kick = (v) => {
    if (v.dataset.src) {
      if (v.dataset.poster) v.poster = v.dataset.poster;
      v.src = v.dataset.src; v.removeAttribute('data-src'); v.preload = 'auto';
    }
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.controls = false;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  };
  vids.forEach((v) => {
    v.addEventListener('playing', () => v.classList.add('is-playing'));
    v.addEventListener('pause', () => { if (!document.hidden && v.dataset.visible === '1') kick(v); });
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      e.target.dataset.visible = e.isIntersecting ? '1' : '0';
      if (e.isIntersecting) kick(e.target);
    }), { rootMargin: '600px 0px' });
    vids.forEach((v) => io.observe(v));
  }
  const once = () => vids.forEach((v) => { if (v.dataset.visible === '1') kick(v); });
  ['touchstart', 'scroll', 'click'].forEach((ev) => window.addEventListener(ev, once, { passive: true, once: true }));
})();

/* Hero: four packs rise from behind into one line while a powder blast plays behind them */
(() => {
  const hb = document.querySelector('[data-hb]');
  if (!hb) return;
  const v = hb.querySelector('.hb__burst');
  const lazy = [...hb.querySelectorAll('.hb__p img[data-src]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lined = false;
  const line = () => { if (!lined) { lined = true; hb.classList.add('is-line'); } };
  const blast = () => {
    if (reduce || !v) return line();
    v.muted = true; v.playsInline = true; v.src = v.dataset.src; v.preload = 'auto';
    v.addEventListener('playing', () => { v.classList.add('is-on'); setTimeout(line, 120); }, { once: true });
    v.addEventListener('error', line, { once: true });
    const pr = v.play(); if (pr && pr.catch) pr.catch(line);
    setTimeout(line, 2500);
  };
  const start = () => {
    let left = lazy.length;
    if (!left) return blast();
    const done = () => { if (--left === 0) blast(); };
    lazy.forEach((im) => {
      im.addEventListener('load', done, { once: true });
      im.addEventListener('error', done, { once: true });
      im.srcset = im.dataset.srcset; im.src = im.dataset.src;
    });
  };
  if (document.readyState === 'complete') setTimeout(start, 150); else addEventListener('load', () => setTimeout(start, 150), { once: true });
  ['touchstart', 'scroll'].forEach((e) => addEventListener(e, () => { if (v && v.paused && !v.ended && v.src) v.play().catch(() => {}); }, { passive: true, once: true }));
})();

/* Home: 4 problems we fixed (before and after glasses) */
(function () {
  var d = document.querySelector('[data-vs]');
  if (d) {
    var phs = d.querySelectorAll('.vs__ph'), rows = d.querySelectorAll('.vs__row'), bd = d.querySelector('.vs__badges'), cur = 0;
    var set = function (i) {
      if (i === cur) return; cur = i;
      phs.forEach(function (p, k) { p.classList.toggle('is-on', k === i); p.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); r.setAttribute('aria-pressed', k === i); });
      bd.classList.remove('is-pop'); void bd.offsetWidth; bd.classList.add('is-pop');
    };
    rows.forEach(function (r, i) { ['mouseenter', 'focus', 'click'].forEach(function (e) { r.addEventListener(e, function () { set(i); }); }); });
    if ('IntersectionObserver' in window && matchMedia('(min-width: 769px)').matches) {
      var li = [].slice.call(d.querySelectorAll('.vs__list > li'));
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) set(li.indexOf(e.target)); }); }, { rootMargin: '-45% 0px -45% 0px' });
      li.forEach(function (l) { io.observe(l); });
    }
  }
  var ph = document.querySelector('[data-vs-phone]');
  if (ph) {
    var t = ph.querySelector('.vs__track'), cards = t.querySelectorAll('.vs__card'), dots = ph.querySelectorAll('.vs__dots button'), on = 0;
    t.addEventListener('scroll', function () {
      var w = (t.firstElementChild ? t.firstElementChild.offsetWidth : 1) + 14, i = Math.round(t.scrollLeft / w);
      if (i === on || i < 0 || i >= cards.length) return; on = i;
      cards.forEach(function (c, k) { c.classList.toggle('is-live', k === i); });
      dots.forEach(function (b, k) { b.classList.toggle('is-on', k === i); });
    }, { passive: true });
    dots.forEach(function (b, i) { b.addEventListener('click', function () { var s = t.children[i]; t.scrollTo({ left: s.offsetLeft - t.offsetLeft, behavior: 'smooth' }); }); });
  }
})();
