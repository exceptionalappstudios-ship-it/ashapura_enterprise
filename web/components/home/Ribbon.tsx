'use client';
import { useEffect, useRef } from 'react';
import { prefersReduced } from '../hooks';

const WORDS = 'Taaasty ✦ Thiiick ✦ Creeeamy ✦ Ready in minutes ✦ Just add milk ✦ ';

/** Caramel ribbon with text that flows along a wavy path */
export default function Ribbon({ words = WORDS }: { words?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const tp = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    if (prefersReduced() || !svg.current || !tp.current) return;
    let last = performance.now(); let visible = true; let offset = 0; let raf = 0;
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(svg.current);
    const loop = (t: number) => {
      const dt = t - last; last = t;
      if (visible) { offset = (offset - dt * 0.004) % 50; tp.current?.setAttribute('startOffset', `${offset}%`); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <section
      aria-label="Highlights"
      className="pointer-events-none relative z-4 -mt-[70px] -mb-[60px] overflow-x-clip bg-[linear-gradient(180deg,var(--color-cocoa-2)_0_50%,var(--color-paper)_50%_100%)] max-md:my-0 max-md:py-1.5"
    >
      <svg ref={svg} className="h-[clamp(130px,15vw,220px)] w-full overflow-visible max-md:h-[120px]" viewBox="0 0 1600 220" preserveAspectRatio="none" aria-hidden="true">
        <path id="ribbon-path" d="M-200 150 C 100 40, 350 40, 600 120 S 1100 210, 1300 100 S 1650 40, 1900 110" fill="none" />
        <use href="#ribbon-path" className="ribbon-band" />
        <text className="ribbon-text">
          <textPath ref={tp} href="#ribbon-path" startOffset="0">{words.repeat(4).trim()}</textPath>
        </text>
      </svg>
    </section>
  );
}
