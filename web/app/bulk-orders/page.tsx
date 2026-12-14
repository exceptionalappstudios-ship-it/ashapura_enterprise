import type { Metadata } from 'next';
import { brand, products } from '@/lib/site';
import { bySlug, cx, trialText, url, waUrl } from '@/lib/helpers';
import { SITE_URL } from '../layout';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Glass, Pouch } from '@/components/Pouch';
import { ButtonLink, Icon, h2, h2Light, head, kicker, kickerLight, lead, leadLight, link, section } from '@/components/brand';
import Ribbon from '@/components/home/Ribbon';
import TasteVideo from '@/components/home/TasteVideo';
import FaqList from '@/components/home/FaqList';
import FinalPouches from '@/components/home/FinalPouches';
import Partners from '@/components/Partners';

const title = 'Bulk Shake Premix for Cafés, Hotels & Restaurants | AE Foods';
const description =
  'Buy AE Foods shake premix in bulk for your café, hotel or restaurant: Cold Coco, Coffee Frappe, Vanilla Frappe and Hot Chocolate. Get your bulk price on WhatsApp.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + 'bulk-orders/' },
  openGraph: { title, description, url: SITE_URL + 'bulk-orders/' },
  twitter: { title, description },
};

// Every button on this page opens WhatsApp with one of these messages. Prices and minimum
// order are only ever shared on WhatsApp, never on the page.
const BULK_MSG = "Hi AE Foods, I'd like a bulk order.\nBusiness name: \nCity: \nFlavours: \nQuantity: ";
const flavourMsg = (name: string) => `Hi AE Foods, I'd like the bulk price for ${name}.\nBusiness name: \nCity: \nQuantity: `;
const wa = (text: string, track = 'bulk_whatsapp', item?: string) => ({
  href: waUrl(text), target: '_blank', rel: 'noopener', 'data-track': track, ...(item ? { 'data-track-item': item } : {}),
});

// Photos from Pexels (free licence): cafe 15452125, hotels 7258844, restaurants 14590691, counters 39325513
const WHO: { t: string; d: string; img: string; w: [number, number]; h: number; big?: boolean; wide?: boolean }[] = [
  { t: 'Cafés', d: 'Thick shakes and frappes on the menu, made the same way by whoever is on shift.', img: 'cafe', w: [700, 1400], h: 2104, big: true },
  { t: 'Hotels', d: 'Room service and banquet shakes without a separate dessert prep.', img: 'hotels', w: [600, 1200], h: 1800 },
  { t: 'Restaurants', d: 'Add a shake and frappe section with no new equipment beyond a blender.', img: 'restaurants', w: [600, 1200], h: 800 },
  { t: 'Shake counters', d: 'Quick, consistent glasses for a busy counter, from the first order of the day to the last.', img: 'counters', w: [600, 1200], h: 800, wide: true },
];

const FIXES: [string, string, string][] = [
  ['Thin, watery coffee shakes', 'Thick, every time.', 'A proper café style thick shake.'],
  ['Milk, ice and coffee splitting', 'Stays mixed.', 'Smooth from the first sip to the last.'],
  ['An extra scoop of ice cream', 'No ice cream needed.', 'Creamy on its own.'],
  ['Shakes loaded with sugar', 'Sweetened naturally.', 'Jaggery powder or monk fruit instead of sugar.'],
];

const STEPS: [string, string][] = [
  ['Add ice and milk', 'Chilled milk and a few cubes of ice in the blender jar.'],
  ['Add the premix', 'Scoop in the AE Foods premix for the flavour you are making.'],
  ['Blend and serve', 'Blend until thick, pour, and it is ready to go out.'],
];

const ORDER: [string, string][] = [
  ['Message us', 'Tap any WhatsApp button on this page. The message is already written for you.'],
  ['Tell us what you need', 'Your business name, city, the flavours and roughly how many packs.'],
  ['Get your price', 'We reply on WhatsApp with your price and the minimum order.'],
  ['We deliver', 'Once you confirm, we arrange delivery to your café.'],
];

const FAQS: [string, string][] = [
  ['What is the price for bulk orders?', 'Bulk prices depend on the flavours and quantity you need, so we share them on WhatsApp. Send us a message and we will reply with your price.'],
  ['Is there a minimum order?', 'Yes. We share the minimum order on WhatsApp along with your price.'],
  ['Do you deliver to my city?', 'Tell us your city on WhatsApp and we will confirm delivery for your area.'],
  ['Can I try it before ordering in bulk?', 'Yes. Order a 100 gm trial pack of any flavour for ₹79 and try it with your own milk and blender.'],
  ['Do my staff need training?', 'No. Add milk and ice, add the premix and blend. New staff can learn it in minutes.'],
  ['Which flavours can I order in bulk?', 'All four: Cold Coco, Coffee Frappe, Vanilla Frappe and Hot Chocolate.'],
];
const jsonLd = [
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Bulk orders', item: SITE_URL + 'bulk-orders/' },
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
];

const darkGlow = 'bg-[radial-gradient(90%_70%_at_22%_40%,#4a2a1c_0%,var(--color-cocoa)_45%,var(--color-cocoa-2)_100%)]';
const stepNum = 'font-display leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-caramel-2)]';

export default function BulkOrders() {
  const coco = bySlug('cold-coco');
  return (
    <div className="quick">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header home={false} />
      <main id="main">
        {/* ---------- 1. Hero: café pour video, plays once and holds on the full glass ---------- */}
        <section aria-label="Bulk orders" className="relative isolate grid min-h-svh items-center overflow-hidden bg-cocoa-2 text-paper max-md:min-h-0 max-md:items-start">
          <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-20 w-[64%] [mask-image:linear-gradient(90deg,transparent,#000_28%)] max-md:relative max-md:inset-auto max-md:aspect-[4/3] max-md:w-full max-md:[mask-image:none]">
            <img src={url('assets/img/bulk/hero-poster.webp')} srcSet={`${url('assets/img/bulk/hero-poster-800.webp')} 800w, ${url('assets/img/bulk/hero-poster.webp')} 1280w`} sizes="100vw" alt="" fetchPriority="high" decoding="async" className={heroMedia} />
            <TasteVideo src={url('assets/img/bulk/hero.mp4')} srcMobile={url('assets/img/bulk/hero-m.mp4')} loop={false} className={heroMedia} />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-cocoa-2)_0%,transparent_26%),linear-gradient(180deg,rgba(27,13,8,.6)_0%,transparent_22%)] max-md:bg-[linear-gradient(0deg,var(--color-cocoa-2)_0%,transparent_35%),linear-gradient(180deg,rgba(27,13,8,.7)_0%,transparent_30%)]" />
          </div>
          <div className="wrap grid grid-cols-[minmax(0,600px)_1fr] pt-[calc(var(--nav-h)+30px)] pb-[clamp(90px,10vw,140px)] max-md:-mt-16 max-md:grid-cols-1 max-md:pt-0 max-md:pb-10">
            <div className="enter">
              <p className={kickerLight}>Bulk supply for cafés and hotels</p>
              <h1 className="mt-2 mb-5 text-[clamp(2.9rem,5.6vw,5.4rem)] leading-[.95] max-md:text-[clamp(2.6rem,12vw,3.6rem)] [&_em]:text-caramel-2">
                Thick shakes<br />for your café,<br /><em>in bulk.</em>
              </h1>
              <p className="max-w-[44ch] text-[clamp(1.02rem,1.3vw,1.15rem)] text-paper/78">
                Cold Coco, Coffee Frappe, Vanilla Frappe and Hot Chocolate premix, supplied in bulk. The same thick shake every time, whoever is making it.
              </p>
              <div className="-mx-12 mt-8 -mb-12 flex flex-wrap gap-3 px-12 pb-12 max-md:flex-col max-md:gap-2.5">
                <ButtonLink variant="pop" size="lg" className="max-md:w-full max-md:py-5 max-md:text-[1.1rem]" {...wa(BULK_MSG)}>
                  <Icon name="wa" /> <span>Get bulk price on WhatsApp</span>
                </ButtonLink>
                <ButtonLink variant="ghostLight" size="lg" href="#flavours" className="max-md:w-full">See the flavours</ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 2. Ribbon ---------- */}
        <Ribbon words="Cafés ✦ Hotels ✦ Restaurants ✦ Shake counters ✦ Caterers ✦ " />

        {/* ---------- 3. Who it's for ---------- */}
        <section className={cx(section, 'bg-paper pt-[clamp(90px,11vw,150px)]')}>
          <div className="wrap">
            <div className={cx(head, 'reveal')}>
              <p className={kicker}>Who buys in bulk</p>
              <h2 className={h2}>Made for busy<br /><em>counters.</em></h2>
              <p className={lead}>Mainly cafés, but any kitchen that serves shakes can use it.</p>
            </div>
            <ul className="grid grid-cols-3 grid-rows-2 gap-[18px] max-md:grid-cols-1 max-md:grid-rows-none">
              {WHO.map((w, i) => (
                <li
                  key={w.t}
                  style={{ '--i': i } as React.CSSProperties}
                  className={cx(
                    'reveal group relative isolate flex flex-col justify-end overflow-hidden rounded-xl p-[clamp(24px,3vw,40px)] [transition:opacity_.55s_var(--ease-brand),transform_.6s_var(--ease-brand),translate_.4s_var(--ease-brand)] hover:-translate-y-1',
                    w.wide && 'col-span-2 max-md:col-span-1',
                    'bg-cocoa text-paper',
                    w.big ? 'row-span-2 min-h-[520px] max-md:row-span-1 max-md:min-h-[420px]' : 'min-h-[250px] max-md:min-h-[260px]',
                  )}
                >
                  <div aria-hidden="true" className="absolute inset-0 -z-10">
                    <img src={url(`assets/img/bulk/${w.img}-${w.w[1]}.webp`)} srcSet={`${url(`assets/img/bulk/${w.img}-${w.w[0]}.webp`)} ${w.w[0]}w, ${url(`assets/img/bulk/${w.img}-${w.w[1]}.webp`)} ${w.w[1]}w`} sizes={w.wide ? '(max-width: 768px) 100vw, 840px' : '(max-width: 768px) 100vw, 420px'} width={w.w[1]} height={w.h} alt="" loading="lazy" decoding="async" className={cx("size-full object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.04]", w.img === "counters" && "object-[50%_62%]")} />
                    <span className={cx('absolute inset-0', w.big ? 'bg-[linear-gradient(0deg,rgba(27,13,8,.95)_0%,rgba(27,13,8,.55)_40%,rgba(27,13,8,0)_70%)]' : 'bg-[linear-gradient(0deg,rgba(27,13,8,.95)_0%,rgba(27,13,8,.6)_55%,rgba(27,13,8,.15)_100%)]')} />
                  </div>
                  <h3 className={cx('uppercase', w.big ? 'text-[clamp(3rem,5vw,4.4rem)] text-caramel-2' : 'text-[clamp(2rem,2.6vw,2.5rem)] text-paper')}>{w.t}</h3>
                  <p className="mt-2 max-w-[34ch] font-semibold text-paper/80">{w.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 4. Why cafés switch (video) ---------- */}
        <section className={cx(section, darkGlow, 'relative overflow-hidden text-cream')}>
          <div className="wrap grid grid-cols-[.9fr_1.1fr] items-center gap-[clamp(30px,5vw,80px)] max-md:grid-cols-1">
            <div className="reveal relative aspect-[4/5] overflow-hidden rounded-xl bg-cocoa-2 shadow-[0_40px_80px_-36px_rgba(0,0,0,.7)] max-md:mx-auto max-md:w-[min(340px,84vw)]">
              <img src={url('assets/img/bulk/splash-poster.webp')} alt="" loading="lazy" decoding="async" className={splash} />
              <TasteVideo src={url('assets/img/bulk/splash.mp4')} className={splash} />
              <span className="absolute bottom-5 left-5 rounded-full bg-caramel-2 px-4 py-2 font-display text-[1.2rem] tracking-[.04em] text-cocoa-2 uppercase">Thick, every glass</span>
            </div>
            <div>
              <div className={cx(head, 'reveal')}>
                <p className={kickerLight}>Why cafés switch to AE Foods</p>
                <h2 className={cx(h2Light, 'text-cream!')}>The problems<br /><em>we fixed.</em></h2>
              </div>
              <ol className="grid gap-3">
                {FIXES.map(([before, t, line], i) => (
                  <li key={t} className="reveal grid grid-cols-[auto_1fr_auto] items-center gap-[18px] rounded-[22px] border border-paper/10 bg-paper/5 px-[22px] py-[18px] max-sm:gap-3.5 max-sm:px-4" style={{ '--i': i } as React.CSSProperties}>
                    <span className={cx(stepNum, 'min-w-[2ch] text-[2.4rem] max-sm:text-[1.9rem]')}>0{i + 1}</span>
                    <div className="min-w-0">
                      <p className="mb-1! text-[.86rem] text-[rgba(247,239,230,.5)]"><s className="decoration-[rgba(227,120,100,.85)] decoration-2">{before}</s></p>
                      <h3 className="text-[clamp(1.45rem,2vw,1.9rem)] leading-none text-cream uppercase max-sm:text-[1.35rem]">{t}</h3>
                      <p className="mt-1.5 text-[.95rem] font-semibold text-[rgba(247,239,230,.72)]">{line}</p>
                    </div>
                    <span className="grid size-[38px] place-items-center rounded-full bg-caramel-2 text-cocoa-2 max-sm:size-[30px]"><Icon name="check" className="size-[18px]" /></span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- 5. Pick your flavours ---------- */}
        <section id="flavours" className={cx(section, 'scroll-mt-4 bg-cream')}>
          <div className="wrap">
            <div className={cx(head, 'reveal mx-auto text-center [&>p]:mx-auto')}>
              <p className={kicker}>Four flavours</p>
              <h2 className={h2}>Pick your <em>flavours.</em></h2>
              <p className={lead}>Tap a flavour to ask for its bulk price on WhatsApp.</p>
            </div>
            <ul className="grid grid-cols-4 gap-[18px] max-[1100px]:grid-cols-2 max-sm:gap-2.5">
              {products.map((p, i) => (
                <li
                  key={p.slug}
                  className="reveal group relative isolate flex flex-col overflow-hidden rounded-xl px-6 pt-6 pb-7 max-sm:rounded-[22px] max-sm:px-3.5 max-sm:pt-3 max-sm:pb-4 [transition:opacity_.55s_var(--ease-brand),transform_.6s_var(--ease-brand),translate_.4s_var(--ease-brand),box-shadow_.4s] hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(42,22,16,.6)]"
                  style={{ '--i': i, background: p.theme.bg, color: p.theme.ink } as React.CSSProperties}
                >
                  <div aria-hidden="true" className="relative mx-auto mb-4 h-[260px] w-full max-sm:mb-2 max-sm:h-[170px]">
                    <span className="absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-1/2 rounded-full opacity-60 blur-[6px]" style={{ background: `radial-gradient(circle, ${p.theme.glow}, transparent 68%)` }} />
                    <Pouch p={p} alt="" sizes="200px" className="absolute top-1/2 left-1/2 h-[92%] w-auto -translate-1/2 object-contain drop-shadow-[0_22px_24px_rgba(42,22,16,.35)] transition-transform duration-500 ease-brand group-hover:-rotate-4 group-hover:scale-[1.04]" />
                  </div>
                  <p className="text-[.78rem] font-extrabold tracking-[.14em] uppercase opacity-70 max-sm:text-[.66rem]">{p.serve}</p>
                  <h3 className="mt-1 text-[clamp(1.8rem,2.2vw,2.2rem)] leading-none uppercase max-sm:text-[1.45rem]">{p.short}</h3>
                  <p className="mt-2 mb-5 text-[.95rem] font-semibold opacity-80 max-sm:mb-3 max-sm:text-[.82rem] max-sm:leading-snug">{p.tagline}</p>
                  <a
                    {...wa(flavourMsg(p.name), 'bulk_whatsapp', p.short)}
                    data-btn
                    className="group/b mt-auto inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-5 font-bold max-sm:min-h-11 max-sm:gap-1.5 max-sm:px-2 max-sm:text-[.86rem] text-paper transition-[translate,filter] duration-300 ease-brand hover:-translate-y-0.5 hover:brightness-110"
                    style={{ background: p.theme.ink }}
                  >
                    <Icon name="wa" /> Ask bulk price
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 6. Ready in 3 steps (video) ---------- */}
        <section className={cx(section, 'relative overflow-hidden bg-cocoa-2 text-paper')}>
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_60%_at_25%_50%,rgba(227,168,108,.22),transparent_70%)]" />
          <div className="wrap relative grid grid-cols-[auto_1fr] items-center gap-[clamp(30px,6vw,100px)] max-md:grid-cols-1">
            <div className="reveal relative mx-auto aspect-[3/4] w-[min(400px,80vw)] overflow-hidden rounded-xl bg-cocoa shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]">
              <img src={url('assets/img/bulk/steps-poster.webp')} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
              <TasteVideo src={url('assets/img/bulk/steps.mp4')} className="absolute inset-0 size-full object-cover" />
            </div>
            <div>
              <div className={cx(head, 'reveal')}>
                <p className={kickerLight}>No barista needed</p>
                <h2 className={h2Light}>Ready in<br /><em>three steps.</em></h2>
                <p className={leadLight}>Anyone on your team can make it. Same thick shake on a slow Monday and a packed Saturday.</p>
              </div>
              <ol className="grid">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="reveal flex items-start gap-5 border-b border-paper/12 py-5 first:border-t" style={{ '--i': i } as React.CSSProperties}>
                    <span className={cx(stepNum, 'min-w-[2ch] text-[2.6rem]')}>{i + 1}</span>
                    <div>
                      <h3 className="text-[1.6rem] uppercase">{t}</h3>
                      <p className="text-[.98rem] text-paper/68">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- 7. How bulk ordering works ---------- */}
        <section className={cx(section, 'bg-paper')}>
          <div className="wrap">
            <div className={cx(head, 'reveal')}>
              <p className={kicker}>How bulk ordering works</p>
              <h2 className={h2}>One WhatsApp chat.<br /><em>That’s it.</em></h2>
            </div>
            <ol className="grid grid-cols-4 gap-[18px] max-[1100px]:grid-cols-2 max-sm:grid-cols-1">
              {ORDER.map(([t, d], i) => (
                <li key={t} className="reveal relative rounded-xl border border-line bg-cream p-7" style={{ '--i': i } as React.CSSProperties}>
                  <span className="grid size-12 place-items-center rounded-full bg-cocoa font-display text-[1.4rem] text-caramel-2">{i + 1}</span>
                  <h3 className="mt-6 text-[1.7rem] leading-none uppercase">{t}</h3>
                  <p className="mt-2.5 font-semibold text-muted-foreground">{d}</p>
                </li>
              ))}
            </ol>
            <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink variant="wa" size="lg" {...wa(BULK_MSG)}><Icon name="wa" /> Start the chat</ButtonLink>
              <p className="font-semibold text-muted-foreground">Prices and minimum order are shared on WhatsApp.</p>
            </div>
          </div>
        </section>

        {/* ---------- 8. Try it first ---------- */}
        <section className="bg-pop py-[clamp(56px,7vw,90px)] text-cocoa-2">
          <div className="wrap reveal grid grid-cols-[auto_1fr_auto] items-center gap-[clamp(20px,4vw,60px)] max-md:grid-cols-1 max-md:text-center">
            <div aria-hidden="true" className="relative mx-auto h-[150px] w-[160px] max-md:h-[130px]">
              <Glass p={coco} sizes="110px" className="absolute right-0 bottom-0 h-full w-auto drop-shadow-[0_18px_20px_rgba(42,22,16,.35)]" />
              <Pouch p={coco} alt="" sizes="100px" className="absolute bottom-0 left-0 h-[82%] w-auto -rotate-8 drop-shadow-[0_18px_20px_rgba(42,22,16,.35)]" />
            </div>
            <div>
              <h2 className="text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[.95]">Not sure yet? Try it first.</h2>
              <p className="mt-2 max-w-[52ch] text-[1.08rem] font-semibold text-cocoa-2/80">Order a 100 gm trial pack of any flavour for ₹79, make a few glasses at your counter, then decide.</p>
            </div>
            <ButtonLink variant="ink" size="lg" className="max-md:w-full" {...wa(trialText(), 'sample_whatsapp')}>Order trial pack at just ₹79 <Icon name="arrow" /></ButtonLink>
          </div>
        </section>

        {/* ---------- 9. Already on the menu at ---------- */}
        <Partners title="Already on the menu at." text="Cafés and dessert spots already serving shakes made with AE Foods premixes." />

        {/* ---------- 10. FAQs ---------- */}
        <section id="faq" className={cx(section, 'bg-cream')}>
          <div className="wrap grid grid-cols-[.8fr_1.2fr] items-start gap-[clamp(30px,5vw,80px)] max-md:grid-cols-1">
            <div className={cx(head, 'reveal sticky top-[calc(var(--nav-h)+30px)] max-md:static')}>
              <h2 className={h2}>Bulk order<br /><em>questions.</em></h2>
              <p className={lead}>Anything else? <a className={link} {...wa(BULK_MSG)}>Ask us on WhatsApp</a>.</p>
            </div>
            <FaqList items={FAQS.map(([q, a]) => ({ q, a }))} />
          </div>
        </section>

        {/* ---------- 11. Final call to action ---------- */}
        <section
          aria-labelledby="final-title"
          className="relative isolate grid min-h-[600px] items-center overflow-hidden bg-cocoa-2 py-[clamp(100px,12vw,160px)] text-center text-paper before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(70%_70%_at_50%_40%,rgba(27,13,8,.75),rgba(27,13,8,.45)_70%)] before:content-['']"
        >
          <FinalPouches pouches={products.map((p) => <Pouch key={p.slug} p={p} alt="" sizes="200px" className="drop-shadow-[0_26px_26px_rgba(0,0,0,.5)]" />)} />
          <div className="wrap reveal">
            <h2 id="final-title" className="mb-5 text-[clamp(3rem,8vw,7rem)] leading-[.95] [&_em]:text-caramel-2">Let’s get shakes<br /><em>on your menu.</em></h2>
            <p className={cx(leadLight, 'mx-auto')}>Send us your city and the flavours you want. We’ll reply with your price on WhatsApp.</p>
            <div className="mt-[30px] flex justify-center">
              <ButtonLink variant="pop" size="lg" className="max-sm:w-full" {...wa(BULK_MSG)}><Icon name="wa" /> Get bulk price on WhatsApp</ButtonLink>
            </div>
            <p className="mt-5 text-[.95rem] text-paper/60">Or call {brand.phoneDisplay}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

// splash.mp4 is cropped from the home page clip so the glass sits in the middle of the 4:5 frame
const splash = 'absolute inset-0 size-full object-cover object-center';
const heroMedia = 'absolute inset-0 size-full object-cover object-[45%_50%] max-md:object-[30%_50%]';
