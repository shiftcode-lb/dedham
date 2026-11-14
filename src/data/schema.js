import logo from '../assets/images/dedham-official-logo.webp';
import { serviceAreas } from './serviceAreas';
import { faqs } from './faq';
import { ADDRESS, BUSINESS, REVIEW_STATS, SHOW_ADDRESS } from './business';

// Google Business Profile listing + active social profiles, so search
// engines can confirm this site, the GBP listing, and the social accounts
// all describe the same business (an "entity" signal that helps local
// ranking).
const SAME_AS = [
  'https://www.google.com/maps/search/?api=1&query=Dedham+Airport+Taxi+%26+Livery+Dedham+MA',
  'https://www.instagram.com/dedhamairport',
];

// TODO(client): add the Google Business Profile, Facebook and Yelp URLs here
// once the profiles exist/are claimed (SAME_AS above only lists the Maps
// search link and Instagram).

const SITE_URL = 'https://dedhamairporttaxi.com';

// Resolves a path against the live site domain so schema URLs are always
// absolute, even though Vite serves the logo from a hashed build path.
function absoluteUrl(path) {
  try {
    return new URL(path, SITE_URL).href;
  } catch {
    return path;
  }
}

// Page URLs in the canonical trailing-slash form, matching the canonical
// tags and the sitemap (e.g. /norwood-taxi -> .../norwood-taxi/).
function pageUrl(path) {
  return absoluteUrl(path.endsWith('/') ? path : `${path}/`);
}

const businessCore = {
  '@type': 'TaxiService',
  '@id': `${SITE_URL}/#taxi-service`,

  name: 'Dedham Airport Taxi & Livery',
  alternateName: 'Dedham Airport Taxi',

  url: `${SITE_URL}/`,
  image: absoluteUrl(logo),
  logo: absoluteUrl(logo),
  hasMap:
    'https://www.google.com/maps/search/?api=1&query=3+Allied+Dr+Ste+303+Dedham+MA+02026',

  telephone: '+1-781-777-8033',
  email: BUSINESS.email,

  description:
    'Dedham Airport Taxi & Livery provides professional airport transportation, private car service, corporate travel, and local transportation in Dedham, Massachusetts, including service to and from Boston Logan International Airport.',

  // TODO(client): confirm the office coordinates, then add
  // geo: { '@type': 'GeoCoordinates', latitude, longitude }. Not guessed.

  ...(SHOW_ADDRESS && {
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: 'US',
    },
  }),

  areaServed: serviceAreas,

  priceRange: '$$',

  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },

  ...(SAME_AS.length > 0 && { sameAs: SAME_AS }),

  ...(REVIEW_STATS && {
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: REVIEW_STATS.ratingValue,
      reviewCount: REVIEW_STATS.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
  }),
};

// Home — primary business identity, plus the on-page FAQ so the same
// questions/answers are machine-readable for search engines
export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    businessCore,
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

// About — organization background schema
export const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Dedham Airport Taxi & Livery',
  url: pageUrl('/about'),
  mainEntity: {
    '@type': 'Organization',
    name: 'Dedham Airport Taxi & Livery',
    description:
      'For over 15 years, Dedham Airport Taxi & Livery has provided executive transport and reliable airport transfers with 24/7 concierge dispatch.',
    telephone: '+1-781-777-8033',
    url: `${SITE_URL}/`,
    image: absoluteUrl(logo),
  },
};

// Services — one Service entity per offering actually listed on the page
export const servicesSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      serviceType: 'Airport Transfers',
      name: 'Airport Transfers',
      description:
        'Seamless, punctual transportation to and from all major regional airports, including Logan Airport and TF Green, with flight tracking.',
      provider: {
        '@id': `${SITE_URL}/#taxi-service`
      },
      areaServed: serviceAreas,
      url: pageUrl('/services'),
    },
    {
      '@type': 'Service',
      serviceType: 'Corporate Travel',
      name: 'Corporate Travel',
      description:
        'Dedicated executive accounts offering streamlined booking, discreet service, and a mobile-office environment for busy professionals.',
      provider: {
        '@id': `${SITE_URL}/#taxi-service`
      },
      areaServed: serviceAreas,
      url: pageUrl('/services'),
    },
    {
      '@type': 'Service',
      serviceType: 'Special Events',
      name: 'Special Events',
      description:
        'Premium fleet transportation for weddings, galas, proms, and nights out in Boston.',
      provider: {
        '@id': `${SITE_URL}/#taxi-service`
      },
      areaServed: serviceAreas,
      url: pageUrl('/services'),
    },
  ],
};

// Contact — how to reach the business
export const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Dedham Airport Taxi & Livery',
  url: pageUrl('/contact'),
  mainEntity: {
    '@type': 'Organization',
    name: 'Dedham Airport Taxi & Livery',
    url: `${SITE_URL}/`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-781-777-8033',
      email: BUSINESS.email,
      contactType: 'customer service',
      areaServed: 'US',
    },
  },
};

// Safety — generic WebPage schema (no FAQ/product data exists on this
// page to justify a more specific type)
export const safetySchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Safety First | Dedham Airport Taxi & Livery',
  url: pageUrl('/safety'),
  description:
    'Vehicle maintenance standards, driver vetting, and safety policies at Dedham Airport Taxi & Livery.',
};

// Terms — generic WebPage schema
export const termsSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Terms and Policies | Dedham Airport Taxi & Livery',
  url: pageUrl('/terms'),
  description:
    'Booking, cancellation, payment, and privacy policies for Dedham Airport Taxi & Livery.',
};

// Town and route landing pages — Service + BreadcrumbList + page FAQ, all
// tied back to the single TaxiService entity defined on the homepage.
export function buildLandingSchema(page) {
  const url = pageUrl(page.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.service,
        serviceType: 'Taxi and car service',
        url,
        provider: { '@id': `${SITE_URL}/#taxi-service` },
        areaServed:
          page.type === 'town'
            ? { '@type': 'City', name: `${page.breadcrumbName}, MA` }
            : page.breadcrumbName,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.parent.name,
            item: pageUrl(page.parent.path),
          },
          { '@type': 'ListItem', position: 3, name: page.breadcrumbName, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}
