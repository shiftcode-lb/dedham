import { Baby, Clock3, Plane, ReceiptText } from 'lucide-react';
import { SITE_CONTAINER } from '../styles/container';

// Only claims the site already makes elsewhere (24/7, flight tracking,
// flat rates, child seats on the booking form). Licence, USDOT, insurance
// and background-check lines are left out until the client confirms them.
// TODO(client): add MA livery licence / USDOT number, commercial insurance,
// driver background checks and the free wait time policy once confirmed.
const items = [
  [Plane, 'Flight tracking', 'We follow your flight, so early or late arrivals are covered.'],
  [ReceiptText, 'Flat rate, confirmed first', 'You know the price before you book — no surprise charges.'],
  [Clock3, 'Open 24/7', 'Early flights and late landings, every day of the week.'],
  [Baby, 'Child seats on request', 'Infant, toddler or booster, added on the booking form.'],
];

export default function TrustBlock() {
  return (
    <section className="py-14 bg-white" aria-labelledby="trust-heading">
      <div className={SITE_CONTAINER}>
        <h2 id="trust-heading" className="font-semibold text-[28px] text-turquoise mb-8">
          Why riders book with us
        </h2>
        <ul className="grid grid-cols-4 max-[1080px]:grid-cols-2 max-[600px]:grid-cols-1 gap-5">
          {items.map(([Icon, title, text]) => (
            <li key={title} className="border border-line rounded-xl p-5">
              <Icon size={22} className="text-turquoise mb-3" aria-hidden="true" />
              <h3 className="text-[16px] font-semibold text-charcoal mb-1">{title}</h3>
              <p className="text-[14px] text-muted leading-[1.5]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
