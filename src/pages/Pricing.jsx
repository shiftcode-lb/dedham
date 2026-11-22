import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SchemaMarkup from '../components/SchemaMarkup';
import FareTable from '../components/FareTable';
import QuoteEstimator from '../components/QuoteEstimator';
import { TEL_HREF } from '../data/business';
import { breadcrumbSchema } from '../data/schema';
import { BTN_TEAL } from '../styles/buttons';
import { SITE_CONTAINER } from '../styles/container';

const points = [
  ['Flat rate, confirmed before you book', 'We quote the full fare up front, so traffic on the day does not change your price.'],
  ['What sets the rate', 'Pickup address, drop-off, vehicle (sedan or SUV), and time of day.'],
  ['How to get your rate', 'Use the quick quote form, the booking form, or call or text 781-777-8033.'],
];

export default function Pricing() {
  return (
    <>
      <PageMeta
        title="Airport Taxi Rates & Flat Fares from Dedham | Dedham Airport Taxi"
        description="How pricing works for Dedham airport taxi and car service: flat rates confirmed at booking for Logan, TF Green and Greater Boston. Get a quote in minutes."
        path="/pricing"
      />
      <SchemaMarkup schema={breadcrumbSchema([['Pricing', '/pricing']])} />

      <section className="py-16 max-[600px]:py-12 bg-off-white">
        <div className={`${SITE_CONTAINER} max-w-[980px]`}>
          <h1 className="font-semibold text-[38px] max-[600px]:text-[28px] text-turquoise leading-[1.2] mb-5">
            Airport Taxi Pricing &amp; Flat Rates
          </h1>
          <p className="text-[17px] text-charcoal leading-[1.6] mb-8">
            Every ride is a flat rate confirmed before you book. Here is how pricing works, and how
            to get your number in a minute or two.
          </p>
          <ul className="grid gap-4 mb-10">
            {points.map(([title, text]) => (
              <li key={title} className="border border-line rounded-xl bg-white p-5">
                <h2 className="text-[17px] font-semibold text-charcoal mb-1">{title}</h2>
                <p className="text-[15px] text-muted leading-[1.5]">{text}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4 items-center">
            <Link to="/contact/" className={BTN_TEAL}>Get a quote</Link>
            <a href={TEL_HREF} className="inline-flex items-center gap-2 text-turquoise-dark text-[16px] font-medium px-4">
              <Phone size={18} /> 781-777-8033
            </a>
          </div>
        </div>
      </section>

      <FareTable />
      <QuoteEstimator />
    </>
  );
}
