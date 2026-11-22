import Hero from '../sections/Hero';
import HomeServices from '../sections/HomeServices';
import LocationCoverage from '../sections/LocationCoverage';
import Testimonials from '../sections/Testimonials';
import FAQ from '../sections/FAQ';
import QuickQuote from '../components/QuickQuote';
import TrustBlock from '../components/TrustBlock';
import FareTable from '../components/FareTable';
import ReviewBadge from '../components/ReviewBadge';

import chauffeurImg from '../assets/images/real-mercedes-chauffeur-small.webp';

import SchemaMarkup from '../components/SchemaMarkup';
import PageMeta from '../components/PageMeta';
import { homeSchema } from '../data/schema';
import { SITE_CONTAINER } from '../styles/container';

export default function Home() {
  return (
    <>
      <PageMeta
        title="Dedham Airport Taxi & Car Service | Logan Airport Transportation"
        description="Book reliable Dedham airport taxi and car service to Boston Logan Airport. Professional airport transportation, private rides, corporate travel, and local car service in Dedham, MA."
        path="/"
      />
      <SchemaMarkup schema={homeSchema} />
      <Hero />
      <QuickQuote />

      <section className="py-20 bg-off-white">
        <div
          className={`${SITE_CONTAINER} flex max-[1080px]:flex-col gap-20 max-[1080px]:gap-10 items-center`}
        >
          <div className="flex-1 flex flex-col gap-6">
            <h2 className="font-semibold text-[32px] text-turquoise leading-[1.25] tracking-[-0.32px]">
              Reliable Airport Taxi & Livery Service
              <br />
              in Dedham, MA
            </h2>

            <p className="text-[16px] text-charcoal leading-[1.56]">
              Dedham Airport Taxi & Livery provides reliable airport transportation
              between Dedham, Boston Logan International Airport, and destinations
              throughout Greater Boston. Our professional chauffeurs provide
              comfortable, on-time transportation for airport transfers, local rides,
              corporate travel, and special events.
            </p>

            <div className="border-l-4 border-brown pl-5 text-[16px] text-turquoise">
              <ReviewBadge className="text-turquoise" />
              <p className="text-[14px] font-medium text-muted mt-1">Open 24/7 · Flat rates confirmed at booking</p>
            </div>
          </div>

          <div className="flex-1 w-full h-[400px] border border-[#c8b3a0] rounded-xl overflow-hidden">
            <img
              className="w-full h-full object-cover object-[center_56%]"
              src={chauffeurImg}
              alt="Dedham Airport Taxi professional chauffeur providing airport car service"
            />
          </div>
        </div>
      </section>

      <HomeServices />

      <TrustBlock />

      <FareTable />

      <Testimonials home />

      <LocationCoverage />

      <FAQ />
    </>
  );
}
