'use client';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '@/lib/helpers';
import { Icon, btn } from '../brand';
import { prefersReduced } from '../hooks';

export type WheelItem = {
  name: string; short: string; serve: string; tagline: string; href: string; meta: ReactNode;
  orderHref: string; trialHref: string; bg: string; ink: string; acc: string; duo: ReactNode;
};

/** "Pick your favourite": one premix at a time on a turning wheel */
export default function FlavourWheel({ items, head }: { items: WheelItem[]; head: ReactNode }) {
  const n = items.length;
  const [cur, setCur] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const touchX = useRef<number | null>(null);

  const go = useCallback((k: number) => setCur(((k % n) + n) % n), [n]);
  const restart = useCallback(() => {
    clearInterval(timer.current);
    if (!prefersReduced()) timer.current = setInterval(() => { if (!document.hidden) setCur((c) => (c + 1) % n); }, 5200);
  }, [n]);
  useEffect(() => { restart(); return () => clearInterval(timer.current); }, [restart]);
  const pick = (k: number) => { go(k); restart(); };

  const f = items[cur];
  const dist = (i: number) => { let d = (i - cur + n) % n; if (d > n / 2) d -= n; return d; };
  // initial positions match the server render (cur = 0)

  return (
    <section
      id="flavours"
      className="fw relative isolate overflow-hidden bg-(--fbg) pt-[clamp(70px,8vw,110px)] pb-[clamp(60px,7vw,90px)] text-(--fink) transition-[background-color,color] duration-900 ease-brand"
      style={{ '--fbg': f.bg, '--fink': f.ink, '--facc': f.acc } as React.CSSProperties}
      onMouseEnter={() => clearInterval(timer.current)}
      onMouseLeave={restart}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current; touchX.current = null;
        if (Math.abs(dx) > 40) pick(cur + (dx < 0 ? 1 : -1));
      }}
    >
      {head}
      <div className="relative mt-[clamp(50px,5vw,72px)] h-[clamp(400px,36vw,500px)] perspective-[1400px] max-md:mt-14 max-fw:h-[380px]">
        <div
          aria-hidden="true"
          className="absolute top-[52%] left-1/2 z-0 aspect-square w-[min(520px,82vw)] -translate-1/2 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,.5),rgba(255,255,255,.12)_60%,rgba(255,255,255,0)_72%)] max-fw:w-[92vw] after:absolute after:inset-[14%] after:rounded-full after:bg-[color-mix(in_srgb,var(--fink)_12%,var(--fbg))] after:transition-colors after:duration-900 after:ease-brand after:content-['']"
        >
          <svg viewBox="0 0 600 600" className="absolute inset-0 size-full animate-fw-spin motion-reduce:animate-none">
            <defs><path id="fw-ring" d="M300,300 m-252,0 a252,252 0 1,1 504,0 a252,252 0 1,1 -504,0" /></defs>
            <text className="fw-ringtext"><textPath href="#fw-ring" textLength="1570" lengthAdjust="spacing">{`${f.name} ✦ `.repeat(3)}</textPath></text>
          </svg>
        </div>
        <ul className="absolute inset-0 z-2" aria-live="polite">
          {items.map((it, i) => {
            const d = dist(i);
            return (
              <li
                key={it.name}
                data-active={d === 0 ? '' : undefined}
                style={{ '--d': d } as React.CSSProperties}
                className={cx(
                  'group/fw fw-item absolute top-1/2 left-1/2 w-(--W) opacity-(--o,.9) saturate-85',
                  '[transition:transform_1s_var(--ease-wheel),opacity_.8s_var(--ease-brand),filter_.8s] motion-reduce:transition-none',
                  d === 0 && 'z-3 filter-none [--s:1]',
                  Math.abs(d) > 1 && 'pointer-events-none [--o:0]',
                )}
              >
                <button
                  type="button"
                  className="block w-full cursor-pointer transform-3d"
                  aria-label={`Show ${it.name}`}
                  onClick={() => { if (i === cur) location.href = it.href; else pick(i); }}
                >
                  {it.duo}
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={() => pick(cur - 1)} aria-label="Previous flavour" className={cx(arrow, 'left-[clamp(14px,4vw,60px)] [transform:translateY(-50%)_scaleX(-1)]')}>
          <Icon name="arrow" className="size-[22px]" />
        </button>
        <button type="button" onClick={() => pick(cur + 1)} aria-label="Next flavour" className={cx(arrow, 'right-[clamp(14px,4vw,60px)] [transform:translateY(-50%)]')}>
          <Icon name="arrow" className="size-[22px]" />
        </button>
      </div>
      <div className="wrap relative z-3 mt-7 grid justify-items-center text-center">
        {items.map((it, i) => (
          <div
            key={it.name}
            aria-hidden={i !== cur}
            className={cx(
              'grid justify-items-center [grid-area:1/1] [transition:opacity_.5s_var(--ease-brand),translate_.6s_var(--ease-brand)]',
              i === cur ? 'pointer-events-auto opacity-100 delay-250' : 'pointer-events-none translate-y-4 opacity-0',
            )}
          >
            <p className="mb-2 text-[.8rem] font-extrabold tracking-[.16em] uppercase opacity-70">{it.serve}</p>
            <h3 className="mb-2.5 text-[clamp(2.6rem,5vw,4.2rem)] leading-[.95] uppercase"><a href={it.href}>{it.name}</a></h3>
            <p className="m-0 max-w-[40ch] text-[1.1rem] font-semibold">{it.tagline}</p>
            <p className="mt-1.5 mb-0 text-[.95rem] opacity-75">{it.meta}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 max-fw:w-full max-fw:flex-col">
              <a
                data-btn
                href={it.orderHref}
                target="_blank"
                rel="noopener"
                data-track="order_whatsapp"
                data-track-item={it.name}
                tabIndex={i === cur ? undefined : -1}
                className={btn('ink', 'lg', 'bg-(--fink)! text-(--fbg)! max-fw:w-full')}
              >
                Order now
              </a>
              <a
                data-btn
                href={it.trialHref}
                target="_blank"
                rel="noopener"
                data-track="sample_whatsapp"
                tabIndex={i === cur ? undefined : -1}
                className={btn('line', 'lg', 'text-(--fink)! hover:border-(--fink)! hover:bg-(--fink)! hover:text-(--fbg)! max-fw:w-full')}
              >
                Order trial pack at just ₹79
              </a>
            </div>
          </div>
        ))}
        <div className="mt-[30px] flex gap-2.5 [grid-area:2/1]" role="tablist" aria-label="Flavours">
          {items.map((it, i) => (
            <button
              key={it.name}
              type="button"
              role="tab"
              aria-selected={i === cur}
              aria-label={it.short}
              onClick={() => pick(i)}
              className={cx('h-3 rounded-full border-[1.5px] border-(--fink) p-0 transition-[width,background-color] duration-400 ease-brand', i === cur ? 'w-[34px] bg-(--fink)' : 'w-3 bg-transparent')}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const arrow =
  'absolute top-1/2 z-4 grid size-14 place-items-center rounded-full border-[1.5px] border-current bg-white/25 text-(--fink) backdrop-blur-[8px] transition-colors duration-300 hover:bg-(--fink) hover:text-(--fbg) max-fw:hidden';
