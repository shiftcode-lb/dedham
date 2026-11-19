import { pageAreas } from './serviceAreas';

// The towns with their own page (nearest first), excluding Dedham itself.
const NEARBY_TOWNS = pageAreas.filter((area) => area.name !== 'Dedham').map((area) => area.name);

export const faqs = [
  {
    question: 'How much does a taxi from Dedham to Logan Airport cost?',
    answer:
      'Airport transfer rates depend on your pickup location, vehicle type, and time of day. Request a free, no-obligation quote through our booking form or by calling 781-777-8033, and we’ll confirm your exact rate before you book — no surprise charges on arrival.',
  },
  {
    question: 'Do you offer flat-rate airport transfers?',
    answer:
      'Yes. Airport transfers to and from Boston Logan International Airport are quoted as a flat rate confirmed at booking, regardless of traffic or route.',
  },
  {
    question: 'What areas do you serve besides Dedham, MA?',
    answer: `We provide taxi and livery service throughout Greater Boston, including ${NEARBY_TOWNS.join(', ')}, and more.`,
  },
  {
    question: 'Is Dedham Airport Taxi & Livery available 24/7?',
    answer:
      'Yes, our dispatch team and drivers are available 24 hours a day, 7 days a week for airport transfers, corporate travel, and special events.',
  },
  {
    question: 'How do I book a ride?',
    answer:
      'Book online through our contact form or call/text us directly at 781-777-8033. We recommend booking at least a few hours in advance for airport transfers.',
  },
  {
    question: 'What types of vehicles are available?',
    answer:
      'We offer luxury sedans (up to 3 passengers) and luxury SUVs (3-6 passengers) for point-to-point transfers, corporate travel, and special occasions.',
  },
];

const byQuestion = (q) => faqs.find((item) => item.question === q);

// FAQs on /services/. Every answer restates something the site already
// says: the homepage FAQ, the booking form options (child seats), the
// Services panel text (hourly) and Terms §3–4 (changes, cancellation,
// payment). Nothing here is a new claim.
export const serviceFaqs = [
  byQuestion('What types of vehicles are available?'),
  {
    question: 'Can I request a child seat?',
    answer:
      'Yes. You can request an infant, toddler, or booster seat in the booking form when you send your ride request.',
  },
  {
    question: 'Do you offer hourly car service?',
    answer:
      'Yes. Hourly car service is perfect for special occasions where you have multiple destinations or need a driver to wait for your party between events or destinations.',
  },
  {
    question: 'Can I change or cancel my reservation?',
    answer:
      'Yes. You can modify or cancel a pending reservation up to 60 minutes before the scheduled pickup time without penalty fees. To change your schedule or route, contact dispatch by phone or WhatsApp. Changes to the route, stops, or timing after confirmation may change the rate, and any change is communicated before departure.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'Cash, major credit and debit cards (Visa, MasterCard), and Venmo. Payment is completed upon arrival or before the trip is completed.',
  },
  byQuestion('Is Dedham Airport Taxi & Livery available 24/7?'),
];
