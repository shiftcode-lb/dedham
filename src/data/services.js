import airportImg from '../assets/images/real-mercedes-chauffeur.webp';
import corporateImg from '../assets/images/real-suburban-evening.webp';
import eventsImg from '../assets/images/real-suburban-airport.webp';

export const services = [
  {
    number: '01',
    title: 'Airport Transfers',
    shortTitle: 'Airport Transfers',
    description: 'Seamless, punctual transportation to and from all major regional airports. Flight tracking ensures we are there when you arrive, ready to assist with luggage.',
    homeDescription: 'Reliable transportation to and from Logan Airport, TF Green, and local private aviation hubs.',
    // The Services page has no airport section, so the airport card links to
    // the airport route pages instead.
    homeLink: { to: '/routes/', label: 'See airport routes →' },
    image: airportImg,
  },
  {
    number: '02',
    title: 'Corporate Travel',
    shortTitle: 'Corporate Accounts',
    description: 'Dedicated executive accounts offering streamlined booking, discreet service, and luxurious, mobile-office environments for busy professionals on the move.',
    homeDescription: 'Streamlined booking and billing for businesses requiring frequent, dependable executive transport.',
    image: corporateImg,
  },
  {
    number: '03',
    title: 'Special Events',
    shortTitle: 'Special Events',
    description: 'Elevate weddings, galas, and special nights out with our premium fleet. Red-carpet treatment and impeccable attention to detail for your most important occasions.',
    homeDescription: 'Elegant transportation for weddings, prom nights, galas, and an evening out in Boston.',
    image: eventsImg,
  },
];
