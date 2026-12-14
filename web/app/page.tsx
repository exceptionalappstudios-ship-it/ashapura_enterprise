import type { Metadata } from 'next';
import { Fragment } from 'react';
import { brand, faqs, partners, posts, products } from '@/lib/site';
import { bySlug, cx, fmtDate, orderText, priceLabel, trialText, url, waUrl } from '@/lib/helpers';
import { SITE_URL } from './layout';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Glass, Photo, Pouch, countFrames, hasScene } from '@/components/Pouch';
import { Arrow, ButtonLink, Icon, h2, h2Light, head, kicker, kickerLight, lead, leadLight, link, section } from '@/components/brand';
import BurstVideo from '@/components/home/BurstVideo';
import Ribbon from '@/components/home/Ribbon';
import Stretch from '@/components/home/Stretch';
import FlavourWheel from '@/components/home/FlavourWheel';
import HowItWorks from '@/components/home/HowItWorks';
import TasteVideo from '@/components/home/TasteVideo';
import FaqList from '@/components/home/FaqList';
import FinalPouches from '@/components/home/FinalPouches';
import Duo from '@/components/home/Duo';

const title = 'AE Foods | Instant Shake Premixes: Cold Coco, Frappe & Hot Chocolate';
const description =
  'Instant milkshake premixes by AE Foods: Cold Coco, Coffee Frappe, Vanilla Frappe and Hot Chocolate. Ready in minutes at home, plus bulk shake premix supply for cafés, restaurants and distributors.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: SITE_URL },
  openGraph: { title, description, url: SITE_URL },
  twitter: { title, description },
};

const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'Organization', name: brand.name, legalName: brand.legalName, url: SITE_URL, logo: SITE_URL + 'assets/img/logo-512.png', description: brand.description },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.filter((f) => !/\[/.test(f.a)).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
];

const check = <Icon name="check" className="mt-[3px] size-5 flex-none text-caramel" />;
const wa = (text: string) => ({ href: waUrl(text), target: '_blank', rel: 'noopener' });

export default function Home() {
  const p0 = products[0];
  const frappe = bySlug('coffee-frappe');
  const cocoFrames = countFrames('coco');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main">
        {/* ---------- Hero: pack in front of a short chocolate burst ---------- */}
        <section data-hb aria-label="AE Foods Cold Coco" className="group/hb relative isolate grid min-h-screen min-h-svh overflow-hidden bg-cocoa-2 text-paper max-md:min-h-0">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_70%_0%,rgba(227,168,108,.32),transparent_70%),radial-gradient(50%_45%_at_70%_55%,rgba(110,60,30,.35),transparent_75%)]" />
          <div className="wrap grid grid-cols-2 items-center gap-[30px] pt-[calc(var(--nav-h)+10px)] pb-10 max-md:grid-cols-1 max-md:content-start max-md:gap-1.5 max-md:pt-[calc(var(--nav-h)-6px)] max-md:pb-[44px]">
            <div className="relative grid h-[min(78svh,700px)] place-items-center max-md:h-[52svh] max-md:max-h-[470px]">
              <BurstVideo src={url('assets/img/hero/burst.mp4')} />
              <div className="relative z-1 aspect-[990/1511] h-[74%] animate-hb-in [transform:rotate(-6deg)] group-data-burst/hb:animate-hb-burst motion-reduce:animate-none">
                <Pouch p={p0} className="size-full object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,.6)]" eager sizes="(max-width: 900px) 220px, 380px" alt="AE Foods Instant Cold Coco premix pouch" />
              </div>
            </div>
            <div className="enter -order-1 max-w-[600px] max-md:order-none max-md:mx-auto max-md:text-center">
              <p className={cx(kickerLight, 'max-md:hidden')}>AE Foods · Instant shake premix</p>
              <h1 className="mt-2 mb-[22px] text-[clamp(2.8rem,6.2vw,5.6rem)] leading-none max-md:mb-1 max-md:text-[clamp(2.4rem,11vw,3.4rem)] [&_em]:text-caramel-2">
                Café-style shakes,<br /><em>ready in minutes.</em>
              </h1>
              <p className="max-w-[46ch] text-[clamp(1.02rem,1.3vw,1.15rem)] text-paper/74 max-md:hidden">
                Add milk, mix and pour. Thick, creamy shakes at home in a few minutes, and an easy shake menu for your café.
              </p>
              <div className="mt-[30px] flex flex-wrap gap-3 max-md:mt-[18px] max-md:flex-col max-md:gap-2.5">
                <ButtonLink variant="pop" size="lg" className="max-md:w-full max-md:py-5 max-md:text-[1.12rem]" {...wa(trialText())} data-track="sample_whatsapp">
                  <span>Order trial pack at just ₹79</span>
                  <Icon name="arrow" className="ml-1 size-5 transition-transform duration-300 ease-brand group-hover:translate-x-1" />
                </ButtonLink>
                <ButtonLink variant="ghostLight" size="lg" href="#flavours" className="max-md:w-full max-md:py-3.5 max-md:text-base">Explore flavours</ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <Ribbon />
        <Stretch />

        {/* ---------- Pick your favourite ---------- */}
        <FlavourWheel
          head={
            <div className="wrap reveal relative z-3 text-center">
              <h2 className={h2}>Pick your favourite.</h2>
              <p className={cx(lead, 'mx-auto mt-3.5 text-inherit! opacity-75')}>Four instant premixes. One scoop, a glass of milk and you’re done.</p>
            </div>
          }
          items={products.map((p) => ({
            name: p.name, short: p.short, serve: p.serve, tagline: p.tagline,
            href: url(`products/${p.slug}/`),
            meta: (
              <>
                {p.packSizes.length ? p.packSizes.join(' · ') : <span className="tbc text-inherit!">Pack size to be confirmed</span>} · <span>{priceLabel(p.slug)}</span> · Trial pack 100 gm, ₹79
              </>
            ),
            orderHref: waUrl(orderText(p.name, p.packSizes[0])),
            trialHref: waUrl(trialText(p.short)),
            bg: p.theme.bg, ink: p.theme.ink, acc: p.theme.accent,
            duo: <Duo p={p} sizes="(max-width: 700px) 70vw, 420px" />,
          }))}
        />

        {/* ---------- How it works ---------- */}
        <HowItWorks
          frames={cocoFrames}
          base={url('assets/img/coco/')}
          poster={url('assets/img/coco/poster.webp')}
          pack={<Pouch p={frappe} className="size-full object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,.55)]" sizes="160px" alt="" />}
        />

        {/* ---------- Taste banner ---------- */}
        <section aria-label="Taste" className="relative isolate grid min-h-[min(86vh,820px)] items-center overflow-hidden bg-cocoa-2 text-paper max-md:min-h-[620px] max-md:items-end max-md:pb-[60px] before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(180deg,rgba(27,13,8,.1)_20%,rgba(27,13,8,.92)_75%)] before:content-[''] md:before:bg-[linear-gradient(90deg,rgba(27,13,8,.9)_0%,rgba(27,13,8,.4)_40%,rgba(27,13,8,0)_60%)]">
          <div aria-hidden="true" className="absolute inset-0 -z-20 md:left-auto md:w-[min(66%,calc(min(86vh,820px)*1.9))] md:[mask-image:linear-gradient(90deg,transparent,#000_22%)]">
            <Photo name="hero-splash" className={media} />
            {hasScene('hero-loop.mp4') && <TasteVideo src={url('assets/img/scenes/hero-loop.mp4')} className={media} />}
          </div>
          <div className="wrap reveal [&>*]:max-w-[520px]">
            <h2 className="mb-[18px] text-[clamp(2.8rem,6.4vw,5.6rem)] [&_em]:text-caramel-2">Thick. Creamy.<br /><em>Seriously good.</em></h2>
            <p className="mb-7! text-[1.1rem] text-paper/76">The shake you’d order at a café, made at home or at your counter in a few minutes.</p>
            <ButtonLink variant="caramel" size="lg" {...wa("Hi AE Foods, I'd like to place an order.")} data-track="order_whatsapp"><Icon name="wa" /> Order now</ButtonLink>
          </div>
        </section>

        {/* ---------- For shake lovers / business owners ---------- */}
        <section id="business" className="py-[clamp(80px,10vw,140px)] pt-[clamp(70px,9vw,130px)]">
          <div className="wrap grid grid-cols-2 gap-5 max-md:grid-cols-1">
            <article className={cx(panel, 'group/aud bg-beige text-ink max-md:pb-[300px]')}>
              <p className={kicker}>For shake lovers</p>
              <h3 className={panelH3}>Your favourite shakes, whenever you crave them.</h3>
              <ul className="grid max-w-[26ch] gap-2.5 font-semibold">
                {['Just add milk and blend', 'Ready in a few minutes', 'Four flavours, hot and cold'].map((t) => <li key={t} className="flex items-start gap-2.5">{check} {t}</li>)}
              </ul>
              <div aria-hidden="true" className="absolute -right-2.5 -bottom-10 -z-10 h-[70%] w-[62%] max-md:right-[4%] max-md:-bottom-[30px] max-md:h-[280px] max-md:w-[92%]">
                {products.slice(0, 3).map((p, i) => (
                  <div key={p.slug} className={cx('absolute bottom-0 w-[46%] origin-bottom transition-transform duration-800 ease-brand', FAN[i])}>
                    <Pouch p={p} alt="" sizes="200px" className="drop-shadow-[0_24px_24px_rgba(42,22,16,.3)]" />
                  </div>
                ))}
              </div>
            </article>
            <article className={cx(panel, 'bg-cocoa text-paper')} style={{ '--i': 1 } as React.CSSProperties}>
              <p className={kickerLight}>For business owners</p>
              <h3 className={cx(panelH3, 'max-w-[19ch]!')}>Put shakes on your menu without the complicated prep.</h3>
              <ul className="mb-[34px] grid gap-2.5 font-semibold">
                {['The same shake every time, whoever makes it', 'New staff learn it in minutes', 'Bulk supply for cafés and distributors'].map((t) => <li key={t} className="flex items-start gap-2.5">{check} {t}</li>)}
              </ul>
              {partners.length > 0 && (
                <div className="mt-auto border-t border-paper/14 pt-[34px]">
                  <p className="mb-3.5! text-[.78rem] font-extrabold tracking-[.16em] text-caramel-2 uppercase">Already served at</p>
                  <ul className="flex flex-wrap gap-2.5">
                    {partners.map((pt) => (
                      <li key={pt.name}>
                        <a href={pt.url} target="_blank" rel="noopener" className="inline-block rounded-full border border-paper/22 px-4 py-2.5 font-display text-[1.15rem] tracking-[.02em] text-paper uppercase transition-colors duration-300 hover:border-caramel hover:bg-caramel hover:text-cocoa">
                          {pt.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </div>
        </section>

        {/* ---------- Start a shake business ---------- */}
        <section id="start-business" className="relative isolate overflow-hidden bg-cocoa-2 py-[clamp(90px,11vw,160px)] text-paper">
          <div aria-hidden="true" className="absolute inset-0 -z-10 after:absolute after:inset-0 after:bg-[linear-gradient(90deg,var(--color-cocoa-2)_30%,rgba(27,13,8,.7))] after:content-['']">
            <Photo name="lineup" className="size-full object-cover opacity-28" />
          </div>
          <div className="wrap grid grid-cols-2 items-center gap-[clamp(30px,6vw,90px)] max-md:grid-cols-1">
            <div className="reveal">
              <h2 className={h2Light}>Your shake business<br /><em>could start here.</em></h2>
              <p className={cx(leadLight, 'mt-[18px] mb-0!')}>Thinking of starting a shake counter or a small café? Our premixes keep the menu simple, so you can focus on your customers.</p>
            </div>
            <ul className="grid">
              {BIZ.map(([t, d], i) => (
                <li key={t} className="reveal flex gap-5 border-b border-paper/12 py-5 first:border-t" style={{ '--i': i } as React.CSSProperties}>
                  <span className="min-w-[2.2ch] font-display text-[1.1rem] text-caramel-2 italic">0{i + 1}</span>
                  <div>
                    <h3 className="mb-0.5 text-[1.45rem]">{t}</h3>
                    <p className="text-[.96rem] text-paper/66">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- The problems we fixed ---------- */}
        <section
          id="why-ae-foods"
          className={cx(
            section,
            'relative overflow-hidden bg-[radial-gradient(90%_70%_at_22%_40%,#4a2a1c_0%,var(--color-cocoa)_45%,var(--color-cocoa-2)_100%)] text-cream',
            "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(rgba(227,168,108,.09)_1px,transparent_1.5px)] before:bg-size-[22px_22px] before:[mask-image:linear-gradient(90deg,transparent,#000_60%)] before:content-['']",
          )}
        >
          <div className="wrap relative grid grid-cols-[.9fr_1.1fr] items-center gap-[clamp(30px,5vw,80px)] max-md:grid-cols-1 max-md:gap-0">
            <div aria-hidden="true" className="reveal relative h-[clamp(440px,46vw,620px)] max-md:mx-auto max-md:mt-2 max-md:-mb-2.5 max-md:h-[340px] max-md:w-full max-md:max-w-[420px] max-sm:h-[300px]">
              <span className="absolute top-[52%] left-1/2 aspect-square w-[82%] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgba(227,168,108,.45),rgba(201,139,78,.12)_45%,transparent_70%)] blur-[10px]" />
              <Pouch p={frappe} alt="" sizes="(max-width: 700px) 40vw, 260px" className="absolute bottom-[6%] left-[6%] h-auto w-[46%] animate-fix-float [transform:rotate(-8deg)] drop-shadow-[0_30px_40px_rgba(0,0,0,.55)] motion-reduce:animate-none" />
              <Glass p={frappe} sizes="(max-width: 700px) 45vw, 340px" className="absolute right-[4%] bottom-[6%] h-auto w-[52%] animate-fix-float-late drop-shadow-[0_30px_40px_rgba(0,0,0,.55)] motion-reduce:animate-none" />
              <span className={cx(tag, 'top-[12%] right-[8%] rotate-6 bg-caramel-2 max-md:top-[6%] max-md:right-[4%]')}>Thick</span>
              <span className={cx(tag, 'top-[30%] left-[2%] -rotate-7 bg-cream max-md:top-[2%] max-md:left-[4%]')}>Smooth</span>
            </div>
            <div className="max-md:order-first">
              <div className={cx(head, 'reveal')}>
                <p className={kickerLight}>Why cafés switch to AE Foods</p>
                <h2 className={cx(h2Light, 'text-cream!')}>The problems<br /><em>we fixed.</em></h2>
              </div>
              <ol className="mt-[34px] grid gap-3 max-md:mt-[26px]">
                {FIXES.map(([before, t, line], i) => (
                  <li
                    key={t}
                    className="reveal grid grid-cols-[auto_1fr_auto] items-center gap-[18px] rounded-[22px] border border-paper/10 bg-paper/5 px-[22px] py-[18px] backdrop-blur-[6px] [transition:opacity_.9s_var(--ease-brand),transform_1s_var(--ease-brand),background-color_.4s,border-color_.4s,translate_.5s_var(--ease-brand)] hover:translate-x-1.5 hover:border-[rgba(227,168,108,.45)] hover:bg-paper/9 max-sm:gap-3.5 max-sm:rounded-[18px] max-sm:px-4 max-sm:py-[15px]"
                    style={{ '--i': i } as React.CSSProperties}
                  >
                    <span className="min-w-[2ch] font-display text-[2.4rem] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-caramel-2)] max-sm:text-[1.9rem]">0{i + 1}</span>
                    <div className="min-w-0">
                      <p className="m-0! mb-1! text-[.86rem] text-[rgba(247,239,230,.5)]"><s className="decoration-[rgba(227,120,100,.85)] decoration-2">{before}</s></p>
                      <h3 className="m-0 p-0 text-[clamp(1.45rem,2vw,1.9rem)] leading-none text-cream uppercase max-sm:text-[1.35rem]">{t}</h3>
                      <p className="mt-1.5 mb-0 text-[.95rem] font-semibold text-[rgba(247,239,230,.72)] max-sm:text-[.88rem]">{line}</p>
                    </div>
                    <span className="grid size-[38px] place-items-center rounded-full bg-caramel-2 text-cocoa-2 max-sm:size-[30px]">
                      <Icon name="check" className="size-[18px] max-sm:size-3.5" />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- Partners ---------- */}
        {partners.length > 0 && (
          <section id="partners" className="overflow-hidden bg-paper py-[clamp(80px,9vw,130px)]">
            <div className="wrap">
              <div className={cx(head, 'reveal max-w-[640px]')}>
                <p className={kicker}>Our partners</p>
                <h2 className={h2}>On the menu at.</h2>
                <p className={lead}>Cafés and dessert spots already serving shakes made with AE Foods premixes.</p>
              </div>
              <ul className="mt-10 grid grid-cols-3 gap-[18px] max-md:grid-cols-1">
                {partners.map((pt, i) => (
                  <li key={pt.name} className="reveal" style={{ '--i': i } as React.CSSProperties}>
                    <a
                      href={pt.url}
                      target="_blank"
                      rel="noopener"
                      className="group flex h-full flex-col items-start gap-3.5 rounded-xl border border-line bg-cream px-7 py-[30px] text-ink transition-[translate,box-shadow,background-color] duration-[450ms] ease-brand hover:-translate-y-1.5 hover:bg-beige hover:shadow-[0_24px_40px_-24px_rgba(42,22,16,.45)] max-md:flex-row max-md:flex-wrap max-md:items-center max-md:p-5"
                    >
                      <span aria-hidden="true" className="grid size-[84px] place-items-center overflow-hidden rounded-full bg-cocoa font-display text-[2rem] tracking-[.02em] text-caramel-2 uppercase max-md:size-16 max-md:text-[1.5rem]">
                        {pt.logo ? <img src={url(pt.logo)} alt="" loading="lazy" className="size-full bg-white object-cover" /> : pt.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2)}
                      </span>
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
        )}

        {/* ---------- From the blog ---------- */}
        <section id="blog" className={cx(section, 'bg-cream')}>
          <div className="wrap">
            <div className="reveal mb-9 flex items-end justify-between gap-5">
              <h2 className={h2}>From the <em>blog.</em></h2>
              <a className={cx(link, 'font-bold')} href={url('blog/')}>All posts</a>
            </div>
            <div className="grid grid-cols-3 gap-[clamp(18px,2.4vw,32px)] max-blog:grid-cols-2 max-sm:grid-cols-1">
              {posts.map((p, i) => (
                <article key={p.slug} className="group reveal flex flex-col overflow-hidden rounded-lg border border-line bg-paper shadow-[0_18px_40px_-28px_rgba(42,22,16,.45)] [transition:opacity_.9s_var(--ease-brand),transform_1s_var(--ease-brand),translate_.45s_var(--ease-brand),box-shadow_.45s_var(--ease-brand)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(42,22,16,.55)]" style={{ '--i': i } as React.CSSProperties}>
                  <a className="block aspect-video overflow-hidden bg-cocoa" href={url(`blog/${p.slug}/`)} tabIndex={-1} aria-hidden="true">
                    <img
                      className="size-full object-cover transition-transform duration-800 ease-brand group-hover:scale-105"
                      src={url(`assets/img/blog/${p.poster}-1600.webp`)}
                      srcSet={`${url(`assets/img/blog/${p.poster}-800.webp`)} 800w, ${url(`assets/img/blog/${p.poster}-1600.webp`)} 1600w`}
                      sizes="(max-width: 700px) 100vw, 380px"
                      width={1600}
                      height={905}
                      alt={p.posterAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <div className="flex flex-1 flex-col gap-2 px-6 pt-[22px] pb-[26px] [&_p]:m-0">
                    <p className="text-[.98rem] font-bold tracking-[.14em] text-muted-foreground uppercase">{p.tag}</p>
                    <h2 className="text-[clamp(1.4rem,2vw,1.7rem)] leading-[1.08] text-cocoa"><a className="hover:text-mocha" href={url(`blog/${p.slug}/`)}>{p.title}</a></h2>
                    <p className="text-[.98rem] text-muted-foreground">{p.excerpt}</p>
                    <p className="mt-auto! pt-2.5 text-[.84rem] font-bold text-mocha">{fmtDate(p.date)} · {p.readMins} min read</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Bulk ---------- */}
        <section id="enquiry" className="overflow-hidden bg-cocoa-2 py-[clamp(80px,10vw,140px)] text-center text-paper">
          <div className="wrap group reveal grid grid-cols-[minmax(0,1fr)] justify-items-center gap-[30px]">
            <div aria-hidden="true" className="mb-1.5 flex w-full justify-center max-sm:mt-2.5 max-sm:mb-3.5">
              {products.map((p, i) => (
                <div
                  key={p.slug}
                  style={{ '--i': i } as React.CSSProperties}
                  className="-mx-4 w-[clamp(140px,17vw,240px)] [transform:rotate(calc((var(--i)-1.5)*9deg))_translateY(calc(var(--i)*(3-var(--i))*-6px))] drop-shadow-[0_18px_20px_rgba(0,0,0,.45)] transition-transform duration-600 ease-brand group-hover:[transform:rotate(calc((var(--i)-1.5)*13deg))_translateY(calc(var(--i)*(3-var(--i))*-10px))] max-sm:-mx-[8vw] max-sm:w-[42vw]"
                >
                  <Pouch p={p} alt="" sizes="140px" />
                </div>
              ))}
            </div>
            <h2 className="m-0 text-[clamp(2.8rem,6vw,5.2rem)] leading-[.95] text-paper [&_em]:text-caramel-2">Need it in bulk?<br /><em>Let’s talk.</em></h2>
            <ButtonLink variant="wa" size="lg" {...wa("Hi AE Foods, I'd like to discuss a bulk order.")} data-track="bulk_whatsapp"><Icon name="wa" /> Chat on WhatsApp</ButtonLink>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className={section}>
          <div className="wrap grid grid-cols-[.8fr_1.2fr] items-start gap-[clamp(30px,5vw,80px)] max-md:grid-cols-1">
            <div className={cx(head, 'reveal sticky top-[calc(var(--nav-h)+30px)] max-md:static')}>
              <h2 className={h2}>Questions,<br />answered.</h2>
              <p className={lead}>Still curious? <a className={link} {...wa('Hi AE Foods!')}>Message us on WhatsApp</a>.</p>
            </div>
            <FaqList
              items={faqs.map((f) => ({
                q: f.q,
                a: f.a.split(/\[(.+?)\]/g).map((part, i) => (i % 2 ? <span key={i} className="tbc">{part}</span> : <Fragment key={i}>{part}</Fragment>)),
              }))}
            />
          </div>
        </section>

        {/* ---------- Final call to action ---------- */}
        <section
          aria-labelledby="final-title"
          className="relative isolate grid min-h-[640px] items-center overflow-hidden bg-cocoa-2 py-[clamp(100px,12vw,160px)] text-center text-paper before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(70%_70%_at_50%_40%,rgba(27,13,8,.75),rgba(27,13,8,.45)_70%),linear-gradient(180deg,rgba(27,13,8,.2),rgba(27,13,8,.7))] before:content-['']"
        >
          <FinalPouches pouches={products.map((p) => <Pouch key={p.slug} p={p} alt="" sizes="220px" className="drop-shadow-[0_26px_26px_rgba(0,0,0,.5)]" />)} />
          <div className="wrap reveal">
            <h2 id="final-title" className="mb-5 text-[clamp(3rem,8vw,7rem)] leading-[.95] [&_em]:text-caramel-2">A little mix.<br /><em>A lot of happiness.</em></h2>
            <p className={cx(leadLight, 'mx-auto')}>Pick a flavour for home, or talk to us about stocking your café.</p>
            <div className="mt-[30px] flex flex-wrap justify-center gap-3 max-sm:[&>a]:basis-full">
              <ButtonLink variant="caramel" size="lg" href={url('products/')}>Shop products <Arrow /></ButtonLink>
              <ButtonLink variant="ghostLight" size="lg" href={url('bulk-orders/')}>Bulk enquiry</ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

const media = 'absolute inset-0 size-full object-cover object-[74%_0%] md:object-[88%_12%]';
const panel = 'reveal relative isolate flex min-h-[520px] flex-col overflow-hidden rounded-xl p-[clamp(30px,4vw,56px)] max-md:min-h-0';
const panelH3 = 'mb-[22px] max-w-[14ch] text-[clamp(2rem,3.2vw,2.9rem)] leading-[.98] uppercase';
const tag = 'absolute rounded-full px-4 py-2 font-display text-[clamp(1rem,1.5vw,1.3rem)] tracking-[.04em] text-cocoa-2 uppercase shadow-[0_12px_30px_-10px_rgba(0,0,0,.6)]';
// three pouches fanned in the "For shake lovers" panel; they spread on hover
const FAN = [
  'left-0 [transform:rotate(-14deg)_translateY(10px)] group-hover/aud:[transform:rotate(-18deg)_translate(-10px,0)]',
  'left-[27%] z-2 [transform:rotate(-2deg)_translateY(-30px)] group-hover/aud:[transform:rotate(0deg)_translateY(-46px)]',
  'left-[54%] [transform:rotate(12deg)_translateY(6px)] group-hover/aud:[transform:rotate(16deg)_translate(10px,0)]',
];
const BIZ: [string, string][] = [
  ['Easy preparation', 'Just add milk. New staff learn it in minutes.'],
  ['Four flavours, hot & cold', 'A fuller menu from a single supplier.'],
  ['Consistent every cup', 'Same taste, every order, every outlet.'],
  ['Made for food outlets', 'Cafés, juice shops, kiosks and restaurants.'],
  ['Bulk supply', 'Order in the quantities your business needs.'],
];
const FIXES: [string, string, string][] = [
  ['Thin, watery coffee shakes', 'Thick, every time.', 'A proper café style thick shake.'],
  ['Milk, ice and coffee splitting', 'Stays mixed.', 'Smooth from the first sip to the last.'],
  ['An extra scoop of ice cream', 'No ice cream needed.', 'Creamy on its own.'],
  ['Shakes loaded with sugar', 'Sweetened naturally.', 'Jaggery powder or monk fruit instead of sugar.'],
];
