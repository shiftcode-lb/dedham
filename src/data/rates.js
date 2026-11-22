// Sample flat rates shown on town and route pages, keyed by page path
// (e.g. '/norwood-taxi'). Amounts are whole US dollars. Every value is null
// until the client supplies real prices, and LandingPage renders nothing
// for a page with no rate, so no price shows on the site yet.
// TODO(client): flat rates per town/route, to Logan, for sedan and SUV.
export const rates = {
  // '/norwood-taxi': { sedan: null, suv: null },
};

const EMPTY = { sedan: null, suv: null };

export function getRates(path) {
  const entry = { ...EMPTY, ...rates[path] };
  return entry.sedan == null && entry.suv == null ? null : entry;
}

// "Popular fares" table on /pricing and the home page. Each row is shown only
// when getRates(path) has a price, so nothing appears until rates exist.
export const popularFares = [
  { label: 'Dedham to Logan', path: '/dedham-taxi' },
  { label: 'Westwood to Logan', path: '/westwood-taxi' },
  { label: 'Needham to Logan', path: '/needham-taxi' },
  { label: 'Norwood to Logan', path: '/norwood-taxi' },
  { label: 'Wellesley to Logan', path: '/wellesley-taxi' },
  { label: 'Milton to Logan', path: '/milton-taxi' },
];

// Optional surcharge added by the quote estimator when "late night" is
// ticked. null = no surcharge offered. TODO(client): late-night fee, if any.
export const LATE_NIGHT_FEE = null;

export const fareRows = () =>
  popularFares.map((fare) => ({ ...fare, rates: getRates(fare.path) })).filter((fare) => fare.rates);
