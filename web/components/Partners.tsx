import { partners, type Partner } from '@/lib/site';
import { cx, url } from '@/lib/helpers';
import { Icon, h2, head, kicker, lead } from './brand';

/** Round café logo (cropped from the café's own profile picture), or initials if none yet */
export function PartnerMark({ pt, className }: { pt: Partner; className?: string }) {
  return (
    <span aria-hidden="true" className={cx('grid flex-none place-items-center overflow-hidden rounded-full font-display tracking-[.02em] uppercase', pt.logo ? 'shadow-[0_10px_24px_-14px_rgba(42,22,16,.5)]' : 'bg-cocoa text-caramel-2', className)}>
      {pt.logo ? (
        <img src={url(`${pt.logo}-160.webp`)} srcSet={`${url(`${pt.logo}-160.webp`)} 1x, ${url(`${pt.logo}-320.webp`)} 2x`} width={160} height={160} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
      ) : (
        pt.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2)
      )}
    </span>
  );
}

/** "On the menu at" section: the cafés already serving AE Foods */
export default function Partners({ title = 'On the menu at.', text = 'Cafés and dessert spots already serving shakes made with AE Foods premixes.', className }: { title?: string; text?: string; className?: string }) {
  if (!partners.length) return null;
  return (
    <section id="partners" className={cx('overflow-hidden bg-paper py-[clamp(80px,9vw,130px)]', className)}>
      <div className="wrap">
        <div className={cx(head, 'reveal max-w-[640px]')}>
          <p className={kicker}>Our partners</p>
          <h2 className={h2}>{title}</h2>
          <p className={lead}>{text}</p>
        </div>
        <ul className="mt-10 grid grid-cols-4 gap-[18px] max-[1100px]:grid-cols-2 max-md:grid-cols-1">
          {partners.map((pt, i) => (
            <li key={pt.name} className="reveal" style={{ '--i': i } as React.CSSProperties}>
              <a
                href={pt.url}
                target="_blank"
                rel="noopener"
                className="group flex h-full flex-col items-start gap-3.5 rounded-xl border border-line bg-cream px-7 py-[30px] text-ink transition-[translate,box-shadow,background-color] duration-[450ms] ease-brand hover:-translate-y-1.5 hover:bg-beige hover:shadow-[0_24px_40px_-24px_rgba(42,22,16,.45)] max-md:flex-row max-md:flex-wrap max-md:items-center max-md:p-5"
              >
                <PartnerMark pt={pt} className="size-[112px] text-[2rem] max-md:size-[72px] max-md:text-[1.5rem]" />
                <span className="mt-1.5 font-display text-[clamp(1.6rem,2.2vw,2rem)] leading-none uppercase max-md:mt-0 max-md:flex-1">{pt.name}</span>
                <span className="inline-flex items-center gap-1.5 text-[.9rem] font-bold text-mocha max-md:basis-full">
                  View on {pt.via} <Icon name="arrow" className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
