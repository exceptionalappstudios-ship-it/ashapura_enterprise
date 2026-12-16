/* ==========================================================================
   AE Foods — site configuration. Edit these values; no build step needed.
   ========================================================================== */
window.AE_CONFIG = {
  // WhatsApp number that receives sample requests, orders and bulk enquiries.
  // Country code + number, digits only, e.g. '919876543210'.
  // TODO: set the verified business WhatsApp number. While empty, WhatsApp
  // opens with the message ready and the visitor picks the contact.
  WHATSAPP_NUMBER: '919898020939',

  // Prices in INR per pack, keyed by product slug then pack size.
  // Leave null to show "Price on request" (totals are then confirmed on WhatsApp).
  // TODO: add confirmed prices.
  PRICES: {
    'cold-coco': { '500 gm': null },
    'coffee-frappe': {},
    'vanilla-frappe': {},
    'hot-chocolate': { '100 gm': null },
    'choco-frappe': { '500 gm': null },
    'mocha-coffee': {},
  },

  // Optional: an HTTPS form endpoint (e.g. Formspree, Web3Forms, Google Apps Script)
  // that receives bulk enquiries as JSON. When set, enquiries are stored there AND
  // the visitor can continue on WhatsApp. TODO: add once an inbox is chosen.
  ENQUIRY_ENDPOINT: '',

  // Optional: online payment / store checkout URL (e.g. Razorpay Payment Page or Shopify).
  // When set, checkout shows a "Pay online" button. TODO: add once a gateway is set up.
  PAYMENT_URL: '',

  // Analytics — leave empty to disable.
  GA_MEASUREMENT_ID: '', // e.g. 'G-XXXXXXXXXX'
  META_PIXEL_ID: '',     // e.g. '1234567890'
};
