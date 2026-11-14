import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { SITE_CONTAINER } from '../styles/container';
import { BTN_TEAL, BTN_OUTLINE } from '../styles/buttons';
import { BUSINESS, TEL_HREF } from '../data/business';

// Served from /public (stable, unhashed path) instead of a Vite-hashed
// import so index.html can <link rel="preload"> the exact same URL and the
// browser can start fetching it before React even renders this component.
const HERO_SRCSET =
  '/images/hero-640.webp 640w, /images/hero-1024.webp 1024w, /images/hero-1376.webp 1376w';

export default function Hero() {
  return (
    // <=380px (e.g. 360x640, 375x667): the hero sizes to its content instead of
    // a fixed 560px minimum, so every CTA clears the fixed mobile action bar.
    <section className="relative min-h-[650px] max-[1080px]:min-h-[590px] max-[600px]:min-h-[560px] max-[380px]:min-h-0 max-[380px]:py-6 grid place-items-center text-off-white overflow-hidden">

      {/* LCP Hero Image */}
      <img
        src="/images/hero-1376.webp"
        srcSet={HERO_SRCSET}
        sizes="100vw"
        alt="Black SUV car service waiting at Boston Logan Airport terminal"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center max-[600px]:object-[58%_center]"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[rgba(3,14,17,.50)] to-[rgba(3,14,17,.67)]"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div
        className={`${SITE_CONTAINER} relative z-10 flex flex-col items-center gap-6 max-[600px]:gap-4 max-[380px]:gap-3 text-center`}
      >
        <h1 className="font-bold text-[64px] max-[768px]:text-[44px] max-[600px]:text-[38px] max-[380px]:text-[32px] leading-[1.125] max-[600px]:leading-tight tracking-[-0.96px] text-off-white whitespace-nowrap max-[768px]:whitespace-normal">
          Dedham Airport Taxi &<br />
          Car Service
        </h1>

        <p className="max-w-[760px] text-[24px] max-[600px]:text-[16px] max-[380px]:text-[15px] leading-[1.25] text-off-white">
          Reliable 24/7 airport transportation between Dedham, MA and Boston
          Logan International Airport, with professional service for airport
          transfers, corporate travel, and special occasions.
        </p>

        <div className="flex gap-4 items-center pt-4 max-[600px]:pt-2 max-[380px]:pt-0 max-[600px]:flex-col max-[380px]:gap-3 max-[600px]:w-full">
          <Link
            className={`${BTN_TEAL} max-[600px]:w-full max-[380px]:py-3`}
            to="/contact/"
          >
            Request a Ride
          </Link>

          <a
            className={`${BTN_OUTLINE} gap-2 max-[600px]:w-full max-[380px]:py-[11.5px]`}
            href={TEL_HREF}
          >
            <Phone size={18} aria-hidden="true" />
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>

        {/* Sets expectations: the form sends a request, dispatch confirms it. */}
        <p className="text-[15px] max-[600px]:text-[14px] max-[380px]:text-[13px] leading-[1.5] text-off-white/90">
          Free, no-obligation quote. We confirm every ride with you by phone or text.
          <br />
          {/* inline-block + py-1 gives the text link a >=24px tap target. */}
          <Link
            className="inline-block py-1 underline underline-offset-4 hover:text-white"
            to="/services/"
          >
            Explore our services
          </Link>
        </p>
      </div>
    </section>
  );
}