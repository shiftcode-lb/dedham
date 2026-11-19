import { locations, locationPath } from './locations.js';

// The single service-area list. The homepage "Our Service Areas" list, the
// homepage FAQ answer, and the structured data (areaServed) all read from
// it, and scripts/check-dist.mjs fails the build if any town page
// (locations.js) is missing from it.
//
// Order: towns with their own page first, then the other areas, each group
// roughly nearest-to-Dedham first.
//
// type: 'town' (default, a municipality) | 'neighborhood' (part of the City
// of Boston) | 'region'. schemaName: the official spelling used in
// structured data when the displayed name is a common short form.
//
// TODO(client): confirm which of the areas without a page are actually
// served, and mirror the final list in Google Business Profile / Bing Places.
const AREAS = [
  // Towns and neighbourhoods with their own page.
  { name: 'Dedham' },
  { name: 'Hyde Park', type: 'neighborhood' },
  { name: 'West Roxbury', type: 'neighborhood' },
  { name: 'Roslindale', type: 'neighborhood' },
  { name: 'Westwood' },
  { name: 'Norwood' },
  { name: 'Needham' },
  { name: 'Milton' },
  { name: 'Canton' },
  { name: 'Dover' },
  { name: 'Wellesley' },
  { name: 'Medfield' },
  { name: 'Walpole' },
  { name: 'Sharon' },

  // Other areas listed on the site (no dedicated page).
  { name: 'Brookline' },
  { name: 'Newton' },
  { name: 'Quincy' },
  { name: 'Watertown' },
  { name: 'Natick' },
  { name: 'Cambridge' },
  { name: 'Sherborn' },
  { name: 'Boston' },
  { name: 'Waltham' },
  { name: 'Everett' },
  { name: 'Foxboro', schemaName: 'Foxborough' },
  { name: 'Wayland' },
  { name: 'Framingham' },
  { name: 'Medford' },
  { name: 'Malden' },
  { name: 'Lincoln' },
  { name: 'Franklin' },
  { name: 'Bedford' },
  { name: 'Burlington' },
  { name: 'Hopkinton' },
  { name: 'Cohasset' },
  { name: 'Marlboro', schemaName: 'Marlborough' },
  { name: 'Carlisle' },
  { name: 'Marblehead' },
  { name: 'Beverly' },
  { name: 'Andover' },
  { name: 'Falmouth' },
  { name: 'Cape Cod', type: 'region' },
];

const pagePathByName = Object.fromEntries(
  locations.map((loc) => [loc.name, `${locationPath(loc.slug)}/`]),
);

// [{ name, type, schemaName, path }] — path is the town page ('/norwood-taxi/')
// or null when the area has no page.
export const serviceAreas = AREAS.map((area) => ({
  type: 'town',
  schemaName: area.name,
  ...area,
  path: pagePathByName[area.name] ?? null,
}));

// Areas that have their own town page, in list order.
export const pageAreas = serviceAreas.filter((area) => area.path);

export const findServiceArea = (name) => serviceAreas.find((area) => area.name === name);

// schema.org Place for an area: towns are Cities in Massachusetts; Hyde
// Park, West Roxbury and Roslindale are neighbourhoods of the City of Boston.
const MASSACHUSETTS = { '@type': 'State', name: 'Massachusetts' };
const BOSTON = { '@type': 'City', name: 'Boston', containedInPlace: MASSACHUSETTS };

export function areaPlace(area) {
  if (area.type === 'neighborhood') return { '@type': 'Place', name: area.schemaName, containedInPlace: BOSTON };
  if (area.type === 'region') return { '@type': 'Place', name: area.schemaName, containedInPlace: MASSACHUSETTS };
  return { '@type': 'City', name: area.schemaName, containedInPlace: MASSACHUSETTS };
}
