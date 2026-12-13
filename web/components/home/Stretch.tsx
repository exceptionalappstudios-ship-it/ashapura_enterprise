'use client';
import { useRef } from 'react';
import { useScrollFrame } from '../hooks';
import { cx } from '@/lib/helpers';

const STRETCH: [string, string, string][] = [
  ['Ta', 'a', 'sty'],
  ['Thi', 'i', 'ck'],
  ['Cre', 'e', 'amy'],
  ['Qui', 'i', 'ck'],
];

/** Big curvy words whose vowels stretch as you scroll past */
export default function Stretch() {
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const vowels = useRef<(HTMLSpanElement | null)[]>([]);

  useScrollFrame(() => {
    const vh = innerHeight;
    rows.current.forEach((row, i) => {
      const v = vowels.current[i];
      if (!row || !v) return;
      const r = row.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const n = 1 + Math.round(Math.sin(p * Math.PI) * (innerWidth < 700 ? 2 : 5));
      const t = STRETCH[i][1].repeat(n);
      if (v.textContent !== t) v.textContent = t;
      row.style.setProperty('--x', `${((i % 2 ? 1 : -1) * (p - 0.5) * 8).toFixed(2)}vw`);
    });
  });

  return (
    <section aria-label="Why people love it" className="overflow-hidden bg-paper py-[clamp(70px,9vw,130px)] max-md:pt-[34px] max-md:pb-[44px]">
      {STRETCH.map(([a, v, b], i) => (
        <div
          key={a + b}
          ref={(el) => { rows.current[i] = el; }}
          className={cx(
            'flex items-baseline justify-between gap-[30px] border-b border-line px-(--gutter) py-1 first:border-t',
            'max-md:flex-col max-md:gap-0 max-md:px-4 max-md:py-1.5',
            i % 2 === 1 ? 'flex-row-reverse max-md:items-end' : 'max-md:items-start',
          )}
        >
          <p
            className="m-0 translate-x-[var(--x,0px)] py-[.06em] font-curvy text-[clamp(3rem,8vw,7.4rem)] leading-[1.1] font-normal tracking-[-.01em] whitespace-nowrap text-cocoa will-change-transform max-md:text-[clamp(3.2rem,15vw,5.2rem)] max-md:leading-[1.12] motion-reduce:translate-x-0"
            aria-label={a + v + b}
          >
            <span aria-hidden="true">
              {a}
              <span className="text-caramel" ref={(el) => { vowels.current[i] = el; }}>{v.repeat(3)}</span>
              {b}.
            </span>
          </p>
        </div>
      ))}
    </section>
  );
}
