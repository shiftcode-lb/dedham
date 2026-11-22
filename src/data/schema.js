import logo from '../assets/images/dedham-official-logo.webp';
import { areaPlace, findServiceArea, serviceAreas } from './serviceAreas';
import { faqs, serviceFaqs } from './faq';
import { servicePanels, services } from './services';
import { hubPages } from './landingPages';
import { ADDRESS, ADDRESS_LINE, BUSINESS, INSTAGRAM_URL, REVIEW_STATS, SHOW_ADDRESS } from './business';

// Structured data (JSON-LD) for every page.
//
// One business entity, described the same way everywhere:
// - The company is a LocalBusiness (#business). schema.org's TaxiService is
//   a *Service* type, so it cannot carry address, phone, hours or price range.
// - What the company offers is described as Service/TaxiService nodes whose
//   `provider` points at #business.
// - Every page's graph includes the business and website nodes, so each
//   `{ '@id': … }` reference resolves on the page where it appears.

const SITE_URL = 'https://dedhamairporttaxi.com';
const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const TELEPHONE = '+1-781-777-8033';

// Profiles that are the same business. Only real profile URLs belong here
// (a Google Maps *search* link is not a profile, so it was removed).
// TODO(client): add the Google Business Profile listing URL
// (https://maps.google.com/?cid=…), Bing Places, Yelp, Facebook and BBB
// once confirmed.
const SAME_AS = [INSTAGRAM_URL];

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

const AREA_SERVED = serviceAreas.map(areaPlace);

const businessRef = { '@id': BUSINESS_ID };
const websiteRef = { '@id': WEBSITE_ID };

const businessNode = {
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,

  name: BUSINESS.name,
  alternateName: 'Dedham Airport Taxi',

  url: `${SITE_URL}/`,
  image: absoluteUrl(logo),
  logo: absoluteUrl(logo),

  telephone: TELEPHONE,
  email: BUSINESS.email,

  description:
    'Dedham Airport Taxi & Livery provides professional airport transportation, private car service, corporate travel, and local transportation in Dedham, Massachusetts, including service to and from Boston Logan International Airport.',

  // TODO(client): confirm the office coordinates, then add
  // geo: { '@type': 'GeoCoordinates', latitude, longitude }. Not guessed.

  ...(SHOW_ADDRESS && {
    // Map link built from the same address (only when the address is shown).
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: 'US',
    },
  }),

  // From the single service-area list (src/data/serviceAreas.js).
  areaServed: AREA_SERVED,

  priceRange: '$$',

  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Car service',
    itemListElement: [
      'Airport transfers to and from Boston Logan (BOS)',
      'TF Green, Worcester and Manchester airport transfers',
      'Corporate car service',
      'Wedding and event transportation',
      'Hourly chauffeur service',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },

  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },

  contactPoint: {
    '@type': 'ContactPoint',
    telephone: TELEPHONE,
    email: BUSINESS.email,
    contactType: 'customer service',
    areaServed: 'US',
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

const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: BUSINESS.name,
  inLanguage: 'en-US',
  publisher: businessRef,
};

// The page itself, tied to the site and the business.
function webPage(type, path, name, extra = {}) {
  const url = pageUrl(path);
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    isPartOf: websiteRef,
    about: businessRef,
    ...extra,
  };
}

const graph = (...nodes) => ({
  '@context': 'https://schema.org',
  '@graph': [businessNode, websiteNode, ...nodes],
});

const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});

// Home — business identity, the main airport service, and the on-page FAQ.
export const homeSchema = graph(
  webPage('WebPage', '/', 'Dedham Airport Taxi & Car Service | Logan Airport Transportation'),
  {
    '@type': 'TaxiService',
    name: 'Airport taxi and car service',
    serviceType: 'Airport transfers',
    url: `${SITE_URL}/`,
    provider: businessRef,
    areaServed: AREA_SERVED,
  },
  faqPage(faqs),
);

// About — the page is about the one business entity.
export const aboutSchema = graph(
  webPage('AboutPage', '/about', 'About Dedham Airport Taxi & Livery', { mainEntity: businessRef }),
);

// Services — one Service per section visible on /services/ (the three
// panels, the three service cards and long-distance rides), with the same
// name and description text as the page, plus the page's FAQ.
const service = ({ id, title, description }) => ({
  '@type': 'Service',
  serviceType: title,
  name: title,
  description,
  provider: businessRef,
  areaServed: AREA_SERVED,
  url: `${pageUrl('/services')}#${id}`,
});

export const servicesSchema = graph(
  webPage('WebPage', '/services', 'Car Services in Dedham, MA | Dedham Airport Taxi & Livery'),
  ...servicePanels.map((panel) => service({ id: panel.id, title: panel.title, description: panel.text })),
  ...services.map(service),
  service({
    id: 'long-distance',
    title: 'Long-Distance Rides',
    description: hubPages.find((hub) => hub.path === '/routes').description,
  }),
  faqPage(serviceFaqs),
);

// Contact — the page's main entity is the business (its contactPoint lives
// on the business node).
export const contactSchema = graph(
  webPage('ContactPage', '/contact', 'Contact Dedham Airport Taxi & Livery', { mainEntity: businessRef }),
);

// Safety — generic WebPage (no FAQ/product data on this page).
export const safetySchema = graph(
  webPage('WebPage', '/safety', 'Safety First | Dedham Airport Taxi & Livery', {
    description:
      'Vehicle maintenance standards, driver vetting, and safety policies at Dedham Airport Taxi & Livery.',
  }),
);

// Terms — generic WebPage.
export const termsSchema = graph(
  webPage('WebPage', '/terms', 'Terms and Policies | Dedham Airport Taxi & Livery', {
    description:
      'Booking, cancellation, payment, and privacy policies for Dedham Airport Taxi & Livery.',
  }),
);

// Town and route landing pages — the service, breadcrumb and page FAQ, all
// tied to the single business entity.
export function buildLandingSchema(page) {
  const url = pageUrl(page.path);
  return graph(
    webPage('WebPage', page.path, page.title),
    {
      '@type': page.type === 'town' ? 'TaxiService' : 'Service',
      name: page.service,
      serviceType: 'Taxi and car service',
      url,
      provider: businessRef,
      areaServed:
        page.type === 'town'
          ? areaPlace(findServiceArea(page.breadcrumbName))
          : page.type === 'service'
            ? AREA_SERVED
            : page.breadcrumbName,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.parent.name, item: pageUrl(page.parent.path) },
        { '@type': 'ListItem', position: 3, name: page.breadcrumbName, item: url },
      ],
    },
    faqPage(page.faqs),
  );
}

// BreadcrumbList for static pages: Home > ...crumbs. `crumbs` is [[name, path], ...].
const breadcrumbNode = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...crumbs].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: path === '/' ? `${SITE_URL}/` : pageUrl(path),
  })),
});

export const breadcrumbSchema = (crumbs) => graph(breadcrumbNode(crumbs));

// FAQPage + breadcrumb for the standalone /faq/ page.
export const faqSchema = (items, path, name) =>
  graph(webPage('WebPage', path, name), breadcrumbNode([[name, path]]), faqPage(items));

export const blogPostSchema = (post) =>
  graph({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    mainEntityOfPage: pageUrl(`/blog/${post.slug}`),
    author: businessRef,
    publisher: businessRef,
  });
