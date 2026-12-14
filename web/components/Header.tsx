import { url, waUrl, trialText } from '@/lib/helpers';
import { btn } from './brand';
import MobileMenu from './MobileMenu';
import { NAV, navHref } from './nav';

export default function Header({ home = true }: { home?: boolean }) {
  return (
    <>
      <a href="#main" className="absolute -left-[999px] top-2 z-[999] rounded-full bg-caramel px-4 py-2.5 text-cocoa-2 focus:left-2">
        Skip to content
      </a>
      <header className="absolute inset-x-0 top-0 z-60 flex h-(--nav-h) items-center text-paper">
        <div className="wrap flex items-center gap-6">
          <a className="group flex items-center gap-2.5 font-display text-[1.3rem]" href={url()} aria-label="AE Foods home">
            <img className="size-[42px] transition-transform duration-600 ease-brand group-hover:-rotate-10" src={url('assets/img/logo-160.webp')} width={44} height={44} alt="AE Foods logo" />
            <span>AE Foods</span>
          </a>
          <nav className="mx-auto flex gap-0.5 max-lg:hidden" aria-label="Main">
            {NAV.map(([t, h]) => (
              <a key={t} href={navHref(h, home)} className="rounded-full px-3.5 py-2 text-[.93rem] font-bold opacity-85 transition-[opacity,background-color] duration-200 hover:bg-paper/10 hover:opacity-100">
                {t}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1.5">
            <a className={btn('caramel', 'sm', 'max-sm:hidden')} data-btn href={waUrl(trialText())} target="_blank" rel="noopener" data-track="sample_whatsapp">
              <span>Trial pack ₹79</span>
            </a>
            <MobileMenu home={home} />
          </div>
        </div>
      </header>
    </>
  );
}
