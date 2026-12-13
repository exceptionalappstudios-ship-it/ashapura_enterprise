'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '@/lib/helpers';
import { kickerLight } from '../brand';
import { onPageLoad, prefersReduced, useScrollFrame } from '../hooks';

const STEPS: [string, string][] = [
  ['Ice & chilled milk', 'Drop a few ice cubes into a tall glass and pour in cold milk.'],
  ['Add the premix', 'Add AE Foods Coffee Frappe premix straight on top.'],
  ['Blend & enjoy', 'Blend till it’s thick and frothy. Your cold coffee is ready.'],
];
const LABELS = ['Add ice', 'Pour milk', 'Add Coffee Frappe premix', 'Blend'];
const LABEL_POS = ['left-[2%] top-[18%]', 'right-0 top-[40%]', '-left-[4%] bottom-[34%]', 'right-[4%] bottom-[30%]'];
// drifting dust in the spotlight
const DUST = Array.from({ length: 26 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 53) % 100, t: 6 + (i % 5) * 2, dl: -(i % 7), sz: 2 + (i % 4) }));

/**
 * "Three steps. Zero fuss." The section is pinned while you scroll, and the scroll
 * scrubs a Cold Coco film drawn frame by frame on a canvas (frames in assets/img/coco/{d,m}).
 */
export default function HowItWorks({ frames, base, poster, pack }: { frames: number; base: string; poster: string; pack: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const packEl = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [beat, setBeat] = useState(-1);
  const [packOn, setPackOn] = useState(false);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const st = useRef({ target: 0, cur: 0, drawn: -1, raf: 0, imgs: [] as (HTMLImageElement & { ok?: boolean })[], kick: () => {} });

  // Canvas frame player
  useEffect(() => {
    const c = canvas.current; const fl = film.current;
    if (!c || !fl || !frames || prefersReduced()) return;
    const ctx = c.getContext('2d')!;
    const s = st.current;
    const set = innerWidth <= 900 ? 'm' : 'd';
    const src = (i: number) => `${base}${set}/${String(i + 1).padStart(4, '0')}.webp`;
    const size = () => {
      const r = c.getBoundingClientRect(); const d = Math.min(2, devicePixelRatio || 1);
      c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); s.drawn = -1;
    };
    const nearest = (i: number) => {
      for (let k = 0; k < frames; k++) {
        if (s.imgs[i - k]?.ok) return i - k;
        if (s.imgs[i + k]?.ok) return i + k;
      }
      return -1;
    };
    const draw = (i: number) => {
      const j = nearest(i); if (j < 0 || j === s.drawn) return;
      const im = s.imgs[j]; const cw = c.width; const ch = c.height;
      const k = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      const w = im.naturalWidth * k; const h = im.naturalHeight * k;
      ctx.drawImage(im, (cw - w) / 2, (ch - h) * 0.62, w, h);
      s.drawn = j;
      setReady(true);
    };
    const tick = () => {
      s.cur += (s.target - s.cur) * 0.1;
      if (Math.abs(s.target - s.cur) < 0.0005) s.cur = s.target;
      draw(Math.round(s.cur * (frames - 1)));
      s.raf = s.cur !== s.target ? requestAnimationFrame(tick) : 0;
    };
    s.kick = () => { if (!s.raf) s.raf = requestAnimationFrame(tick); };
    // load coarse to fine so the whole film can be scrubbed early
    const order: number[] = []; const seen = new Set<number>();
    [16, 8, 4, 2, 1].forEach((stp) => { for (let i = 0; i < frames; i += stp) if (!seen.has(i)) { seen.add(i); order.push(i); } });
    if (!seen.has(frames - 1)) order.splice(1, 0, frames - 1);
    let started = false; let io: IntersectionObserver | undefined;
    const load = () => {
      if (started) return; started = true;
      let q = 0; let active = 0;
      const next = () => {
        while (active < 6 && q < order.length) {
          const i = order[q++]; const im = new Image() as HTMLImageElement & { ok?: boolean }; active++;
          im.decoding = 'async';
          im.onload = () => { im.ok = true; active--; s.drawn = -1; draw(Math.round(s.cur * (frames - 1))); next(); };
          im.onerror = () => { active--; next(); };
          im.src = src(i); s.imgs[i] = im;
        }
      };
      next();
    };
    // wait for the page to finish loading so these frames never slow the first screen
    const cancel = onPageLoad(() => {
      io = new IntersectionObserver(([en]) => { if (en.isIntersecting) load(); }, { rootMargin: '60% 0px' });
      io.observe(fl);
    });
    size();
    const onResize = () => { size(); draw(Math.round(s.cur * (frames - 1))); };
    addEventListener('resize', onResize);
    return () => { cancel(); io?.disconnect(); removeEventListener('resize', onResize); cancelAnimationFrame(s.raf); };
  }, [frames, base]);

  // Scroll position drives the film, steps, labels and the premix pack
  useScrollFrame(() => {
    const el = section.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    bar.current?.style.setProperty('--p', p.toFixed(3));
    const s = st.current;
    s.target = Math.min(1, p / 0.9); // last 10% of the scroll holds the finished glass
    const f = s.target;
    // film beats (clips 5s, 5s, 5s, 6s): ice, milk, premix, blend
    setStep(f < 0.476 ? 0 : f < 0.714 ? 1 : 2);
    setBeat(f >= 0.995 ? 4 : f < 0.238 ? 0 : f < 0.476 ? 1 : f < 0.714 ? 2 : 3);
    // pack enters big over the glass, then zooms out and settles in the corner
    setPackOn(f > 0.44 && f < 0.71);
    const k = Math.min(1, Math.max(0, (f - 0.44) / 0.14));
    packEl.current?.style.setProperty('--pk', (1 - Math.pow(1 - k, 3)).toFixed(3));
    setDone(f >= 0.995);
    s.kick();
  });

  return (
    <section
      ref={section}
      id="how-it-works"
      className="relative h-[640vh] bg-cocoa-2 text-paper max-md:h-[560vh] max-md:after:block max-md:after:h-10 max-md:after:bg-cocoa-2 max-md:after:content-[''] motion-reduce:h-auto"
    >
      <div
        className={
          'sticky top-0 grid h-screen h-svh items-center overflow-hidden max-md:block max-md:pt-[calc(var(--nav-h)-18px)] max-md:pb-[22px] ' +
          "before:absolute before:inset-0 before:bg-[radial-gradient(40%_45%_at_70%_62%,rgba(197,138,80,.35),transparent_70%),radial-gradient(70%_50%_at_70%_100%,rgba(118,80,59,.5),transparent_70%)] before:content-[''] " +
          'motion-reduce:relative motion-reduce:h-auto motion-reduce:py-20'
        }
      >
        <div
          aria-hidden="true"
          className="absolute -top-[10%] left-[70%] h-[120%] w-[70vmin] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_160deg,rgba(255,214,160,.28)_172deg,rgba(255,224,180,.38)_180deg,rgba(255,214,160,.28)_188deg,transparent_200deg)] mix-blend-screen blur-[10px] max-md:left-1/2"
        />
        <div aria-hidden="true">
          {DUST.map((d, i) => (
            <span
              key={i}
              className="absolute size-(--sz) animate-[dust_var(--t)_linear_var(--dl)_infinite] rounded-full bg-[#d9a271] opacity-50 blur-[.5px]"
              style={{ left: `${d.x}%`, top: `${d.y}%`, '--t': `${d.t}s`, '--dl': `${d.dl}s`, '--sz': `${d.sz}px` } as React.CSSProperties}
            />
          ))}
        </div>
        <div className="wrap relative grid grid-cols-2 items-center gap-10 max-md:flex max-md:h-full max-md:flex-col max-md:items-stretch max-md:gap-1.5">
          <div className="max-md:flex-none">
            <p className={cx(kickerLight, 'max-md:mb-1')}>How it works</p>
            <h2 className="text-[clamp(2.3rem,5vw,4.2rem)] text-paper max-md:mb-0 max-md:text-[clamp(1.9rem,8.5vw,2.6rem)] [&_em]:text-caramel-2">
              Three steps.<br /><em>Zero fuss.</em>
            </h2>
            <ol className="mt-[34px] grid gap-1.5 max-md:mt-1.5">
              {STEPS.map(([t, d], i) => (
                <li
                  key={t}
                  className={cx(
                    'flex gap-[18px] rounded-md px-5 py-[18px] transition-[opacity,background-color,translate] duration-500 ease-brand max-md:gap-3.5 max-md:px-3 max-md:py-[7px] motion-reduce:opacity-100',
                    i === step ? 'translate-x-2 bg-[rgba(247,235,221,.06)] opacity-100' : 'opacity-38',
                  )}
                >
                  <span className="min-w-[2ch] pt-0.5 font-display text-[1.1rem] text-caramel-2">0{i + 1}</span>
                  <div>
                    <h3 className="mb-1 text-[1.5rem] max-md:m-0 max-md:text-[1.3rem]">{t}</h3>
                    <p className={cx('text-[.98rem] text-[rgba(247,235,221,.7)] max-md:mt-0.5 max-md:mb-0 max-md:text-[.92rem] max-md:leading-[1.4]', i !== step && 'max-md:hidden')}>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div aria-hidden="true" className="mt-[22px] h-[3px] w-full max-w-[420px] overflow-hidden rounded-[3px] bg-[rgba(247,235,221,.12)] max-md:mt-3">
              <span ref={bar} className="block h-full w-full origin-left scale-x-(--p,0) bg-caramel" />
            </div>
          </div>
          <div aria-hidden="true" className="relative grid h-[min(76vh,640px)] place-items-center max-md:order-first max-md:h-auto! max-md:min-h-0 max-md:w-full max-md:flex-[1_1_auto]">
            <div
              ref={film}
              className={cx(
                'absolute -inset-x-[4%] -inset-y-[6%] [mask-image:radial-gradient(closest-side_at_50%_54%,#000_58%,transparent_100%)] max-md:-inset-x-[6%] max-md:-inset-y-[4%]',
                "after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(105deg,transparent_38%,rgba(255,236,210,.16)_47%,transparent_56%)] after:bg-size-[260%_100%] after:transition-opacity after:duration-800 after:ease-brand after:content-['']",
                done ? 'after:animate-glass-sheen after:opacity-100 motion-reduce:after:animate-none' : 'after:opacity-0',
              )}
            >
              <img className={cx('absolute inset-0 size-full object-cover object-[50%_62%]', ready && 'opacity-0')} src={poster} alt="" width={720} height={960} loading="lazy" decoding="async" />
              <canvas
                ref={canvas}
                className={cx(
                  'absolute inset-0 size-full origin-[50%_70%] transition-opacity duration-600 ease-brand motion-reduce:hidden',
                  ready ? 'opacity-100' : 'opacity-0',
                  done && 'animate-glass-breathe motion-reduce:animate-none',
                )}
              />
            </div>
            <div
              ref={packEl}
              className={cx(
                'how-pack pointer-events-none absolute top-[6%] right-[2%] z-3 aspect-[990/1511] w-[clamp(110px,28%,190px)] origin-center transition-opacity duration-[450ms] ease-brand max-md:top-[4%] max-md:right-[3%] max-md:w-[32%]',
                packOn ? 'opacity-100' : 'opacity-0',
              )}
            >
              {pack}
            </div>
            <div className="pointer-events-none absolute inset-0">
              {LABELS.map((t, i) => (
                <span
                  key={t}
                  className={cx(
                    'absolute rounded-full border border-[rgba(247,235,221,.25)] bg-[rgba(247,235,221,.1)] px-[18px] py-2.5 text-[.92rem] font-bold backdrop-blur-[10px] [transition:opacity_.5s_var(--ease-brand),translate_.6s_var(--ease-brand),scale_.6s_var(--ease-brand)] max-md:px-3 max-md:py-[7px] max-md:text-[.8rem]',
                    LABEL_POS[i],
                    i === beat ? 'opacity-100' : 'translate-y-[14px] scale-95 opacity-0',
                  )}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
