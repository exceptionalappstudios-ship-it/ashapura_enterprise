'use client';
import { useEffect, useState } from 'react';

export const prefersReduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Run fn on every animation frame while the page scrolls (and once on mount/resize). */
export function useScrollFrame(fn: () => void, deps: unknown[] = []) {
  useEffect(() => {
    if (prefersReduced()) return;
    let ticking = false;
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; fn(); }); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    fn();
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Calls fn once the page has finished loading (so heavy media never competes with first paint). */
export function onPageLoad(fn: () => void, delay = 0) {
  const run = () => setTimeout(fn, delay);
  if (document.readyState === 'complete') { const t = run(); return () => clearTimeout(t); }
  let t: ReturnType<typeof setTimeout>;
  const h = () => { t = run(); };
  addEventListener('load', h, { once: true });
  return () => { removeEventListener('load', h); clearTimeout(t); };
}

export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
