'use client';
import { useRef, type MouseEvent, type ReactNode } from 'react';
import { prefersReduced } from '../hooks';
import { Icon } from '../brand';

/** FAQ accordion: one open at a time, with a smooth height animation */
export default function FaqList({ items }: { items: { q: string; a: ReactNode }[] }) {
  const list = useRef<HTMLDivElement>(null);

  const toggle = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced()) return;
    e.preventDefault();
    const d = (e.currentTarget as HTMLElement).parentElement as HTMLDetailsElement;
    const body = d.querySelector<HTMLElement>('[data-faq-a]')!;
    const opening = !d.open;
    if (opening) {
      list.current?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach((o) => { if (o !== d) o.querySelector('summary')?.click(); });
      d.open = true;
      const h = body.scrollHeight;
      body.style.height = '0px'; body.style.overflow = 'hidden';
      requestAnimationFrame(() => { body.style.height = h + 'px'; });
    } else {
      body.style.height = body.scrollHeight + 'px'; body.style.overflow = 'hidden';
      requestAnimationFrame(() => { body.style.height = '0px'; });
    }
    body.addEventListener('transitionend', function done() {
      body.removeEventListener('transitionend', done);
      body.style.height = ''; body.style.overflow = '';
      if (!opening) d.open = false;
    });
  };

  return (
    <div ref={list} className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} className="group reveal border-b border-line" style={{ '--i': i } as React.CSSProperties} open={i === 0}>
          <summary
            onClick={toggle}
            className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 font-display text-[clamp(1.15rem,1.6vw,1.35rem)] max-md:py-5 max-md:text-[1.4rem] max-md:leading-[1.15]"
          >
            <span className="max-md:min-w-0 max-md:flex-1">{f.q}</span>
            <span
              aria-hidden="true"
              className="grid size-[38px] flex-none place-items-center rounded-full border border-line transition-[rotate,background-color,color] duration-[450ms] ease-brand group-open:rotate-[135deg] group-open:border-ink group-open:bg-ink group-open:text-paper max-md:size-10"
            >
              <Icon name="plus" />
            </span>
          </summary>
          <div data-faq-a className="pr-[50px] pb-6 text-muted-foreground transition-[height] duration-[450ms] ease-brand max-md:p-0 max-md:pb-[22px] max-md:text-[1.05rem]">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
