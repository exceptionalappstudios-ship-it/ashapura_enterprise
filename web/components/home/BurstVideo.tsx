'use client';
import { useEffect, useRef } from 'react';
import { prefersReduced } from '../hooks';

/**
 * Short chocolate splash that plays once behind the hero pack, then holds its last frame.
 * The video is in the HTML with autoplay, so it starts without waiting for JavaScript
 * (this keeps mobile LCP low). JS only adds the little "pop" on the pack once it plays.
 */
export default function BurstVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (prefersReduced()) { v.pause(); return; }
    const section = v.closest('[data-hb]');
    const pop = () => section?.setAttribute('data-burst', '');
    if (!v.paused && v.currentTime > 0) pop();
    else v.addEventListener('playing', pop, { once: true });
    // iOS may block autoplay until the first touch or scroll
    const retry = () => { if (v.paused && !v.ended) v.play().catch(() => {}); };
    addEventListener('touchstart', retry, { passive: true, once: true });
    addEventListener('scroll', retry, { passive: true, once: true });
    return () => { v.removeEventListener('playing', pop); removeEventListener('touchstart', retry); removeEventListener('scroll', retry); };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      className="bg-video pointer-events-none absolute top-1/2 left-1/2 aspect-[3/4] h-[118%] -translate-1/2 object-cover [mask-image:radial-gradient(closest-side,#000_62%,transparent_100%)] max-md:h-[128%] motion-reduce:hidden"
      autoPlay
      muted
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      {...{ 'webkit-playsinline': '' }}
    />
  );
}
