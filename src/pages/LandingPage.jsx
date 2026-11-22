import { Link } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SchemaMarkup from '../components/SchemaMarkup';
import { landingPages } from '../data/landingPages';
import { getRates } from '../data/rates';
import { buildLandingSchema } from '../data/schema';
import { BTN_TEAL } from '../styles/buttons';
import { TEL_HREF } from '../data/business';
import { SITE_CONTAINER } from '../styles/container';

// Shared template for every town and route page: real drive time/distance,
// a quick-facts card, highlights, per-page FAQ (also emitted as FAQPage
// schema), and internal links to sibling pages.
const byPath = (path) => landingPages.find((item) => item.path === path);

export default function LandingPage({ page }) {
  // Town pages link their nearest towns; route pages link every other route.
  const siblings = page.siblings
    ? page.siblings.map(byPath).filter(Boolean)
    : landingPages.filter((item) => item.type === page.type && item.path !== page.path);
  const relatedRoutes = (page.relatedRoutes || []).map(byPath).filter(Boolean);
  const rates = getRates(page.path);

  return (
    <>
      <PageMeta title={page.title} description={page.description} path={page.path} />
      <SchemaMarkup schema={buildLandingSchema(page)} />

      <section className="py-16 max-[600px]:py-12 bg-off-white">
        <div className={`${SITE_CONTAINER} max-w-[980px]`}>
          <nav aria-label="Breadcrumb" className="text-[13px] text-muted mb-6">
            <Link to="/" className="hover:text-turquoise">Home</Link>
            {' / '}
            <Link to={`${page.parent.path}/`} className="hover:text-turquoise">
              {page.parent.name}
            </Link>
            {' / '}
            <span>{page.breadcrumbName}</span>
          </nav>

          <h1 className="font-semibold text-[38px] max-[600px]:text-[28px] text-turquoise leading-[1.2] tracking-[-0.4px] mb-5">
            {page.h1}
          </h1>
          <p className="text-[17px] text-charcoal leading-[1.6] mb-8">{page.intro}</p>

          {page.type === 'town' && (
            <p className="text-[16px] text-charcoal leading-[1.6] mb-8">
              Heading to the airport? See our{' '}
              <Link to="/logan-airport-car-service/" className="text-turquoise-dark underline">
                Logan Airport car service
              </Link>{' '}
              or check{' '}
              <Link to="/pricing/" className="text-turquoise-dark underline">
                how our flat rates work
              </Link>
              .
            </p>
          )}

          <div className="flex flex-wrap gap-4 mb-12">
            <Link to="/contact/" className={BTN_TEAL}>
              Request a Ride
            </Link>
            <a
              href={TEL_HREF}
              className="inline-flex items-center gap-2 text-turquoise-dark text-[16px] font-medium px-4"
            >
              <Phone size={18} />
              781-777-8033
            </a>
          </div>

          <dl className="grid grid-cols-2 max-[600px]:grid-cols-1 gap-4 mb-12">
            {page.facts.map(([label, value]) => (
              <div key={label} className="border border-line rounded-xl bg-white p-5">
                <dt className="text-[13px] uppercase tracking-wider text-muted mb-1">{label}</dt>
                <dd className="text-[18px] font-semibold text-charcoal">{value}</dd>
              </div>
            ))}
          </dl>

          {rates && (
            <>
              <h2 className="font-semibold text-[26px] text-turquoise mb-4">Sample flat rates</h2>
              <dl className="grid grid-cols-2 max-[600px]:grid-cols-1 gap-4 mb-12">
                {[
                  ['Sedan (up to 3 passengers)', rates.sedan],
                  ['SUV (3–6 passengers)', rates.suv],
                ]
                  .filter(([, amount]) => amount != null)
                  .map(([label, amount]) => (
                    <div key={label} className="border border-line rounded-xl bg-white p-5">
                      <dt className="text-[13px] uppercase tracking-wider text-muted mb-1">{label}</dt>
                      <dd className="text-[18px] font-semibold text-charcoal">${amount}</dd>
                    </div>
                  ))}
              </dl>
              <p className="text-[13px] text-muted -mt-8 mb-12">
                Sample rates; your flat rate is confirmed at booking.
              </p>
            </>
          )}

          <h2 className="font-semibold text-[26px] text-turquoise mb-4">What you get</h2>
          <ul className="grid gap-3 mb-4">
            {page.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-[16px] text-charcoal leading-[1.5]">
                <Check size={20} className="text-turquoise flex-none mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {/* The other service lines, as listed on /services/. */}
          <p className="text-[15px] text-muted leading-[1.6] mb-12">
            Also available: point-to-point rides, nights out, hourly limo service, corporate travel,
            and special events.{' '}
            <Link to="/services/" className="text-turquoise-dark underline hover:text-turquoise">
              See all our car services
            </Link>
          </p>

          <h2 className="font-semibold text-[26px] text-turquoise mb-6">Frequently asked questions</h2>
          <div className="grid gap-6 mb-12">
            {page.faqs.map((item) => (
              <div key={item.question}>
                <h3 className="text-[17px] font-semibold text-charcoal mb-2">{item.question}</h3>
                <p className="text-[15px] text-muted leading-[1.6]">{item.answer}</p>
              </div>
            ))}
          </div>

          {/* Closing CTA: readers who reach the end get a direct path to the form. */}
          <div className="rounded-xl border border-line bg-white p-6 max-[600px]:p-5 mb-12">
            <h2 className="font-semibold text-[22px] text-turquoise mb-2">{page.ctaHeading}</h2>
            <p className="text-[15px] text-muted leading-[1.6] mb-5">
              Send a ride request and our team will contact you to confirm your reservation details.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/contact/" className={BTN_TEAL}>
                Request a Ride
              </Link>
              <a
                href={TEL_HREF}
                className="inline-flex items-center gap-2 text-turquoise-dark text-[16px] font-medium px-4"
              >
                <Phone size={18} aria-hidden="true" />
                781-777-8033
              </a>
            </div>
          </div>

          {page.related && (
            <>
              <h2 className="font-semibold text-[22px] text-turquoise mb-4">Towns we pick up from</h2>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] mb-10">
                {page.related.map((item) => (
                  <li key={item.path}>
                    <Link to={`${item.path}/`} className="text-turquoise-dark underline hover:text-turquoise">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="font-semibold text-[22px] text-turquoise mb-4">
            {page.type === 'town' ? 'Other areas we serve' : page.type === 'service' ? 'More airports & services' : 'More routes'}
          </h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {siblings.map((item) => (
              <li key={item.path}>
                <Link to={`${item.path}/`} className="text-turquoise-dark underline hover:text-turquoise">
                  {item.breadcrumbName}
                </Link>
              </li>
            ))}
            <li>
              <Link to={`${page.parent.path}/`} className="text-turquoise-dark underline hover:text-turquoise">
                All {page.parent.name.toLowerCase()}
              </Link>
            </li>
          </ul>

          {relatedRoutes.length > 0 && (
            <p className="mt-4 text-[15px] text-muted">
              Related routes:{' '}
              {relatedRoutes.map((item, index) => (
                <span key={item.path}>
                  {index > 0 && ' · '}
                  <Link to={`${item.path}/`} className="text-turquoise-dark underline hover:text-turquoise">
                    {item.breadcrumbName}
                  </Link>
                </span>
              ))}
            </p>
          )}

          {/* Route pages: where pickups start (the highlights already say
              "Pickup from Dedham, Greater Boston, or Boston Logan"). */}
          {page.type === 'route' && (
            <p className="mt-4 text-[15px] text-muted">
              Pickups from Dedham and nearby towns:{' '}
              <Link to="/dedham-taxi/" className="text-turquoise-dark underline hover:text-turquoise">
                Dedham taxi &amp; car service
              </Link>
              {' · '}
              <Link to="/service-areas/" className="text-turquoise-dark underline hover:text-turquoise">
                All service areas
              </Link>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
