# AE Foods — premix shake website

Static website for **AE Foods (Ashapura Enterprise)** instant shake premixes: Cold Coco, Coffee Frappe, Vanilla Frappe and Hot Chocolate. It runs on GitHub Pages with no server.

## Structure

| Path | What it is |
| --- | --- |
| `src/site-data.mjs` | All content: products, FAQ, testimonials, partners, contact details |
| `scripts/build.mjs` | Generates every page into `docs/` |
| `docs/` | The published site (GitHub Pages serves this folder) |
| `docs/assets/js/config.js` | **Settings you edit directly**: WhatsApp number, prices, enquiry endpoint, payment link, analytics IDs |
| `docs/assets/css/styles.css` | Design system and all styles |
| `docs/assets/js/main.js` | Animations, cart, checkout, free-sample and bulk-enquiry forms |

## Editing

- **WhatsApp number, prices, analytics:** edit `docs/assets/js/config.js` and commit. No build needed.
- **Text, products, FAQ, testimonials, partners:** edit `src/site-data.mjs`, then run `node scripts/build.mjs` (Node 18+) and commit the updated `docs/`.
- **Partner logos / customer photos:** add files under `docs/assets/img/` and point to them from `src/site-data.mjs`.

Preview locally: `cd docs && python3 -m http.server 8000`, then open http://localhost:8000.

## How orders and enquiries work

- **Free sample** (button in the header, on mobile bar and on every product): name, phone, address, quantity (Free sample / 10+ / 50+ / 100+) and optional flavours. Submitting opens WhatsApp with the request pre-filled.
- **Cart and checkout:** cart is stored in the browser. Checkout collects delivery details and sends the order to WhatsApp with an order ID, then shows a confirmation page. If `PAYMENT_URL` is set (e.g. a Razorpay Payment Page), a "Pay online" button also appears.
- **Bulk enquiry:** validated form. If `ENQUIRY_ENDPOINT` is set (Formspree, Web3Forms, Google Apps Script…), enquiries are POSTed there as JSON; otherwise they open in WhatsApp.

## Placeholders still to fill

Anything shown with a dashed "to be confirmed" tag on the site, plus:

- WhatsApp number (`config.js`)
- Prices, and pack sizes for Coffee Frappe and Vanilla Frappe
- Ingredients, nutrition, shelf life, preparation ratios
- Real testimonials, customer photos and partner logos
- Email, phone, address, social links, privacy policy and terms

Only facts printed on the pack fronts are used; nothing about price, ingredients, nutrition or certifications has been invented.

## Publishing

The live site is served by GitHub Pages from the `gh-pages` branch, which holds the contents of `docs/`. After changing anything, publish with:

```sh
node scripts/build.mjs            # only if you edited src/ or scripts/
git subtree split --prefix docs -b gh-pages-tmp
git push -f origin gh-pages-tmp:gh-pages && git branch -D gh-pages-tmp
```

Live URL: https://exceptionalappstudios-ship-it.github.io/ashapura_enterprise/
