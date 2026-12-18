import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bus, Gift } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SchemaMarkup from '../components/SchemaMarkup';
import { breadcrumbSchema } from '../data/schema';
import { BTN_TEAL } from '../styles/buttons';
import { SITE_CONTAINER } from '../styles/container';
import sedanImg from '../assets/images/real-mercedes-side.webp';
import suvImg from '../assets/images/real-suburban-terminal.webp';

// Holiday Sprinter offer, matched to the Google Ads campaign
// "Sprinter Holiday 20% Off" (Dec 18, 2026 – Jan 1, 2027). The banner hides
// itself after OFFER_ENDS (Eastern), so it never advertises an expired deal.
const OFFER_ENDS = new Date('2027-01-02T00:00:00-05:00');

// TODO(client): exact makes/models, passenger and luggage capacity, and
// amenities (water, Wi-Fi, chargers) — not guessed here.
const vehicles = [
  {
    name: 'Luxury Sedan',
    seats: 'Up to 3 passengers',
    text: 'Our standard car for airport transfers, business travel and evenings out. Comfortable for solo travelers, couples and small groups with luggage.',
    img: sedanImg,
    alt: 'Black luxury sedan used for Dedham airport transfers',
  },
  {
    name: 'Luxury SUV',
    seats: '3–6 passengers',
    text: 'Extra room for families, groups and heavier luggage. Choose it for ski bags, strollers or a full car of passengers.',
    img: suvImg,
    alt: 'Black luxury SUV at an airport terminal curb',
  },
];

const OFFER_CODE = 'HOLIDAY20';

// Offer is shown on the server and on first client paint; it is switched off
// after mount once it has ended, so prerendered HTML and hydration match.
function useOfferActive() {
  const [active, setActive] = useState(true);
  useEffect(() => {
    setActive(Date.now() < OFFER_ENDS.getTime());
  }, []);
  return active;
}

function HolidayBanner() {
  return (
    <div className="flex items-start gap-4 rounded-xl bg-turquoise text-white p-5 mb-10">
      <Gift className="shrink-0 mt-0.5" size={28} aria-hidden="true" />
      <div>
        <p className="text-[18px] font-semibold leading-[1.3]">
          Christmas &amp; New Year: 20% off Sprinter group rides
        </p>
        <p className="text-[15px] leading-[1.55] opacity-90 mt-1">
          Book the 14-passenger Mercedes-Benz Sprinter for rides from December 18 through
          January 1 and save 20%. Use code <strong>{OFFER_CODE}</strong> when you book online, or
          mention it when you call{' '}
          <a href="tel:+17817778033" className="underline">781-777-8033</a>.
        </p>
      </div>
    </div>
  );
}

export default function Fleet() {
  const offerActive = useOfferActive();
  const sprinterLink = offerActive
    ? `/contact/?car=sprinter&coupon=${OFFER_CODE}`
    : '/contact/?car=sprinter';

  return (
    <>
      <PageMeta
        title="Our Fleet | Sedans, SUVs & 14-Seat Sprinter | Dedham Airport Taxi"
        description="Luxury sedans for up to 3 passengers, SUVs for 3–6 and a 14-passenger Mercedes-Benz Sprinter for group rides, airport transfers and events from Dedham, MA."
        path="/fleet"
      />
      <SchemaMarkup schema={breadcrumbSchema([['Fleet', '/fleet']])} />

      <section className="py-16 max-[600px]:py-12 bg-off-white">
        <div className={`${SITE_CONTAINER} max-w-[980px]`}>
          <h1 className="font-semibold text-[38px] max-[600px]:text-[28px] text-turquoise leading-[1.2] mb-5">
            Our Fleet
          </h1>
          <p className="text-[17px] text-charcoal leading-[1.6] mb-8">
            Three vehicle classes, all private and chauffeur-driven. Pick the one that fits your
            group and luggage when you book; child seats can be added on request.
          </p>

          {offerActive && <HolidayBanner />}

          <article
            id="sprinter"
            className="border border-line rounded-xl bg-white overflow-hidden mb-6 grid grid-cols-[280px_1fr] max-[768px]:grid-cols-1"
          >
            {/* TODO(client): replace with a real photo of the Sprinter. */}
            <div
              className="bg-turquoise/10 flex items-center justify-center min-h-[200px]"
              aria-hidden="true"
            >
              <Bus className="text-turquoise" size={88} strokeWidth={1.25} />
            </div>
            <div className="p-6">
              <h2 className="text-[22px] font-semibold text-turquoise">Mercedes-Benz Sprinter</h2>
              <p className="text-[13px] uppercase tracking-wider text-muted mb-3">Up to 14 passengers</p>
              <p className="text-[15px] text-charcoal leading-[1.55] mb-4">
                One van for the whole group. Ideal for airport runs to Logan with family or
                colleagues, weddings, corporate shuttles, holiday parties and New Year&apos;s Eve
                nights out — everyone rides together with a professional chauffeur.
              </p>
              <Link to={sprinterLink} className={BTN_TEAL}>Book the Sprinter</Link>
            </div>
          </article>

          <div className="grid grid-cols-2 max-[768px]:grid-cols-1 gap-6 mb-10">
            {vehicles.map((v) => (
              <article key={v.name} className="border border-line rounded-xl bg-white overflow-hidden">
                <img src={v.img} alt={v.alt} loading="lazy" width="800" height="533" className="w-full h-[240px] object-cover" />
                <div className="p-5">
                  <h2 className="text-[22px] font-semibold text-turquoise">{v.name}</h2>
                  <p className="text-[13px] uppercase tracking-wider text-muted mb-3">{v.seats}</p>
                  <p className="text-[15px] text-charcoal leading-[1.55]">{v.text}</p>
                </div>
              </article>
            ))}
          </div>
          <Link to="/contact/" className={BTN_TEAL}>Request a Ride</Link>
        </div>
      </section>
    </>
  );
}
