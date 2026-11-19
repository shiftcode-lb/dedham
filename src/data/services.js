import airportImg from '../assets/images/real-mercedes-chauffeur.webp';
import corporateImg from '../assets/images/real-suburban-evening.webp';
import eventsImg from '../assets/images/real-suburban-airport.webp';

// The three service lines shown as homepage cards and as the "More ways we
// can help" cards on /services/ (each card has an anchor id there).
export const services = [
  {
    id: 'airport',
    number: '01',
    title: 'Airport Transfers',
    shortTitle: 'Airport Transfers',
    description: 'Seamless, punctual transportation to and from all major regional airports. Flight tracking ensures we are there when you arrive, ready to assist with luggage.',
    homeDescription: 'Reliable transportation to and from Logan Airport, TF Green, and local private aviation hubs.',
    homeLink: { to: '/routes/', label: 'See airport routes →' },
    image: airportImg,
  },
  {
    id: 'corporate',
    number: '02',
    title: 'Corporate Travel',
    shortTitle: 'Corporate Travel',
    description: 'Dedicated executive accounts offering streamlined booking, discreet service, and luxurious, mobile-office environments for busy professionals on the move.',
    homeDescription: 'Streamlined booking and billing for businesses requiring frequent, dependable executive transport.',
    homeLink: { to: '/services/#corporate', label: 'Corporate travel →' },
    image: corporateImg,
  },
  {
    id: 'events',
    number: '03',
    title: 'Special Events',
    shortTitle: 'Special Events',
    description: 'Elevate weddings, galas, and special nights out with our premium fleet. Red-carpet treatment and impeccable attention to detail for your most important occasions.',
    homeDescription: 'Elegant transportation for weddings, prom nights, galas, and an evening out in Boston.',
    homeLink: { to: '/services/#events', label: 'Special event rides →' },
    image: eventsImg,
  },
];

// The three full-width panels at the top of /services/ (text unchanged from
// the original page; each has an anchor id). Their background images are
// the `services` images in the same order.
export const servicePanels = [
  {
    id: 'point-to-point',
    title: 'Point to Point Transportation',
    text: 'Reliable and convenient local and airport transportation. We are committed to providing the best possible experience of your ride from A to B, whether it’s a simple corporate transfer, Prom, or a night out on the town.',
    button: 'REQUEST POINT TO POINT',
  },
  {
    id: 'night-out',
    title: 'Night Out',
    text: 'If you are planning a night out on the town, We can make the event safe and fun. Leave your car keys at home and let us get you where you want to go.',
    button: 'RESERVE FOR TONIGHT',
  },
  {
    id: 'hourly',
    title: 'Hourly Limo',
    text: 'Hourly car service is perfect for special occasions where you have multiple destinations or need a driver to wait for your party between events or destinations.',
    button: 'REQUEST HOURLY RATE',
  },
];
