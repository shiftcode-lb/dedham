// Single source for the business contact details shown on the site, so the
// navbar, footer, contact page and schema can't disagree.
export const BUSINESS = {
  name: 'Dedham Airport Taxi & Livery',
  phoneDisplay: '781-777-8033',
  phoneE164: '+17817778033',
  // TODO(client): domain email to replace the Gmail address.
  email: 'dedhamairporttaxi@gmail.com',
};

export const ADDRESS = {
  street: '3 Allied Dr Ste 303',
  city: 'Dedham',
  region: 'MA',
  postalCode: '02026',
};

// Set to false if the client decides to run as a service-area business and
// hide the street address; the footer, contact page, schema and every copy
// mention below (BASED_AT) all follow.
export const SHOW_ADDRESS = true;

// Full one-line address, and the "based at …" phrase used in page copy, so
// every mention of the office is built from ADDRESS and obeys SHOW_ADDRESS.
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postalCode}`;
export const BASED_AT = SHOW_ADDRESS ? `at ${ADDRESS_LINE}` : `in ${ADDRESS.city}, ${ADDRESS.region}`;

export const SERVICE_AREA_LABEL = 'Boston Metro Area & Logan Airport';

export const TEL_HREF = `tel:${BUSINESS.phoneE164}`;
export const SMS_HREF = `sms:${BUSINESS.phoneE164}`;
// WhatsApp chat on the business number (confirmed by the owner to be the
// official WhatsApp number). wa.me takes the number in international format
// without "+"; it opens the WhatsApp app when installed. WhatsApp has no
// link that starts a voice call, so calls stay on TEL_HREF.
export const WHATSAPP_HREF = `https://wa.me/${BUSINESS.phoneE164.replace('+', '')}`;

export const INSTAGRAM_URL = 'https://www.instagram.com/dedhamairport/';
export const INSTAGRAM_HANDLE = '@dedhamairport';

// Set once the real Google Business Profile numbers are known, e.g.
// { ratingValue: 5.0, reviewCount: 25 }. While null, no AggregateRating
// markup is emitted (never publish invented review numbers).
export const REVIEW_STATS = null;

// Public Google Business Profile numbers, as seen in the 22 Nov 2026 audit.
// Shown as plain text (no review markup). Update when the count grows.
// TODO(client): replace GOOGLE_REVIEWS.url with the GBP "read reviews" link.
export const GOOGLE_REVIEWS = {
  rating: '5.0',
  count: 121,
  url: 'https://www.google.com/maps/search/?api=1&query=Dedham+Airport+Taxi+%26+Livery+Dedham+MA',
};
