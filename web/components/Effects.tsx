'use client';
import { useEffect } from 'react';
import { config } from '@/lib/config';

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; fbq?: ((...a: unknown[]) => void) & Record<string, unknown> }
}

/** Page-wide behaviour: reveal on scroll, button glow, analytics. */
export default function Effects() {
  useEffect(() => {
    // Reveal on scroll
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.setAttribute('data-in', ''); io.unobserve(en.target); } }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    // Button glow follows the pointer
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove = (e: PointerEvent) => {
      const b = (e.target as Element)?.closest?.<HTMLElement>('[data-btn]');
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--mx', `${e.clientX - r.left}px`);
      b.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    if (fine) document.addEventListener('pointermove', onMove, { passive: true });

    // Analytics (only if IDs are set in lib/config.ts)
    if (config.GA_MEASUREMENT_ID && !window.gtag) {
      const s = document.createElement('script');
      s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(config.GA_MEASUREMENT_ID);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      // eslint-disable-next-line prefer-rest-params
      window.gtag = function () { window.dataLayer!.push(arguments); };
      window.gtag('js', new Date()); window.gtag('config', config.GA_MEASUREMENT_ID);
    }
    if (config.META_PIXEL_ID && !window.fbq) {
      /* eslint-disable */
      // @ts-ignore
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
      window.fbq!('init', config.META_PIXEL_ID); window.fbq!('track', 'PageView');
    }
    // Track WhatsApp clicks: <a data-track="order_whatsapp" data-track-item="...">
    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element)?.closest?.<HTMLElement>('[data-track]');
      if (!t) return;
      const params = t.dataset.trackItem ? { item: t.dataset.trackItem } : {};
      try { window.gtag?.('event', t.dataset.track, params); window.fbq?.('trackCustom', t.dataset.track, params); } catch { /* noop */ }
    };
    document.addEventListener('click', onClick);

    return () => { io.disconnect(); document.removeEventListener('pointermove', onMove); document.removeEventListener('click', onClick); };
  }, []);
  return null;
}
