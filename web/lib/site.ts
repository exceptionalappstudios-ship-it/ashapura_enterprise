// Content is shared with the original static build: edit ../src/site-data.mjs and ../src/blog-data.mjs.
import * as data from '../../src/site-data.mjs';
import * as blog from '../../src/blog-data.mjs';

export type Theme = { bg: string; ink: string; accent: string; glow: string };
export type Product = {
  slug: string; name: string; short: string; serve: string; tagline: string; description: string;
  packSizes: string[]; theme: Theme;
};
export type Partner = { name: string; url: string; via: string; logo: string | null };
export type Faq = { q: string; a: string };
export type Testimonial = { placeholder?: boolean; name: string; business: string; location: string; quote: string; photo?: string };
export type Post = { slug: string; title: string; tag: string; excerpt: string; date: string; readMins: number; poster: string; posterAlt: string };

export const brand = data.brand as {
  name: string; legalName: string; description: string; email: string; phoneDisplay: string; address: string;
  social: { instagram: string; facebook: string; youtube: string };
};
export const products = data.products as Product[];
export const faqs = data.faqs as Faq[];
export const testimonials = data.testimonials as Testimonial[];
export const partners = data.partners as Partner[];
export const posts = blog.posts as Post[];
