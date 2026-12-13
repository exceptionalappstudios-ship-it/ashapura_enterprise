'use client';
import { useEffect, useRef, useState } from 'react';
import { onPageLoad, prefersReduced } from '../hooks';

/** Short chocolate splash that plays once behind the hero pack, then holds its last frame. */
export default function BurstVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || prefersReduced()) return;
    const section = v.closest('[data-hb]');
    const onPlaying = () => { setOn(true); section?.setAttribute('data-burst', ''); };
    v.addEventListener('playing', onPlaying, { once: true });
    // start right after first paint so the pack and text appear first
    const cancel = onPageLoad(() => {
      v.muted = true; v.playsInline = true; v.src = src; v.preload = 'auto';
      v.play()?.catch(() => {});
    }, 150);
    // iOS may block autoplay until the first touch or scroll
    const retry = () => { if (v.paused && !v.ended && v.src) v.play().catch(() => {}); };
    addEventListener('touchstart', retry, { passive: true, once: true });
    addEventListener('scroll', retry, { passive: true, once: true });
    return () => { cancel(); v.removeEventListener('playing', onPlaying); removeEventListener('touchstart', retry); removeEventListener('scroll', retry); };
  }, [src]);

  return (
    <video
      ref={ref}
      className={
        'pointer-events-none absolute top-1/2 left-1/2 aspect-[3/4] h-[118%] -translate-1/2 object-cover transition-opacity duration-[350ms] ease-[ease] ' +
        '[mask-image:radial-gradient(closest-side,#000_62%,transparent_100%)] max-md:h-[128%] motion-reduce:hidden ' +
        (on ? 'opacity-100' : 'opacity-0')
      }
      muted
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      // webkit-playsinline for older iOS
      {...{ 'webkit-playsinline': '' }}
    />
  );
}
