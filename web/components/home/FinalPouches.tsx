'use client';
import { useRef, type ReactNode } from 'react';
import { useScrollFrame } from '../hooks';

const POS = ['left-[4%] top-[10%] [--rot:-16deg]', 'right-[5%] top-[8%] [--rot:14deg]', 'left-[9%] bottom-[6%] [--rot:10deg]', 'right-[9%] bottom-[4%] [--rot:-12deg]', 'left-[-1%] top-[42%] [--rot:7deg] max-md:hidden', 'right-[-1%] top-[40%] [--rot:-8deg] max-md:hidden'];

/** Pouches around the final call to action drift at different speeds as you scroll */
export default function FinalPouches({ pouches }: { pouches: ReactNode[] }) {
  const root = useRef<HTMLDivElement>(null);
  useScrollFrame(() => {
    const el = root.current; if (!el) return;
    const r = el.getBoundingClientRect(); const vh = innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    const p = (vh - r.top) / (vh + r.height) - 0.5;
    [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--sy', (p * (i % 2 ? 120 : 200)).toFixed(1)));
  });
  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {pouches.map((p, i) => (
        <div
          key={i}
          className={`absolute w-[clamp(90px,13vw,190px)] opacity-90 [transform:translateY(calc(var(--sy,0)*-1px))_rotate(var(--rot))] max-md:w-[70px] max-md:opacity-55 ${POS[i]}`}
        >
          {p}
        </div>
      ))}
    </div>
  );
}
