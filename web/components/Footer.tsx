import { brand, products } from '@/lib/site';
import { url, waUrl } from '@/lib/helpers';
import { Icon } from './brand';

const h3 = 'mb-4 font-body text-[.76rem] tracking-[.16em] text-caramel-2 uppercase';
const ul = 'grid gap-2.5 text-[.95rem] [&_a:hover]:text-paper';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cocoa-2 pt-20 text-paper/76">
      <div className="wrap grid grid-cols-[1.6fr_1fr_1fr_1.2fr] gap-10 border-b border-paper/10 pb-[50px] max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-[30px]">
        <div>
          <img src={url('assets/img/logo-320.webp')} width={88} height={88} alt="AE Foods logo" loading="lazy" />
          <p className="mt-[18px] mb-5 max-w-[38ch] text-[.95rem]">{brand.description}</p>
          <div className="flex gap-2.5">
            {([['insta', 'Instagram', brand.social.instagram], ['fb', 'Facebook', brand.social.facebook], ['yt', 'YouTube', brand.social.youtube]] as const).map(([i, l, h]) => (
              <a key={i} href={h} aria-label={l} className="grid size-[42px] place-items-center rounded-full border border-paper/20 transition-colors duration-300 hover:border-caramel hover:bg-caramel hover:text-cocoa-2">
                <Icon name={i} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className={h3}>Products</h3>
          <ul className={ul}>{products.map((p) => <li key={p.slug}><a href={url(`products/${p.slug}/`)}>{p.short}</a></li>)}</ul>
        </div>
        <div>
          <h3 className={h3}>Company</h3>
          <ul className={ul}>
            <li><a href={url('about/')}>About us</a></li>
            <li><a href={url('contact/')}>Contact us</a></li>
            <li><a href={url('bulk-orders/')}>Bulk orders</a></li>
            <li><a href={url('bulk-orders/')}>Become a distributor</a></li>
            <li><a href={url('blog/')}>Blog</a></li>
            <li><a href={url('#faq')}>FAQ</a></li>
          </ul>
        </div>
        <div>
          <h3 className={h3}>Get in touch</h3>
          <ul className={`${ul} [&_a]:inline-flex [&_a]:items-center [&_a]:gap-2`}>
            <li><a href={waUrl()} target="_blank" rel="noopener"><Icon name="wa" /> WhatsApp us</a></li>
            <li><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
            <li><a href="tel:+919898020939">{brand.phoneDisplay}</a></li>
            <li>{brand.address}</li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2.5 py-6 text-[.85rem] opacity-75">
        <p>© {new Date().getFullYear()} {brand.name} · {brand.legalName}. All rights reserved.</p>
        <p><a href={url('privacy/')} className="hover:text-paper">Privacy policy</a> · <a href={url('terms/')} className="hover:text-paper">Terms &amp; conditions</a></p>
      </div>
      <div aria-hidden="true" className="-mb-[.1em] text-center font-display text-[clamp(5rem,21vw,20rem)] leading-[.8] tracking-[-.04em] text-[rgba(201,139,78,.14)] italic select-none">
        AE FOODS
      </div>
    </footer>
  );
}
