'use client';
import { useEffect, useRef, useState } from 'react';
import { url } from '@/lib/helpers';

export type Fix = { before: string; title: string; line: string; img: string; alt: string };

const Badges = ({ k }: { k: number }) => (
  <>
    <span key={`x${k}`} aria-hidden="true" className="pf-badge absolute top-[6%] left-[6%] grid size-[clamp(36px,4.2vw,52px)] place-items-center rounded-full bg-[#d6402f] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,.7)]">
      <svg viewBox="0 0 24 24" className="size-[55%]"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
    </span>
    <span key={`t${k}`} aria-hidden="true" className="pf-badge pf-badge--2 absolute top-[6%] right-[6%] grid size-[clamp(36px,4.2vw,52px)] place-items-center rounded-full bg-[#22a447] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,.7)]">
      <svg viewBox="0 0 24 24" className="size-[55%]"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
    <span className="absolute bottom-[5%] left-[5%] rounded-full bg-cocoa-2/80 px-3 py-1.5 text-[.78rem] font-bold text-paper/85 backdrop-blur-sm max-sm:text-[.68rem]">Usual shake</span>
    <span className="absolute right-[5%] bottom-[5%] flex items-center gap-2 rounded-full bg-caramel-2 py-1 pr-3 pl-1 text-[.78rem] font-extrabold text-cocoa-2 max-sm:text-[.68rem]"><img src={url('assets/img/logo-160.webp')} width={28} height={28} alt="" className="size-7 rounded-full bg-cream max-sm:size-6" />Made with AE Foods</span>
  </>
);

const Photo = ({ f, eager }: { f: Fix; eager?: boolean }) => (
  <img
    src={`${f.img}-896.webp`}
    srcSet={`${f.img}-448.webp 448w, ${f.img}-896.webp 896w`}
    sizes="(max-width: 768px) 84vw, 520px"
    width={896}
    height={1120}
    alt={f.alt}
    loading={eager ? undefined : 'lazy'}
    decoding="async"
    className="absolute inset-0 size-full object-cover"
  />
);

/**
 * Four before/after glasses. Desktop: one photo card that switches as each problem
 * scrolls past the middle of the screen (or on hover/tap). Phone: a swipe row of cards.
 */
export default function ProblemsFixed({ fixes }: { fixes: Fix[] }) {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dot, setDot] = useState(0);

  // desktop: the row nearest the middle of the screen is the active one
  useEffect(() => {
    const ol = list.current;
    if (!ol || !matchMedia('(min-width: 769px)').matches) return;
    const rows = [...ol.children] as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setOn(rows.indexOf(e.target as HTMLElement)); }),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  // phone: keep the dots in step with the swipe
  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const w = (t.firstElementChild as HTMLElement | null)?.offsetWidth || 1;
    setDot(Math.round(t.scrollLeft / (w + 14)));
  };
  const goTo = (i: number) => {
    const t = track.current;
    const c = t?.children[i] as HTMLElement | undefined;
    if (t && c) t.scrollTo({ left: c.offsetLeft - t.offsetLeft, behavior: 'smooth' });
  };

  return (
    <>
      {/* desktop */}
      <div className="grid grid-cols-[minmax(0,.95fr)_1.05fr] items-center gap-[clamp(30px,5vw,80px)] max-md:hidden">
        <div>
          <div className="relative mx-auto aspect-[4/5] w-[min(100%,calc((100svh-190px)*.8),460px)] overflow-hidden rounded-xl bg-cocoa-2 shadow-[0_40px_80px_-36px_rgba(0,0,0,.75)]">
            {fixes.map((f, i) => (
              <div key={f.img} aria-hidden={i !== on} className={`absolute inset-0 transition-[opacity,scale] duration-500 ease-brand ${i === on ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'}`}>
                <Photo f={f} eager={i === 0} />
              </div>
            ))}
            <Badges k={on} />
          </div>
        </div>
        <ol ref={list} className="grid gap-3">
          {fixes.map((f, i) => (
            <li key={f.title}>
              <button
                type="button"
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                onClick={() => setOn(i)}
                aria-pressed={i === on}
                className={`grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-[18px] rounded-[22px] border px-[22px] py-[22px] text-left transition-[background-color,border-color,opacity,translate] duration-500 ease-brand ${i === on ? 'translate-x-2 border-caramel-2/50 bg-paper/9 opacity-100' : 'border-paper/10 bg-paper/4 opacity-55 hover:opacity-85'}`}
              >
                <span className="min-w-[2ch] font-display text-[2.4rem] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-caramel-2)]">0{i + 1}</span>
                <span className="min-w-0">
                  <span className="mb-1 block text-[.86rem] text-[rgba(247,239,230,.5)]"><s className="decoration-[rgba(227,120,100,.85)] decoration-2">{f.before}</s></span>
                  <span className="block font-display text-[clamp(1.45rem,2vw,1.9rem)] leading-none text-cream uppercase">{f.title}</span>
                  <span className="mt-1.5 block text-[.95rem] font-semibold text-[rgba(247,239,230,.72)]">{f.line}</span>
                </span>
                <span className={`grid size-[38px] place-items-center rounded-full transition-colors duration-500 ${i === on ? 'bg-[#22a447] text-white' : 'bg-paper/10 text-paper/50'}`}>
                  <svg viewBox="0 0 24 24" className="size-[18px]"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* phone */}
      <div className="md:hidden">
        <div ref={track} onScroll={onScroll} className="-mx-[var(--gutter,20px)] flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-[var(--gutter,20px)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {fixes.map((f, i) => (
            <article key={f.title} className="w-[84vw] max-w-[360px] shrink-0 snap-center">
              <div className={`relative aspect-[4/5] overflow-hidden rounded-xl bg-cocoa-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,.75)] ${dot === i ? 'pf-live' : ''}`}>
                <Photo f={f} eager={i === 0} />
                <Badges k={dot === i ? 1 : 0} />
              </div>
              <div className="mt-4 px-1">
                <p className="mb-1! text-[.82rem] text-[rgba(247,239,230,.5)]"><span className="mr-2 font-display text-caramel-2">0{i + 1}</span><s className="decoration-[rgba(227,120,100,.85)] decoration-2">{f.before}</s></p>
                <h3 className="text-[1.5rem] leading-none text-cream uppercase">{f.title}</h3>
                <p className="mt-1.5 text-[.95rem] font-semibold text-[rgba(247,239,230,.72)]">{f.line}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 flex justify-center gap-2">
          {fixes.map((f, i) => (
            <button key={f.title} type="button" aria-label={`Show ${f.title}`} onClick={() => goTo(i)} className={`h-2 rounded-full transition-[width,background-color] duration-300 ${dot === i ? 'w-6 bg-caramel-2' : 'w-2 bg-paper/30'}`} />
          ))}
        </div>
      </div>
    </>
  );
}
