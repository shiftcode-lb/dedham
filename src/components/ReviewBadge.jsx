import { Star } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../data/business';

// Plain-text Google rating (no review markup — Google ignores self-served
// review stars). Numbers live in business.js so they are updated in one place.
export default function ReviewBadge({ className = '' }) {
  return (
    <a
      href={GOOGLE_REVIEWS.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 no-underline ${className}`}
    >
      <span className="flex" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={16} className="fill-[#f5b301] text-[#f5b301]" />
        ))}
      </span>
      <span>
        <strong>{GOOGLE_REVIEWS.rating}</strong> on Google · {GOOGLE_REVIEWS.count}+ reviews
      </span>
    </a>
  );
}
