import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '@/lib/helpers';
import { SPRITE } from './sprite';

export const Sprite = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: SPRITE }} />
);

export const Icon = ({ name, className }: { name: string; className?: string }) => (
  <svg className={cx('size-[1.15em] flex-none', className)} aria-hidden="true">
    <use href={`#i-${name}`} />
  </svg>
);

/* ---------- Type ---------- */
export const kicker = 'text-[.8rem] max-md:text-[.86rem] font-bold tracking-[.14em] uppercase mb-3.5 text-mocha';
export const kickerLight = kicker.replace('text-mocha', 'text-caramel-2');
export const h2Size = 'text-[clamp(2.3rem,5vw,4.2rem)] max-md:text-[clamp(2.9rem,13vw,3.8rem)]';
export const h2 = `${h2Size} text-cocoa [&_em]:text-caramel`;
export const h2Light = `${h2Size} text-paper [&_em]:text-caramel-2`;
export const leadSize = 'text-[clamp(1.05rem,1.4vw,1.2rem)] max-md:text-[1.12rem] max-w-[48ch]';
export const lead = `${leadSize} text-muted-foreground`;
export const leadLight = `${leadSize} text-paper/76`;
export const section = 'py-[clamp(80px,10vw,140px)]';
export const head = 'mb-[clamp(36px,5vw,60px)] grid gap-3.5 max-w-[760px]';
export const link = 'underline underline-offset-[3px] decoration-caramel';

/* ---------- Buttons ---------- */
const base =
  'group relative isolate inline-flex items-center justify-center gap-[.55em] overflow-hidden rounded-full font-bold whitespace-nowrap ' +
  'transition-[translate,scale,box-shadow,background-color,color,border-color] duration-[350ms] ease-brand hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98] ' +
  "after:absolute after:inset-0 after:-z-10 after:content-[''] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100";
// pointer-following glow (Effects sets --mx/--my)
const glow = 'after:bg-[radial-gradient(120px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,.3),transparent_60%)]';
const sizes = {
  sm: 'min-h-10 px-[1.05em] text-[.88rem]',
  md: 'min-h-[50px] px-[1.4em] text-[.98rem]',
  lg: 'min-h-[58px] px-[1.75em] text-[1.02rem]',
};
const variants = {
  caramel: `${glow} bg-caramel text-cocoa-2 shadow-[0_14px_30px_-14px_rgba(201,139,78,.9)] hover:bg-caramel-2`,
  ink: `${glow} bg-ink text-paper hover:bg-cocoa-2`,
  line: `${glow} border-[1.5px] border-current text-ink hover:bg-ink hover:text-paper hover:border-ink`,
  ghostLight: `border-[1.5px] border-paper/35 text-paper hover:border-paper hover:bg-paper/8`,
  wa: `${glow} bg-wa text-[#07361a] shadow-[0_14px_28px_-14px_rgba(37,211,102,.8)]`,
  // bright yellow primary CTA with a pulse, and a light sheen on hover
  navPop: `${glow} bg-pop text-cocoa-2 font-extrabold! shadow-[0_0_0_2px_rgba(255,255,255,.28),0_10px_26px_-10px_rgba(246,196,49,.9)] hover:bg-[#ffd34d]`,
  pop:
    'pop-glow isolation-auto! bg-pop text-cocoa-2 font-extrabold! hover:bg-[#ffd34d] after:z-0 ' +
    // the sheen moves its background, not itself, so the button needs no overflow clip and Safari keeps the whole glow
    'overflow-visible! after:rounded-[inherit] after:bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,.55)_50%,transparent_60%)] after:bg-no-repeat after:bg-size-[250%_100%] after:bg-position-[150%_0] after:animate-pop-sheen after:pointer-events-none motion-reduce:animate-none motion-reduce:after:animate-none',
};
export type BtnVariant = keyof typeof variants;
export const btn = (variant: BtnVariant, size: keyof typeof sizes = 'md', extra?: string) => cx(base, sizes[size], variants[variant], extra);

/** Trailing arrow that nudges right on hover */
export const Arrow = ({ className }: { className?: string }) => (
  <Icon name="arrow" className={cx('transition-transform duration-[350ms] ease-brand group-hover:translate-x-[3px]', className)} />
);

type A = AnchorHTMLAttributes<HTMLAnchorElement> & { variant: BtnVariant; size?: keyof typeof sizes; children: ReactNode };
export const ButtonLink = ({ variant, size, className, children, ...rest }: A) => (
  <a data-btn className={btn(variant, size, className)} {...rest}>{children}</a>
);
type B = ButtonHTMLAttributes<HTMLButtonElement> & { variant: BtnVariant; size?: keyof typeof sizes; children: ReactNode };
export const Button = ({ variant, size, className, children, ...rest }: B) => (
  <button data-btn className={btn(variant, size, className)} {...rest}>{children}</button>
);
