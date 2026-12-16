// Site settings (same values as docs/assets/js/config.js on the old static site).
export const config = {
  // Country code + number, digits only
  WHATSAPP_NUMBER: '919898020939',
  // INR per pack, keyed by slug then pack size. null shows "Price on request".
  PRICES: {
    'cold-coco': { '500 gm': null },
    'coffee-frappe': {},
    'vanilla-frappe': {},
    'hot-chocolate': { '100 gm': null },
    'choco-frappe': { '500 gm': null },
    'mocha-coffee': {},
  } as Record<string, Record<string, number | null>>,
  GA_MEASUREMENT_ID: '',
  META_PIXEL_ID: '',
};
