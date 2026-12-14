'use client';
import { useEffect, useRef } from 'react';
import { prefersReduced } from '../hooks';

type Pack = { src: string; srcSet: string; alt: string; name: string };

/**
 * The other three packs sit hidden behind the hero pack, load after the page is ready,
 * then fan out. Tapping one swaps it with the pack in front.
 */
export default function SidePacks({ packs }: { packs: Pack[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const section = box?.closest('[data-hb]');
    if (!box || !section) return;
    const imgs = [...box.querySelectorAll('img')];
    const reduce = prefersReduced();
    let t = 0;
    const start = () => {
      let left = imgs.length;
      const done = () => { if (--left === 0) t = window.setTimeout(() => section.setAttribute('data-fan', ''), reduce ? 0 : 900); };
      imgs.forEach((im) => {
        im.addEventListener('load', done, { once: true });
        im.addEventListener('error', done, { once: true });
        im.srcset = im.dataset.srcset || ''; im.src = im.dataset.src || '';
      });
    };
    if (document.readyState === 'complete') t = window.setTimeout(start, 200);
    else addEventListener('load', () => { t = window.setTimeout(start, 200); }, { once: true });
    return () => clearTimeout(t);
  }, []);

  const swap = (e: React.MouseEvent<HTMLButtonElement>) => {
    const b = e.currentTarget;
    const im = b.querySelector('img');
    const section = b.closest('[data-hb]');
    const front = section?.querySelector<HTMLImageElement>('.hb-front img');
    const wrap = section?.querySelector<HTMLElement>('.hb-front');
    if (!im || !front || !wrap) return;
    const a = { src: front.currentSrc || front.src, srcset: front.srcset, alt: front.alt, name: wrap.dataset.name || '' };
    front.removeAttribute('fetchpriority');
    front.srcset = im.srcset; front.src = im.currentSrc || im.src; front.alt = im.alt;
    wrap.dataset.name = b.dataset.name || '';
    im.srcset = a.srcset; im.src = a.src; im.alt = a.alt;
    b.dataset.name = a.name; b.setAttribute('aria-label', `Show ${a.name}`);
    wrap.classList.remove('is-swap'); void wrap.offsetWidth; wrap.classList.add('is-swap');
  };

  return (
    <div ref={ref} className="contents">
      {packs.map((p, i) => (
        <button key={p.name} type="button" className={`hb-side hb-side--${i + 1}`} data-name={p.name} aria-label={`Show ${p.name}`} onClick={swap}>
          <img data-src={p.src} data-srcset={p.srcSet} sizes="(max-width: 900px) 160px, 260px" width={900} height={Math.round((900 * 1511) / 990)} alt={p.alt} decoding="async" />
        </button>
      ))}
    </div>
  );
}
