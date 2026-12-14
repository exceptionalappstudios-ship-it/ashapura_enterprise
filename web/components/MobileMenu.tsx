'use client';
import { useEffect, useRef, useState } from 'react';
import { url, waUrl, trialText } from '@/lib/helpers';
import { btn, Icon } from './brand';
import { NAV, navHref } from './nav';

export default function MobileMenu({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) first.current?.focus();
  }, [open]);
  const close = () => setOpen(false);

  return (
    <>
      <button
        className="relative hidden size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-paper/12 max-lg:grid"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <Icon name="menu" className="size-[23px]" />
      </button>
      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-80 flex flex-col bg-cocoa-2 px-[clamp(20px,5vw,40px)] pt-4 pb-[calc(24px+env(safe-area-inset-bottom))] text-paper">
          <div className="flex items-center justify-between">
            <img src={url('assets/img/logo-160.webp')} width={44} height={44} alt="" />
            <button className="grid size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-paper/10" onClick={close} aria-label="Close menu">
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-[5vh] flex flex-col">
            {[...NAV, ['Contact', 'contact/'] as [string, string]].map(([t, h], i) => (
              <a
                key={t}
                ref={i === 0 ? first : undefined}
                href={navHref(h, home)}
                onClick={close}
                style={{ animationDelay: `${i * 55 + 60}ms` }}
                className="translate-y-4 animate-menu-in border-b border-paper/10 py-2 font-display text-[clamp(2.1rem,9vw,2.8rem)] opacity-0"
              >
                {t}
              </a>
            ))}
          </nav>
          <div className="mt-auto grid gap-3">
            <a className={btn('caramel', 'lg')} data-btn href={waUrl(trialText())} target="_blank" rel="noopener" onClick={close} data-track="sample_whatsapp">
              Order trial pack at just ₹69
            </a>
            <a className={btn('ghostLight', 'lg')} data-btn href={url('bulk-orders/')}>Bulk enquiry</a>
          </div>
        </div>
      )}
    </>
  );
}
