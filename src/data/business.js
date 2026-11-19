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
// hide the street address; the footer, contact page and schema all follow.
// (Town/route page copy mentions "3 Allied Drive" in landingPages.js.)
export const SHOW_ADDRESS = true;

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
