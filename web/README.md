# AE Foods website: Next.js + Tailwind CSS + shadcn/ui

The home page of the AE Foods site, rebuilt with Next.js (App Router, static export),
Tailwind CSS v4 and shadcn/ui. Content, layout, look and animations match the original
static home page in `docs/index.html`.

## Run it

```bash
cd web
npm install
npm run dev      # http://localhost:3000/ashapura_enterprise/
npm run build    # static site in web/out/
```

## Where things live

| What | Where |
| --- | --- |
| Text, products, FAQs, partners | `../src/site-data.mjs` (shared with the old build) |
| Blog posts | `../src/blog-data.mjs` |
| WhatsApp number, prices, analytics IDs | `lib/config.ts` |
| Images, video, scroll frames | `../docs/assets` (linked as `public/assets`) |
| Brand colours, fonts, radii, keyframes | `app/globals.css` (`@theme`) |
| shadcn/ui tokens (mapped to the brand palette) | `app/globals.css` (`:root` and `.dark`) |
| Home page sections | `app/page.tsx` |
| Interactive parts (wheel, scroll film, FAQ, ribbon...) | `components/home/*` (client components) |
| Brand buttons and type styles | `components/brand.tsx` |
| shadcn/ui components | `components/ui/*` (add more with `npx shadcn@latest add <name>`) |

## Hosting

`next.config.ts` exports a static site with `basePath: '/ashapura_enterprise'` for GitHub Pages.
Only the home page is converted so far; its links to other pages (products, blog, bulk orders...)
point at the existing static pages, so a deploy copies `web/out/` over `docs/` output.
