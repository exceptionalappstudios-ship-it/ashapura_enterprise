import type { Metadata } from 'next';
import { brand, products } from '@/lib/site';
import { bySlug, cx, url, waUrl } from '@/lib/helpers';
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
import StepCards from '@/components/StepCards';

const title = 'Become an AE Foods Distributor | Shake Premix Distributorship';
const description =
  'Distribute AE Foods shake premix in your city: Cold Coco, Coffee Frappe, Choco Frappe, Mocha Coffee, Vanilla Frappe and Hot Chocolate for cafés, hotels and restaurants. Talk to us on WhatsApp.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL + 'distributor/' },
  openGraph: { title, description, url: SITE_URL + 'distributor/' },
  twitter: { title, description },
};

// Every button opens WhatsApp. Margins and other details are only shared there.
const DIST_MSG = "Hi AE Foods, I'd like to become a distributor.\nName: \nBusiness name: \nCity / area: \nWhat I distribute now: ";
const TRIAL_MSG = "Hi AE Foods, I'm interested in distribution and would like to order the ₹69 trial pack first.\nName: \nCity: \nFlavour: ";
const wa = (text: string, track = 'distributor_whatsapp') => ({ href: waUrl(text), target: '_blank', rel: 'noopener', 'data-track': track });

const WHY: [string, string, string][] = [
  ['bolt', 'Easy to sell in', 'Cafés get a thick shake with just milk, ice and a blender. No new machine, no barista.'],
  ['heart', 'Shakes people come back for', 'Thick and smooth, no ice cream needed, sweetened with jaggery powder or monk fruit.'],
  ['store', 'One range, many outlets', 'Cafés, hotels, restaurants and shake counters can all use the same six packs.'],
  ['box', 'Reorders, not one-offs', 'A premix gets used every day, so the outlets you supply keep coming back for more.'],
];

const WHO: [string, string][] = [
  ['Food and beverage distributors', 'You already supply cafés, bakeries or restaurants and want a product they will ask for again.'],
  ['Dairy and FMCG distributors', 'You have the delivery routes and the shops. Shake premix fits right next to milk.'],
  ['Café and HoReCa suppliers', 'You sell syrups, cups or ingredients to cafés and hotels. Add a premix they can use daily.'],
  ['Wholesalers and new businesses', 'You have a godown or a team in your city and want to start with a growing category.'],
];

const GET: [string, string][] = [
  ['Steady supply', 'All six flavours, Cold Coco, Coffee Frappe, Choco Frappe, Mocha Coffee, Vanilla Frappe and Hot Chocolate, restocked when you need them.'],
  ['Trial packs', 'Cafés can try a 100 gm trial pack for ₹69 before they order from you.'],
  ['Team support', 'Questions, stock and orders, all on one WhatsApp chat with the AE Foods team.'],
  ['Details on WhatsApp', 'Margins and other details are shared with you one to one on WhatsApp.'],
];

const STEPS: [string, string][] = [
  ['Message us', 'Tap any WhatsApp button. The message is already written.'],
  ['Tell us about you', 'Your city, what you supply now and who you supply to.'],
  ['Get the details', 'We send you the margins and other details.'],
  ['Start supplying', 'Place your first order and take AE Foods to cafés near you.'],
];

const FAQS: [string, string][] = [
  ['What margin do distributors get?', 'Margins depend on your area and order size, so we share them on WhatsApp. Send us a message and we will reply with the details.'],
  ['Is there a minimum order to start?', 'Yes. We share the minimum first order on WhatsApp along with the other terms.'],
  ['Can I try the product first?', 'Yes. Order a 100 gm trial pack of any flavour for ₹69, make a few shakes and see how they turn out.'],
  ['Who are your customers?', 'Mainly cafés, plus hotels, restaurants and shake counters that serve shakes and frappes.'],
  ['How do I apply?', 'Tap any WhatsApp button on this page and fill in the short message. There is no form to fill.'],
];

const jsonLd = [
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Become a distributor', item: SITE_URL + 'distributor/' },
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
];

const darkGlow = 'bg-[radial-gradient(90%_70%_at_22%_40%,#4a2a1c_0%,var(--color-cocoa)_45%,var(--color-cocoa-2)_100%)]';
const heroMedia = 'absolute inset-0 size-full object-cover object-[60%_50%] max-md:object-[62%_50%]';

export default function Distributor() {
  const coco = bySlug('cold-coco');
  return (
    <div className="quick">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header home={false} />
      <main id="main">
        {/* ---------- 1. Hero ---------- */}
        <section aria-label="Become a distributor" className="relative isolate grid min-h-svh items-center overflow-hidden bg-cocoa-2 text-paper max-md:min-h-0 max-md:items-start">
          <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-20 w-[66%] [mask-image:linear-gradient(90deg,transparent,#000_30%)] max-md:relative max-md:inset-auto max-md:aspect-[4/3] max-md:w-full max-md:[mask-image:none]">
            <img src={url('assets/img/distributor/hero-poster.webp')} srcSet={`${url('assets/img/distributor/hero-poster-800.webp')} 800w, ${url('assets/img/distributor/hero-poster.webp')} 1280w`} sizes="100vw" alt="" fetchPriority="high" decoding="async" className={heroMedia} />
            <TasteVideo src={url('assets/img/distributor/hero.mp4')} srcMobile={url('assets/img/distributor/hero-m.mp4')} loop={false} className={heroMedia} />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--color-cocoa-2)_0%,transparent_26%),linear-gradient(180deg,rgba(27,13,8,.6)_0%,transparent_22%)] max-md:bg-[linear-gradient(0deg,var(--color-cocoa-2)_0%,transparent_35%),linear-gradient(180deg,rgba(27,13,8,.7)_0%,transparent_30%)]" />
          </div>
          <div className="wrap grid grid-cols-[minmax(0,600px)_1fr] pt-[calc(var(--nav-h)+30px)] pb-[clamp(90px,10vw,140px)] max-md:-mt-16 max-md:grid-cols-1 max-md:pt-0 max-md:pb-10">
            <div className="enter">
              <p className={kickerLight}>Distributor partnership</p>
              <h1 className="mt-2 mb-5 text-[clamp(2.9rem,5.6vw,5.4rem)] leading-[.95] max-md:text-[clamp(2.6rem,12vw,3.6rem)] [&_em]:text-caramel-2">
                Distribute<br />AE Foods<br /><em>in your city.</em>
              </h1>
              <p className="max-w-[44ch] text-[clamp(1.02rem,1.3vw,1.15rem)] text-paper/78">
                We are looking for distributors for our Cold Coco, Coffee Frappe, Choco Frappe, Mocha Coffee, Vanilla Frappe and Hot Chocolate premixes. A product cafés use every day and reorder every week.
              </p>
              <div className="-mx-12 mt-8 -mb-12 flex flex-wrap gap-3 px-12 pb-12 max-md:flex-col max-md:gap-2.5">
                <ButtonLink variant="pop" size="lg" className="max-md:w-full max-md:py-5 max-md:text-[1.1rem]" {...wa(DIST_MSG)}>
                  <Icon name="wa" /> <span>Become a distributor</span>
                </ButtonLink>
                <ButtonLink variant="ghostLight" size="lg" href="#how" className="max-md:w-full">How it works</ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 2. Ribbon ---------- */}
        <Ribbon words="Distributors ✦ Wholesalers ✦ Café suppliers ✦ Dairy distributors ✦ HoReCa ✦ " />

        {/* ---------- 3. Why it sells (with the prep video) ---------- */}
        <section className={cx(section, darkGlow, 'relative text-paper')}>
          <div className="wrap grid grid-cols-[auto_1fr] items-center gap-[clamp(30px,6vw,100px)] max-md:grid-cols-1">
            <div className="reveal relative mx-auto aspect-[3/4] w-[min(380px,80vw,calc((100svh-160px)*.75))] overflow-hidden rounded-xl bg-cocoa shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)] max-md:order-last">
              <img src={url('assets/img/bulk/steps-poster.webp')} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
              <TasteVideo src={url('assets/img/bulk/steps.mp4')} className="absolute inset-0 size-full object-cover" />
              <span className="absolute bottom-4 left-4 rounded-full bg-cocoa-2/80 px-3 py-1.5 text-[.78rem] font-bold text-paper/90 backdrop-blur-sm">Milk, ice, premix, blend</span>
            </div>
            <div>
              <div className={cx(head, 'reveal')}>
                <p className={kickerLight}>Why it sells</p>
                <h2 className={h2Light}>Easy to make.<br /><em>Easy to sell.</em></h2>
                <p className={leadLight}>Cafés want a thick shake that tastes the same every time. That is exactly what they get.</p>
              </div>
              <ul className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
                {WHY.map(([ic, t, d], i) => (
                  <li key={t} className="reveal rounded-[22px] border border-paper/10 bg-paper/5 p-5" style={{ '--i': i } as React.CSSProperties}>
                    <span className="grid size-10 place-items-center rounded-full bg-caramel-2 text-cocoa-2"><Icon name={ic} className="size-5" /></span>
                    <h3 className="mt-4 text-[1.45rem] leading-none uppercase">{t}</h3>
                    <p className="mt-2 text-[.95rem] text-paper/70">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- 4. The range ---------- */}
        <section id="range" className={cx(section, 'bg-cream')}>
          <div className="wrap">
            <div className={cx(head, 'reveal mx-auto text-center [&>p]:mx-auto')}>
              <p className={kicker}>The range</p>
              <h2 className={h2}>Six flavours<br /><em>to distribute.</em></h2>
              <p className={lead}>Hot and cold, for every season. Tap a pack to see the flavour.</p>
            </div>
            <ul className="grid grid-cols-3 gap-[18px] max-[1100px]:grid-cols-2 max-sm:gap-2.5">
              {products.map((p, i) => (
                <li key={p.slug} className="reveal" style={{ '--i': i } as React.CSSProperties}>
                  <a
                    href={url(`products/${p.slug}/`)}
                    className="group relative isolate flex h-full flex-col overflow-hidden rounded-xl px-6 pt-6 pb-7 max-sm:rounded-[22px] max-sm:px-3.5 max-sm:pt-3 max-sm:pb-4 [transition:translate_.4s_var(--ease-brand),box-shadow_.4s] hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(42,22,16,.6)]"
                    style={{ background: p.theme.bg, color: p.theme.ink }}
                  >
                    <div aria-hidden="true" className="relative mx-auto mb-4 h-[240px] w-full max-sm:mb-2 max-sm:h-[160px]">
                      <span className="absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-1/2 rounded-full opacity-60 blur-[6px]" style={{ background: `radial-gradient(circle, ${p.theme.glow}, transparent 68%)` }} />
                      <Pouch p={p} alt="" sizes="200px" className="absolute top-1/2 left-1/2 h-[92%] w-auto -translate-1/2 object-contain drop-shadow-[0_22px_24px_rgba(42,22,16,.35)] transition-transform duration-500 ease-brand group-hover:-rotate-4 group-hover:scale-[1.04]" />
                    </div>
                    <p className="text-[.78rem] font-extrabold tracking-[.14em] uppercase opacity-70 max-sm:text-[.66rem]">{p.serve}</p>
                    <h3 className="mt-1 text-[clamp(1.8rem,2.2vw,2.2rem)] leading-none uppercase max-sm:text-[1.45rem]">{p.short}</h3>
                    <p className="mt-2 text-[.95rem] font-semibold opacity-80 max-sm:text-[.82rem] max-sm:leading-snug">{p.tagline}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[.92rem] font-bold max-sm:text-[.82rem]">See flavour <Icon name="arrow" className="transition-transform duration-300 group-hover:translate-x-1" /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 5. Who we're looking for ---------- */}
        <section className={cx(section, 'bg-paper')}>
          <div className="wrap grid grid-cols-[.8fr_1.2fr] items-center gap-[clamp(30px,5vw,80px)] max-md:grid-cols-1">
            <div className={cx(head, 'reveal')}>
              <p className={kicker}>Who is it for</p>
              <h2 className={h2}>Who is<br /><em>it for?</em></h2>
              <p className={lead}>If you already reach cafés, hotels or restaurants in your area, AE Foods fits right into your bag.</p>
            </div>
            <ul className="grid gap-3">
              {WHO.map(([t, d], i) => (
                <li key={t} className="reveal flex items-start gap-5 rounded-xl border border-line bg-cream p-6 max-sm:gap-4 max-sm:p-5" style={{ '--i': i } as React.CSSProperties}>
                  <span className="grid size-11 flex-none place-items-center rounded-full bg-cocoa text-caramel-2"><Icon name="check" className="size-5" /></span>
                  <div>
                    <h3 className="text-[clamp(1.4rem,2vw,1.7rem)] leading-none uppercase">{t}</h3>
                    <p className="mt-2 font-semibold text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 6. What partners get ---------- */}
        <section className={cx(section, 'relative overflow-hidden bg-cocoa-2 text-paper')}>
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_50%,rgba(227,168,108,.2),transparent_70%)]" />
          <div className="wrap relative">
            <div className={cx(head, 'reveal')}>
              <p className={kickerLight}>What you get</p>
              <h2 className={h2Light}>What partners<br /><em>get from us.</em></h2>
            </div>
            <ol className="grid grid-cols-4 gap-[18px] max-[1100px]:grid-cols-2 max-sm:grid-cols-1">
              {GET.map(([t, d], i) => (
                <li key={t} className="reveal rounded-xl border border-paper/10 bg-paper/5 p-7" style={{ '--i': i } as React.CSSProperties}>
                  <span className="font-display text-[2.6rem] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-caramel-2)]">0{i + 1}</span>
                  <h3 className="mt-4 text-[1.6rem] leading-none uppercase">{t}</h3>
                  <p className="mt-2.5 text-paper/70">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- 7. How it works ---------- */}
        <section id="how" className={cx(section, 'scroll-mt-4 bg-paper')}>
          <div className="wrap">
            <div className={cx(head, 'reveal')}>
              <p className={kicker}>How it works</p>
              <h2 className={h2}>Four steps.<br /><em>All on WhatsApp.</em></h2>
            </div>
            <StepCards steps={STEPS} />
            <div className="reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink variant="wa" size="lg" className="max-sm:w-full" {...wa(DIST_MSG)}><Icon name="wa" /> Start the chat</ButtonLink>
              <p className="font-semibold text-muted-foreground">Margins and other details are shared on WhatsApp only.</p>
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
              <h2 className="text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[.95]">Try it first.</h2>
              <p className="mt-2 max-w-[52ch] text-[1.08rem] font-semibold text-cocoa-2/80">Order a 100 gm trial pack of any flavour for ₹69, make a few shakes, then talk to us about distribution.</p>
            </div>
            <ButtonLink variant="ink" size="lg" className="max-md:w-full" {...wa(TRIAL_MSG, 'sample_whatsapp')}>Order trial pack at just ₹69 <Icon name="arrow" /></ButtonLink>
          </div>
        </section>

        {/* ---------- 9. Partner cafés ---------- */}
        <Partners title="Already on the menu at." text="Cafés and dessert spots already serving shakes made with AE Foods premixes." />

        {/* ---------- 10. FAQs ---------- */}
        <section id="faq" className={cx(section, 'bg-cream')}>
          <div className="wrap grid grid-cols-[.8fr_1.2fr] items-start gap-[clamp(30px,5vw,80px)] max-md:grid-cols-1">
            <div className={cx(head, 'reveal sticky top-[calc(var(--nav-h)+30px)] max-md:static')}>
              <h2 className={h2}>Distributor<br /><em>questions.</em></h2>
              <p className={lead}>Anything else? <a className={link} {...wa(DIST_MSG)}>Ask us on WhatsApp</a>.</p>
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
            <h2 id="final-title" className="mb-5 text-[clamp(3rem,8vw,7rem)] leading-[.95] [&_em]:text-caramel-2">Let’s grow<br /><em>together.</em></h2>
            <p className={cx(leadLight, 'mx-auto')}>Send us your city and what you distribute now. We’ll reply with the details on WhatsApp.</p>
            <div className="mt-[30px] flex justify-center">
              <ButtonLink variant="pop" size="lg" className="max-sm:w-full" {...wa(DIST_MSG)}><Icon name="wa" /> Become a distributor</ButtonLink>
            </div>
            <p className="mt-5 text-[.95rem] text-paper/60">Or call {brand.phoneDisplay}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
