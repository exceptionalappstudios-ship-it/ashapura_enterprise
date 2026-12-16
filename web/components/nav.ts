import { url } from '@/lib/helpers';

export const NAV: [string, string][] = [
  ['Flavours', '#flavours'],
  ['How it works', '#how-it-works'],
  ['For business', '#business'],
  ['Bulk orders', 'bulk-orders/'],
  ['Distributor', 'distributor/'],
  ['FAQ', '#faq'],
  ['Blog', 'blog/'],
];
// On the home page, # links stay on the page; other links go to the rest of the site
export const navHref = (h: string, home = true) => (h.startsWith('#') ? (home ? h : url(h)) : url(h));
