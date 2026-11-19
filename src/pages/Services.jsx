import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';

import { servicePanels, services } from '../data/services';
import { serviceFaqs } from '../data/faq';
import { hubPages } from '../data/landingPages';
import { BUSINESS, TEL_HREF } from '../data/business';

import SchemaMarkup from '../components/SchemaMarkup';
import PageMeta from '../components/PageMeta';
import { servicesSchema } from '../data/schema';
import { SITE_CONTAINER } from '../styles/container';
import { BTN_TEAL } from '../styles/buttons';

// Mobile-only background positions per panel (desktop always uses center 55%,
// since a later rule in the original design overrode the per-panel desktop
// positions anyway).
const mobilePositions = [
  'max-[600px]:bg-[58%_center]',
  'max-[600px]:bg-center',
  'max-[600px]:bg-center',
];

const PANEL_LINK = 'underline underline-offset-4 hover:text-white';
const CARD_LINK = 'text-turquoise-dark underline underline-offset-4 hover:text-turquoise';

// Related pages for each service card (all existing pages).
const longDistance = {
  id: 'long-distance',
  title: 'Long-Distance Rides',
  description: hubPages.find((hub) => hub.path === '/routes').description,
};
const cardLinks = {
  airport: [
    ['/routes/', 'Airport routes'],
    ['/logan-to-tf-green-airport/', 'Logan to TF Green (PVD)'],
    ['/service-areas/', 'Towns we serve'],
  ],
  corporate: [['/contact/', 'Request a corporate ride']],
  events: [
    ['/gillette-stadium-transportation/', 'Gillette Stadium rides'],
    ['/services/#night-out', 'Night out'],
    ['/services/#hourly', 'Hourly limo'],
  ],
  'long-distance': [
    ['/routes/', 'All long-distance routes'],
    ['/logan-to-cape-cod/', 'Cape Cod'],
    ['/logan-to-providence/', 'Providence'],
    ['/boston-cruise-terminal-transportation/', 'Boston Cruise Terminal'],
  ],
};
const cards = [...services, longDistance];

// Sticky header height, so anchored sections aren't hidden under it.
const ANCHOR_OFFSET = 'scroll-mt-32';

export default function Services() {
  const { hash } = useLocation();

  // App's ScrollToTop resets the scroll on every route change, so links such
  // as /services/#corporate scroll to their section here, after mounting.
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <PageMeta
        title="Car Services in Dedham, MA | Dedham Airport Taxi & Livery"
        description="Airport and point-to-point transfers, nights out, hourly limo, corporate travel, special events and long-distance rides from Dedham, MA. Call 781-777-8033."
        path="/services"
      />
      <SchemaMarkup schema={servicesSchema} />

      <section className="bg-[#091417]">
        {/* Visible page heading and a jump list of every service on the page. */}
        <div className={`${SITE_CONTAINER} py-14 max-[600px]:py-10 text-white`}>
          <h1 className="font-bold text-[44px] max-[600px]:text-[32px] leading-[1.1] tracking-[-0.03em] mb-4">
            Taxi &amp; Car Services in Dedham, MA
          </h1>
          <p className="max-w-[720px] text-[17px] max-[600px]:text-[15px] leading-[1.6] text-slate-200 mb-6">
            Professional transportation for Logan Airport transfers, corporate travel, and special
            occasions throughout Dedham and Greater Boston.
          </p>
          <nav aria-label="Services on this page">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium text-[#b9e2e0]">
              {[...servicePanels, ...cards].map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={PANEL_LINK}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {servicePanels.map((panel, index) => {
          const alignRight = index === 1;
          return (
            <article
              key={panel.id}
              id={panel.id}
              className={`${ANCHOR_OFFSET} min-h-[500px] max-[1080px]:min-h-[480px] max-[600px]:min-h-[520px] bg-cover bg-no-repeat bg-[center_55%] ${mobilePositions[index]}`}
              style={{
                backgroundImage: `
                  linear-gradient(
                    90deg,
                    rgba(3, 16, 19, 0.78),
                    rgba(3, 16, 19, 0.48)
                  ),
                  url(${services[index].image})
                `,
              }}
            >
              <div className={`${SITE_CONTAINER} min-h-[500px] max-[1080px]:min-h-[480px] max-[600px]:min-h-[520px] flex items-center`}>
                <div
                  className={`w-[65%] max-[1080px]:w-[70%] max-[600px]:w-full max-w-[850px] text-white max-[600px]:m-0 max-[600px]:py-[44px] max-[600px]:text-left ${
                    alignRight ? 'ml-auto text-right max-[600px]:ml-0' : ''
                  }`}
                >
                  <span className="block mb-3 text-[38px] max-[1080px]:text-[34px] max-[600px]:text-[30px] leading-none font-bold text-[#8fc7c5] [text-shadow:0_2px_6px_rgba(0,0,0,0.65)]">
                    0{index + 1}
                  </span>

                  <h2 className="mb-[18px] text-[48px] max-[1080px]:text-[42px] max-[600px]:text-[36px] leading-[1.08] tracking-[-0.04em] text-white whitespace-nowrap max-[600px]:whitespace-normal [text-shadow:0_2px_8px_rgba(0,0,0,0.65)]">
                    {panel.title}
                  </h2>

                  <p
                    className={`max-w-[560px] max-[600px]:max-w-[480px] mb-[25px] text-[16px] max-[1080px]:text-[12px] max-[600px]:text-[12px] leading-[1.65] font-medium text-white max-[600px]:ml-0 [text-shadow:0_2px_6px_rgba(0,0,0,0.85)] ${
                      alignRight ? 'ml-auto max-[600px]:ml-0' : ''
                    }`}
                  >
                    {panel.text}
                  </p>

                  <Link
                    className="min-w-[190px] max-[1080px]:min-w-[185px] max-[600px]:min-w-[190px] min-h-[46px] max-[1080px]:min-h-[45px] max-[600px]:min-h-[46px] px-[22px] inline-flex items-center justify-center bg-[rgba(3,16,19,0.45)] border border-[#8fc7c5] rounded-[3px] text-[#b9e2e0] text-[10px] font-semibold tracking-[0.05em] backdrop-blur-[2px] transition-colors duration-200 hover:bg-[#2a7778] hover:border-[#2a7778] hover:text-white"
                    to="/contact/"
                  >
                    {panel.button}
                  </Link>

                  {/* Related pages for this panel. */}
                  {index === 0 && (
                    <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-[#b9e2e0] [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">
                      <Link to="/routes/" className={PANEL_LINK}>
                        Airport routes we cover →
                      </Link>
                      <Link to="/service-areas/" className={PANEL_LINK}>
                        Towns we serve →
                      </Link>
                    </p>
                  )}
                  {index === 1 && (
                    <p className="mt-5 text-[14px] font-medium text-[#b9e2e0] [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">
                      <Link to="/gillette-stadium-transportation/" className={PANEL_LINK}>
                        Gillette Stadium rides →
                      </Link>
                    </p>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* The homepage service lines, plus long-distance routes, each with
          links to the pages that cover them. */}
      <section className="py-20 max-[600px]:py-14 bg-off-white">
        <div className={SITE_CONTAINER}>
          <h2 className="font-semibold text-[32px] max-[600px]:text-[26px] text-turquoise leading-[1.25] tracking-[-0.32px] mb-10 max-[600px]:mb-8 text-center">
            Airport, Corporate, Event &amp; Long-Distance Car Service
          </h2>

          <div className="grid grid-cols-2 max-[900px]:grid-cols-1 gap-6 max-w-[1080px] mx-auto">
            {cards.map((card) => (
              <article
                key={card.id}
                id={card.id}
                className={`${ANCHOR_OFFSET} bg-white border border-line rounded-xl p-8 max-[600px]:p-6 flex flex-col gap-3`}
              >
                <h3 className="font-semibold text-[20px] text-charcoal leading-[1.3]">{card.title}</h3>
                <p className="text-[15px] text-[#2C3E50] leading-[1.6]">{card.description}</p>
                <ul className="mt-auto pt-2 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium">
                  {cardLinks[card.id].map(([to, label]) => (
                    <li key={to}>
                      <Link to={to} className={CARD_LINK}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service questions: answers restate facts already on the site
          (homepage FAQ, booking form, Terms). Also emitted as FAQPage schema. */}
      <section className="pb-20 max-[600px]:pb-14 bg-off-white">
        <div className={SITE_CONTAINER}>
          <h2 className="font-semibold text-[32px] max-[600px]:text-[26px] text-turquoise leading-[1.25] tracking-[-0.32px] mb-10 max-[600px]:mb-8 text-center">
            Service Questions
          </h2>

          <div className="grid grid-cols-2 max-[900px]:grid-cols-1 gap-x-12 gap-y-8 max-w-[980px] mx-auto">
            {serviceFaqs.map((item) => (
              <div key={item.question}>
                <h3 className="text-[17px] font-semibold text-charcoal mb-2">{item.question}</h3>
                <p className="text-[15px] text-muted leading-[1.6]">{item.answer}</p>
              </div>
            ))}
          </div>

          <div className="max-w-[980px] mx-auto mt-12 rounded-xl border border-line bg-white p-6 max-[600px]:p-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[15px] text-muted leading-[1.6]">
              Read more <Link to="/about/" className={CARD_LINK}>about us</Link> and our{' '}
              <Link to="/safety/" className={CARD_LINK}>safety standards</Link>, or send a ride request
              and our team will contact you to confirm your reservation details.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/contact/" className={BTN_TEAL}>
                Request a Ride
              </Link>
              <a
                href={TEL_HREF}
                className="inline-flex items-center gap-2 text-turquoise-dark text-[16px] font-medium px-2"
              >
                <Phone size={18} aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
