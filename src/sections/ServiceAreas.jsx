import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { serviceAreas } from '../data/serviceAreas';
import { locations, locationPath } from '../data/locations';

// Towns that have their own page are linked to it; the rest stay plain text
// so no link ever points at a page that doesn't exist.
const pageFor = Object.fromEntries(locations.map((loc) => [loc.name, `${locationPath(loc.slug)}/`]));

const LINK_CLASSES =
  'underline decoration-white/25 underline-offset-4 hover:decoration-current hover:text-white';

export default function ServiceAreas() {
  return (
    <div>
      <h2 className="text-[28px] max-[600px]:text-[24px] mb-6">
        Our Service Areas
      </h2>

      <div className="grid grid-cols-4 gap-x-5 gap-y-[11px] max-[600px]:grid-cols-3 max-[600px]:gap-x-2 max-[380px]:grid-cols-3">
        {serviceAreas.map((city) => (
          <div
            className="flex items-center gap-[6px] text-[10px] text-[#c4cccc] min-w-0 max-[600px]:gap-1 max-[380px]:text-[8px] [&_svg]:text-[#70b5b3] [&_svg]:flex-none"
            key={city}
          >
            <MapPin size={16} />

            {pageFor[city] ? (
              <Link to={pageFor[city]} className={`min-w-0 break-words font-medium text-sm ${LINK_CLASSES}`}>
                {city}
              </Link>
            ) : (
              <span className="min-w-0 break-words font-medium text-sm">{city}</span>
            )}
          </div>
        ))}
      </div>

      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#c4cccc]">
        <Link to="/service-areas/" className={LINK_CLASSES}>
          All service areas →
        </Link>
        <Link to="/routes/" className={LINK_CLASSES}>
          Airport routes →
        </Link>
      </p>
    </div>
  );
}
