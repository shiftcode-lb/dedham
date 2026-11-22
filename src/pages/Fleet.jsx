import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import SchemaMarkup from '../components/SchemaMarkup';
import { breadcrumbSchema } from '../data/schema';
import { BTN_TEAL } from '../styles/buttons';
import { SITE_CONTAINER } from '../styles/container';
import sedanImg from '../assets/images/real-mercedes-side.webp';
import suvImg from '../assets/images/real-suburban-terminal.webp';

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

export default function Fleet() {
  return (
    <>
      <PageMeta
        title="Our Fleet | Luxury Sedans & SUVs | Dedham Airport Taxi"
        description="Luxury sedans for up to 3 passengers and luxury SUVs for 3–6 passengers, for airport transfers, corporate travel and events from Dedham, MA."
        path="/fleet"
      />
      <SchemaMarkup schema={breadcrumbSchema([['Fleet', '/fleet']])} />

      <section className="py-16 max-[600px]:py-12 bg-off-white">
        <div className={`${SITE_CONTAINER} max-w-[980px]`}>
          <h1 className="font-semibold text-[38px] max-[600px]:text-[28px] text-turquoise leading-[1.2] mb-5">
            Our Fleet
          </h1>
          <p className="text-[17px] text-charcoal leading-[1.6] mb-10">
            Two vehicle classes, both private and chauffeur-driven. Pick the one that fits your group
            and luggage when you book; child seats can be added on request.
          </p>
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
