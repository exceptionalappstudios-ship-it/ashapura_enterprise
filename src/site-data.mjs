// ---------------------------------------------------------------------------
// AE Foods — site content.
// Everything here is editable. Anything marked TODO / "to be confirmed" is a
// placeholder waiting for real information from the brand. Do NOT replace
// placeholders with guesses: prices, ingredients, nutrition, certifications,
// testimonials and partners must come from AE Foods.
// ---------------------------------------------------------------------------

export const brand = {
  name: 'AE Foods',
  legalName: 'Ashapura Enterprise',
  tagline: 'Delicious shakes. Ready in minutes. Business opportunities in every pack.',
  description:
    'AE Foods by Ashapura Enterprise makes instant shake premixes: Cold Coco, Coffee Frappe, Choco Frappe, Mocha Coffee, Vanilla Frappe and Hot Chocolate. For your kitchen at home, and for cafés, restaurants and food businesses.',
  // TODO: replace with real contact details
  email: 'hello@example.com',
  phoneDisplay: '+91 98980 20939',
  address: 'Address to be confirmed',
  social: {
    instagram: '#', // TODO: Instagram URL
    facebook: '#', // TODO: Facebook URL
    youtube: '#', // TODO: YouTube URL
  },
};

// Facts below are taken only from what is printed on the front of each pack.
export const products = [
  {
    slug: 'cold-coco',
    name: 'Cold Coco Premix',
    short: 'Cold Coco',
    word: 'COLD COCO',
    kicker: 'Instant',
    flavour: 'Chocolate',
    serve: 'Chilled',
    tagline: 'Thick, chilled and seriously chocolatey.',
    description:
      'The classic Indian café favourite, made easy. Our instant Cold Coco premix gives you a thick, refreshing chocolate shake. Top it with choco chips and serve it ice cold.',
    benefit: 'A café-favourite chocolate classic your customers already love.',
    packClaims: ['Thick & refreshing', 'Enjoy with choco chips', 'Instant & easy', 'Thick & creamy', 'Premium quality'],
    packSizes: ['500 gm'],
    prep: null, // TODO: confirm preparation method & ratio (e.g. grams of premix per ml of chilled milk)
    theme: { bg: '#F3C335', ink: '#3B1E12', accent: '#7A3E1D', glow: '#FFD95A' },
  },
  {
    slug: 'coffee-frappe',
    name: 'Coffee Frappe Premix',
    short: 'Coffee Frappe',
    word: 'FRAPPE',
    kicker: 'Instant',
    flavour: 'Coffee',
    serve: 'Chilled & blended',
    tagline: 'Café-style coffee frappe, thick and creamy.',
    description:
      'Bold coffee meets creamy indulgence. Just add chilled milk, blend and enjoy a café-style coffee frappe. Finish it with whipped cream and a dusting of cocoa.',
    benefit: 'A café-style frappe on your menu without a barista or complicated prep.',
    packClaims: ['Just add chilled milk, blend & enjoy', 'Café style, thick & creamy', 'Instant & easy', 'Smooth & creamy', 'Premium quality'],
    packSizes: [], // TODO: confirm pack size(s)
    prep: ['Add chilled milk to the premix.', 'Blend.', 'Enjoy.'],
    theme: { bg: '#E9D8BF', ink: '#2E180F', accent: '#6B4029', glow: '#C58A50' },
  },
  {
    slug: 'vanilla-frappe',
    name: 'Vanilla Frappe Premix',
    short: 'Vanilla Frappe',
    word: 'VANILLA',
    kicker: 'Instant',
    flavour: 'Vanilla',
    serve: 'Chilled & blended',
    tagline: 'Smooth, creamy, café-style vanilla.',
    description:
      'Soft, creamy and comforting. Just add chilled milk, blend and enjoy a café-style vanilla frappe that is thick, smooth and endlessly sippable.',
    benefit: 'A crowd-pleasing classic that suits every age group and every menu.',
    packClaims: ['Just add chilled milk, blend & enjoy', 'Café style, thick & creamy', 'Instant & easy', 'Smooth & creamy', 'Premium quality'],
    packSizes: [], // TODO: confirm pack size(s)
    prep: ['Add chilled milk to the premix.', 'Blend.', 'Enjoy.'],
    theme: { bg: '#F2E7D0', ink: '#3A2414', accent: '#A9823F', glow: '#E8C98A' },
  },
  {
    slug: 'hot-chocolate',
    name: 'Hot Chocolate Premix',
    short: 'Hot Chocolate',
    word: 'HOT CHOC',
    kicker: 'Instant',
    flavour: 'Chocolate',
    serve: 'Hot',
    tagline: 'Rich cocoa, thick and creamy, in a cup.',
    description:
      'A warm hug in a mug. Just add hot milk, mix and enjoy a rich cocoa hot chocolate that is thick, creamy and made for slow sips.',
    benefit: 'A warm, rich menu item for winter, evenings and dessert pairings.',
    packClaims: ['Just add hot milk, mix & enjoy', 'Rich cocoa, thick & creamy', 'Instant & easy', 'Smooth & creamy', 'Premium quality'],
    packSizes: ['100 gm'],
    prep: ['Add hot milk to the premix.', 'Mix.', 'Enjoy.'],
    theme: { bg: '#F2AE5E', ink: '#3A1238', accent: '#5B1E57', glow: '#FFC47A' },
  },
  {
    slug: 'choco-frappe',
    name: 'Choco Frappe Premix',
    short: 'Choco Frappe',
    word: 'CHOCO',
    kicker: 'Instant',
    flavour: 'Chocolate',
    serve: 'Chilled & blended',
    tagline: 'Café-style chocolate frappe, thick and creamy.',
    description:
      'Chocolate, blended thick and icy. Add chilled milk and a few ice cubes, blend for a minute and you have a café-style choco frappe. Top it with whipped cream and chocolate shavings.',
    benefit: 'A chocolate frappe your customers will order again, made in one minute.',
    packClaims: ['Just add chilled milk, blend & enjoy', 'Café style, thick & creamy', 'Instant & easy', 'Smooth & creamy', 'Premium quality'],
    packSizes: ['500 gm'],
    prep: ['Add 180 ml chilled milk to a blender.', 'Add 50 gm Choco Frappe Premix.', 'Add 5 to 6 ice cubes.', 'Blend for 1 minute until smooth and thick.'],
    theme: { bg: '#F4DE8A', ink: '#2E180F', accent: '#5A3420', glow: '#FFE9A0' },
  },
  {
    slug: 'mocha-coffee',
    name: 'Mocha Coffee Premix',
    short: 'Mocha Coffee',
    word: 'MOCHA',
    kicker: 'Instant',
    flavour: 'Coffee & chocolate',
    serve: 'Hot or cold',
    tagline: 'Coffee and chocolate together, rich mocha flavour.',
    description:
      'Coffee and chocolate in one glass. Just add hot or cold milk for a rich mocha. For a thick iced mocha, blend it with chilled milk and ice for a minute.',
    benefit: 'A coffee and chocolate drink that works hot in winter and iced in summer.',
    packClaims: ['Just add hot or cold milk', 'Rich mocha flavour', 'Premium quality', 'Energy booster', 'No preservatives'],
    packSizes: [], // TODO: confirm pack size(s)
    prep: ['Add 180 ml chilled milk to a blender.', 'Add 50 gm Mocha Coffee Premix.', 'Add 5 to 6 ice cubes.', 'Blend for 1 minute until smooth and thick.'],
    theme: { bg: '#D9A066', ink: '#2A1610', accent: '#4A2A1A', glow: '#F0C48C' },
  },
];

export const faqs = [
  {
    q: 'How do I prepare the premix shakes?',
    a: 'Coffee Frappe, Choco Frappe and Vanilla Frappe: add chilled milk, blend and enjoy. Mocha Coffee: add hot or cold milk. Hot Chocolate: add hot milk, mix and enjoy. Cold Coco: add ice and chilled milk, add the premix and blend. Exact quantities are printed on each pack.',
  },
  { q: 'How long does preparation take?', a: 'Not long at all. You just add milk and mix or blend.' },
  { q: 'What flavours are available?', a: 'Cold Coco, Coffee Frappe, Choco Frappe, Mocha Coffee, Vanilla Frappe and Hot Chocolate.' },
  { q: 'Can individuals order?', a: 'Yes. Tap Order now to order on WhatsApp, or start with a 100 gm trial pack for ₹69 to try them first.' },
  { q: 'Do you offer bulk orders?', a: 'Yes. Send us a bulk enquiry with your business details and the quantity you need, and our team will get back to you.' },
  { q: 'Can I use these premixes in my café?', a: 'Yes. They’re made for cafés, restaurants, juice shops and food stalls that want the same shake every time, without a long recipe.' },
  { q: 'How can I become a distributor?', a: 'Message us on WhatsApp and tell us you would like to become a distributor. We will share the details.' },
  { q: 'How do I get in touch for business enquiries?', a: 'Message us on WhatsApp and we will get back to you.' },
];

// TODO: replace with REAL testimonials supplied by AE Foods. Leave `placeholder: true`
// on anything that is not a real, approved customer story — placeholders are labelled on the site.
export const testimonials = [
  { placeholder: true, name: 'Customer name', business: 'Business name', location: 'City', quote: 'A real customer story goes here: how they use AE Foods premixes and how their customers respond to the taste.', product: 'cold-coco' },
  { placeholder: true, name: 'Customer name', business: 'Café name', location: 'City', quote: 'A real story from a café owner about adding shakes to their menu goes here.', product: 'coffee-frappe' },
  { placeholder: true, name: 'Customer name', business: 'Juice shop', location: 'City', quote: 'A real story about taste, quality or convenience goes here.', product: 'vanilla-frappe' },
  { placeholder: true, name: 'Customer name', business: 'Home', location: 'City', quote: 'A real review from a shake lover goes here.', product: 'hot-chocolate' },
];

// Businesses already serving AE Foods premixes (supplied by AE Foods, Dec 2026).
// To add a logo: put the file in docs/assets/img/partners/ and set `logo: 'assets/img/partners/<name>'` (needs <name>-160.webp and <name>-320.webp).
export const partners = [
  { name: 'Suto Cafe', url: 'https://share.google/1ZFdOVI4Q8dHrAdgL', via: 'Google', logo: 'assets/img/partners/suto' },
  { name: 'Chocoberry Hub', url: 'https://www.instagram.com/chocoberry_hub/', via: 'Instagram', logo: 'assets/img/partners/chocoberry-hub' },
  { name: 'Choco Fusion Cafe', url: 'https://share.google/CGT4JkMdVyYXVIXFR', via: 'Google', logo: 'assets/img/partners/choco-fusion' },
  { name: 'Sip and Smile', url: 'https://g.page/r/CWW2QSauO0nfEAE/review', via: 'Google', logo: 'assets/img/partners/sip-and-smile' },
];
