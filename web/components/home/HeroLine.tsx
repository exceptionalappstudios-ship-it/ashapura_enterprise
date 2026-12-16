'use client';
import { useEffect, useRef } from 'react';
import { prefersReduced } from '../hooks';

type Pack = { slug: string; href: string; src: string; srcSet: string; alt: string; eager?: boolean };

/**
 * Four packs in one line. Cold Coco paints first; once the other three have loaded,
 * a short powder blast plays behind them and they rise from behind into the line.
 */
export default function HeroLine({ packs, video }: { packs: Pack[]; video: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const box = ref.current;
    const v = vid.current;
    const hb = box?.closest('[data-hb]');
    if (!box || !hb) return;
    const lazy = [...box.querySelectorAll<HTMLImageElement>('img[data-src]')];
    let lined = false;
    const timers: number[] = [];
    const line = () => { if (!lined) { lined = true; hb.classList.add('is-line'); } };
    const blast = () => {
      if (prefersReduced() || !v) return line();
      v.src = video;
      v.addEventListener('playing', () => { v.classList.add('is-on'); timers.push(window.setTimeout(line, 120)); }, { once: true });
      v.addEventListener('error', line, { once: true });
      v.play().catch(line);
      timers.push(window.setTimeout(line, 2500));
    };
    const start = () => {
      let left = lazy.length;
      if (!left) return blast();
      const done = () => { if (--left === 0) blast(); };
      lazy.forEach((im) => {
        im.addEventListener('load', done, { once: true });
        im.addEventListener('error', done, { once: true });
        im.srcset = im.dataset.srcset || ''; im.src = im.dataset.src || '';
      });
    };
    if (document.readyState === 'complete') timers.push(window.setTimeout(start, 150));
    else addEventListener('load', () => timers.push(window.setTimeout(start, 150)), { once: true });
    const retry = () => { if (v && v.paused && !v.ended && v.src) v.play().catch(() => {}); };
    addEventListener('touchstart', retry, { passive: true, once: true });
    addEventListener('scroll', retry, { passive: true, once: true });
    return () => { timers.forEach(clearTimeout); removeEventListener('touchstart', retry); removeEventListener('scroll', retry); };
  }, [video]);

  return (
    <>
      <video ref={vid} className="hb__burst bg-video" muted playsInline disablePictureInPicture disableRemotePlayback preload="none" aria-hidden="true" tabIndex={-1} {...{ 'webkit-playsinline': '' }} />
      <div ref={ref} className="hb__row">
        {packs.map((p, i) => (
          <a key={p.slug} href={p.href} className={`hb__p hb__p--${i}`}>
            {p.eager ? (
              <img src={p.src} srcSet={p.srcSet} sizes="(max-width: 900px) 120px, 210px" width={900} height={Math.round((900 * 1511) / 990)} alt={p.alt} fetchPriority="high" decoding="async" />
            ) : (
              <img data-src={p.src} data-srcset={p.srcSet} sizes="(max-width: 900px) 120px, 210px" width={900} height={Math.round((900 * 1511) / 990)} alt={p.alt} decoding="async" />
            )}
          </a>
        ))}
      </div>
    </>
  );
}
