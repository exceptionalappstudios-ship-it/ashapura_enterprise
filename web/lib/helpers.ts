import { config } from './config';
import { products, type Product } from './site';

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
/** URL for a file in public/ or a page of the site */
// Assets can come from another base (used by the preview build, which shares the live site's assets)
const ASSETS = process.env.NEXT_PUBLIC_ASSET_BASE ?? BASE;
export const url = (p = '') => {
  const clean = p.replace(/^\//, '');
  return `${clean.startsWith('assets/') ? ASSETS : BASE}/${clean}`;
};

const waNumber = config.WHATSAPP_NUMBER.replace(/\D/g, '');
export const waUrl = (text = 'Hi AE Foods!') =>
  waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`;
export const trialText = (flavour?: string) =>
  `Hi AE Foods, I'd like to order the 100 gm trial pack (₹79)${flavour ? ` of ${flavour}` : ''}. Please share the details.`;
export const orderText = (name: string, size?: string) =>
  `Hi AE Foods, I'd like to order ${name}${size ? ` (${size})` : ''}. Please share the price and delivery details.`;

export const priceLabel = (slug: string) => {
  const v = Object.values(config.PRICES[slug] || {}).find((x) => x != null);
  return typeof v === 'number' ? '₹' + v.toLocaleString('en-IN') : 'Price on request';
};

export const bySlug = (s: string) => products.find((p) => p.slug === s) as Product;
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
export const fmtDate = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
