import { locationPath, locations } from './locations.js';

// Airport and service landing pages (Logan, TF Green, corporate, weddings…).
// They use the same LandingPage template as the town and route pages, and
// are merged into `landingPages` so the router, hub links, sitemap and
// prerender all pick them up automatically. Distances are approximate
// door-to-door figures from Dedham under normal traffic. No prices are
// published here — flat rates are confirmed at booking.
const PHONE = '781-777-8033';

const townLinks = locations
  .slice(0, 8)
  .map((l) => ({ name: `${l.name} taxi`, path: locationPath(l.slug) }));

const common = (extra = {}) => ({
  type: 'service',
  parent: { name: 'Airports & Services', path: '/services-and-airports' },
  related: townLinks,
  ...extra,
});

export const contentPages = [
  common({
    path: '/logan-airport-car-service',
    title: 'Logan Airport Car Service from Dedham | Flat Rate 24/7 | Dedham Airport Taxi',
    description: `Car service and taxi between Dedham, MA and Boston Logan Airport (BOS). Flight tracking, flat rate confirmed at booking, 24/7. Call ${PHONE}.`,
    h1: 'Logan Airport Car Service from Dedham',
    breadcrumbName: 'Logan Airport',
    service: 'Car service to and from Boston Logan Airport',
    intro:
      'Dedham Airport Taxi & Livery runs private rides between Dedham, the surrounding towns and Boston Logan International Airport, in both directions, any hour of the day. Tell us your flight and we plan the pickup around it.',
    facts: [
      ['Distance from Dedham', 'About 13 miles'],
      ['Typical drive time', '25–35 minutes'],
      ['Availability', '24 hours, 7 days a week'],
      ['Pricing', 'Flat rate confirmed at booking'],
    ],
    highlights: [
      'Flight tracking, so your driver adjusts if your flight is early or late',
      'Pickup at your door for departures, driver ready for you after you land',
      'Sedans for up to 3 passengers and SUVs for 3–6 passengers',
      'Child seats on request (infant, toddler or booster) — add them to your booking',
      'Round trips can be booked together, with your return flight number on the form',
    ],
    faqs: [
      {
        question: 'How much is a taxi from Dedham to Logan Airport?',
        answer: `Rates depend on pickup address, vehicle and time of day. Use the booking form or call or text ${PHONE} and we confirm a flat rate before you book.`,
      },
      {
        question: 'How early should I book a ride to Logan?',
        answer:
          'We recommend booking at least a few hours ahead, and a day or more ahead for early-morning departures and holiday travel.',
      },
      {
        question: 'Do you track my flight for arrivals at Logan?',
        answer:
          'Yes. Add your airline and flight number to the booking form and the driver follows your flight, so a delay does not leave you without a ride.',
      },
    ],
  }),
  common({
    path: '/tf-green-airport-car-service',
    title: 'TF Green (PVD) Airport Car Service from Dedham | Dedham Airport Taxi',
    description: `Private car service from Dedham and Greater Boston to T.F. Green Airport (PVD) in Warwick, RI, and back. Flat rate, flight tracking, 24/7. Call ${PHONE}.`,
    h1: 'TF Green Airport Car Service from Dedham',
    breadcrumbName: 'TF Green Airport',
    service: 'Car service to and from T.F. Green Airport (PVD)',
    intro:
      'For flights out of Providence, we pick you up in Dedham or anywhere in Greater Boston and drive you to T.F. Green Airport in Warwick, Rhode Island, then collect you when you land.',
    facts: [
      ['Distance from Dedham', 'About 45 miles'],
      ['Typical drive time', '55 min – 1 hr 20 min'],
      ['Availability', '24 hours, 7 days a week'],
      ['Pricing', 'Flat rate confirmed at booking'],
    ],
    highlights: [
      'Door-to-door transfers without parking or shuttle transfers',
      'Flight tracking on arrivals, with the driver waiting for you',
      'Sedans for up to 3 passengers and SUVs for 3–6 passengers',
      'Early-morning and late-night rides, 24/7',
    ],
    faqs: [
      {
        question: 'How long is the drive from Dedham to TF Green?',
        answer:
          'Typically 55 minutes to about 1 hour 20 minutes (roughly 45 miles) depending on traffic on I-95.',
      },
      {
        question: 'Can you take me from TF Green to Boston or Logan?',
        answer: `Yes — transfers run in both directions. Call or text ${PHONE} to set up a one-way or round trip.`,
      },
    ],
  }),
  common({
    path: '/worcester-airport-car-service',
    title: 'Worcester Airport (ORH) Car Service from Dedham | Dedham Airport Taxi',
    description: `Private car service between Dedham, Greater Boston and Worcester Regional Airport (ORH). Flat rate confirmed at booking, 24/7. Call ${PHONE}.`,
    h1: 'Worcester Airport Car Service from Dedham',
    breadcrumbName: 'Worcester Airport',
    service: 'Car service to and from Worcester Regional Airport (ORH)',
    intro:
      'Flying from Worcester Regional Airport? We pick you up in Dedham or Greater Boston and drive you there, and meet you on arrival for the ride home.',
    facts: [
      ['Distance from Dedham', 'About 45 miles'],
      ['Typical drive time', '55 min – 1 hr 15 min'],
      ['Availability', '24 hours, 7 days a week'],
      ['Pricing', 'Flat rate confirmed at booking'],
    ],
    highlights: [
      'Private sedan or SUV, no shared rides',
      'Pickup times planned around your flight and traffic',
      'Round trips can be booked together',
    ],
    faqs: [
      {
        question: 'How do I book a ride to Worcester Airport?',
        answer: `Use the booking form (choose “Airport — other”) or call or text ${PHONE}.`,
      },
    ],
  }),
  common({
    path: '/manchester-airport-car-service',
    title: 'Manchester NH Airport (MHT) Car Service from Dedham | Dedham Airport Taxi',
    description: `Private car service between Dedham, Greater Boston and Manchester-Boston Regional Airport (MHT) in New Hampshire. Flat rate, 24/7. Call ${PHONE}.`,
    h1: 'Manchester NH Airport Car Service from Dedham',
    breadcrumbName: 'Manchester Airport (MHT)',
    service: 'Car service to and from Manchester-Boston Regional Airport (MHT)',
    intro:
      'We drive you from Dedham or anywhere in Greater Boston to Manchester-Boston Regional Airport in New Hampshire, and bring you home after you land.',
    facts: [
      ['Distance from Dedham', 'About 70 miles'],
      ['Typical drive time', '1 hr 10 min – 1 hr 40 min'],
      ['Availability', '24 hours, 7 days a week'],
      ['Pricing', 'Flat rate confirmed at booking'],
    ],
    highlights: [
      'Door-to-door service, no parking or transfers',
      'Flight tracking on arrivals',
      'Sedans and SUVs, child seats on request',
    ],
    faqs: [
      {
        question: 'How long does it take to get from Dedham to Manchester Airport?',
        answer:
          'Typically 1 hour 10 minutes to about 1 hour 40 minutes (roughly 70 miles) depending on I-93 traffic.',
      },
    ],
  }),
  common({
    path: '/corporate-car-service',
    title: 'Corporate Car Service Dedham & Greater Boston | Dedham Airport Taxi',
    description: `Corporate car service for Dedham, Route 128 and Greater Boston offices: airport runs, client transfers and recurring rides. Book online or call ${PHONE}.`,
    h1: 'Corporate Car Service in Dedham & Greater Boston',
    breadcrumbName: 'Corporate Car Service',
    service: 'Corporate car service',
    intro:
      'Reliable rides for business travelers and the offices that send them: airport transfers, client pickups and recurring trips, booked online or by phone, with a driver tracking each flight.',
    facts: [
      ['Typical rides', 'Airport transfers, client pickups, roadshows'],
      ['Availability', '24 hours, 7 days a week'],
      ['Booking', 'Online form, phone or text'],
      ['Pricing', 'Flat rate confirmed at booking'],
    ],
    highlights: [
      'Flight tracking and timed pickups for early flights and late arrivals',
      'Dedicated accounts for companies with recurring travel',
      'Quiet, professional drivers and a comfortable cabin for calls or rest',
      'One booking line for the whole team',
    ],
    faqs: [
      {
        question: 'Can my company set up an account?',
        answer: `Yes. Call or text ${PHONE} or send a note through the booking form and we will set up recurring rides for your team.`,
      },
    ],
  }),
  common({
    path: '/wedding-car-service',
    title: 'Wedding Car Service Dedham, Norwood & Westwood | Dedham Airport Taxi',
    description: `Wedding transportation from Dedham: guest transfers, couple and family rides, airport pickups for out-of-town guests. Request a quote or call ${PHONE}.`,
    h1: 'Wedding Car Service in Dedham & Greater Boston',
    breadcrumbName: 'Wedding Car Service',
    service: 'Wedding transportation',
    intro:
      'Plan rides for your wedding weekend: the couple and family, guest shuttles between venue and hotel, and airport pickups for guests flying in to Logan.',
    facts: [
      ['Typical rides', 'Couple, family, guest transfers, airport pickups'],
      ['Availability', 'Any day, any hour, by reservation'],
      ['Booking', 'Online form, phone or text'],
      ['Pricing', 'Quoted for your schedule'],
    ],
    highlights: [
      'Pickup times planned around your ceremony and photo schedule',
      'Airport pickups for guests arriving at Logan',
      'Sedans and SUVs, with several vehicles for larger parties',
    ],
    faqs: [
      {
        question: 'How far ahead should I book wedding transportation?',
        answer: 'As early as your date is set — weekend dates in peak season fill up first.',
      },
    ],
  }),
  common({
    path: '/hourly-chauffeur',
    title: 'Hourly Chauffeur Service Dedham & Boston | Dedham Airport Taxi',
    description: `Hourly chauffeur service in Dedham and Greater Boston: a driver and vehicle at your disposal for multi-stop days, events and nights out. Call ${PHONE}.`,
    h1: 'Hourly Chauffeur Service in Dedham & Boston',
    breadcrumbName: 'Hourly Chauffeur',
    service: 'Hourly chauffeur service',
    intro:
      'Book a driver and vehicle by the hour for multi-stop days, business meetings, events and nights out. The driver waits for your party between stops.',
    facts: [
      ['Best for', 'Multi-stop days, events, nights out'],
      ['Availability', '24 hours, 7 days a week'],
      ['Booking', 'Online form, phone or text'],
      ['Pricing', 'Hourly rate confirmed at booking'],
    ],
    highlights: [
      'One driver for the whole itinerary, with waiting time built in',
      'Leave your car at home on a night out',
      'Sedans and SUVs for up to 6 passengers',
    ],
    faqs: [
      {
        question: 'Is there a minimum number of hours?',
        answer: `Minimums depend on the day and time. Call or text ${PHONE} and we will confirm them with your quote.`,
      },
    ],
  }),
];
