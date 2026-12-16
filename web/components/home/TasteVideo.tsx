'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Background loop for the taste banner. The still photo shows first; the video fades in
 * only once it is really playing (iOS Low Power Mode keeps the still).
 */
export default function TasteVideo({ src, srcMobile, loop = true, className }: { src: string; srcMobile?: string; loop?: boolean; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current; if (!v) return;
    let visible = false; let loaded = false;
    const kick = () => {
      if (!loaded) { v.src = srcMobile && matchMedia('(max-width: 768px)').matches ? srcMobile : src; v.preload = 'auto'; loaded = true; }
      v.muted = true; v.defaultMuted = true; v.playsInline = true; v.controls = false;
      v.play()?.catch(() => {});
    };
    const onPlaying = () => setPlaying(true);
    const onPause = () => { if (!v.ended && !document.hidden && visible) kick(); };
    v.addEventListener('playing', onPlaying);
    v.addEventListener('pause', onPause);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }, { rootMargin: '600px 0px' });
    io.observe(v);
    const once = () => { if (visible) kick(); };
    const evs = ['touchstart', 'scroll', 'click'] as const;
    evs.forEach((ev) => addEventListener(ev, once, { passive: true, once: true }));
    return () => { io.disconnect(); v.removeEventListener('playing', onPlaying); v.removeEventListener('pause', onPause); evs.forEach((ev) => removeEventListener(ev, once)); };
  }, [src, srcMobile]);

  return (
    <video
      ref={ref}
      className={`${className} bg-video pointer-events-none transition-opacity duration-500 ease-[ease] ${playing ? 'opacity-100' : 'opacity-0'}`}
      autoPlay
      muted
      loop={loop}
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      {...{ 'webkit-playsinline': '' }}
    />
  );
}
