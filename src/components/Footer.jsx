import InstagramIcon from './InstagramIcon';
import { Link, NavLink } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONTAINER } from '../styles/container';
import { ADDRESS, BUSINESS, INSTAGRAM_HANDLE, INSTAGRAM_URL, SERVICE_AREA_LABEL, SHOW_ADDRESS, TEL_HREF } from '../data/business';

const linkClasses =
  'flex gap-2.5 items-center text-sm text-[#d7dfe0] hover:text-[#65b3b0] transition-colors no-underline [&.active]:text-[#65b3b0]';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-14 pb-10 border-t border-turquoise">
      <div
        className={`${SITE_CONTAINER} grid grid-cols-3 gap-10 max-[768px]:grid-cols-1 max-[768px]:gap-8 items-stretch`}
      >
        {/* Left section */}
        <div className="justify-self-start flex flex-col justify-between h-full">
          <div>
            <Link
              className="font-display text-lg font-bold text-[#6FC4C3] inline-block mb-3 hover:opacity-90 transition-opacity"
              to="/"
            >
              Dedham Airport Taxi &amp; Livery
            </Link>

            <p className="text-xs sm:text-sm leading-relaxed text-[#d7dfe0] max-w-[330px] mb-4">
              Providing premium, reliable, and professional transportation
              services in Dedham and the Greater Boston area.
            </p>
          </div>

          <p className="text-xs text-[#d7dfe0] mt-auto">
            © 2026 Dedham Airport Taxi &amp; Livery. Developed by{' '}
            <a
              href="https://shiftcode.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7DD3D0] underline hover:text-white transition-colors"
            >
              ShiftCode
            </a>
            .
          </p>
        </div>

        {/* Center section */}
        <div className="justify-self-center max-[768px]:justify-self-start flex flex-col h-full">
          <h2 className="text-xs font-semibold text-white tracking-wider uppercase mb-4">
            Quick Links
          </h2>

          <nav className="flex flex-col space-y-2.5">
            <NavLink className={linkClasses} to="/" end>
              Home
            </NavLink>

            <NavLink className={linkClasses} to="/about/">
              About
            </NavLink>

            <NavLink className={linkClasses} to="/services/">
              Services
            </NavLink>

            <NavLink className={linkClasses} to="/service-areas/">
              Service Areas
            </NavLink>

            <NavLink className={linkClasses} to="/routes/">
              Airport Routes
            </NavLink>

            <NavLink className={linkClasses} to="/pricing/">
              Pricing
            </NavLink>

            <NavLink className={linkClasses} to="/fleet/">
              Fleet
            </NavLink>

            <NavLink className={linkClasses} to="/logan-airport-car-service/">
              Logan Airport Car Service
            </NavLink>

            <NavLink className={linkClasses} to="/services-and-airports/">
              Airports &amp; Services
            </NavLink>

            <NavLink className={linkClasses} to="/faq/">
              FAQ
            </NavLink>

            <NavLink className={linkClasses} to="/blog/">
              Blog
            </NavLink>

            <NavLink className={linkClasses} to="/contact/">
              Contact
            </NavLink>

            <NavLink className={linkClasses} to="/safety/">
              Safety
            </NavLink>

            <NavLink className={linkClasses} to="/terms/">
              Terms and Conditions
            </NavLink>

            <NavLink className={linkClasses} to="/privacy/">
              Privacy Policy
            </NavLink>
          </nav>
        </div>

        {/* Right section */}
        <div className="justify-self-end max-[768px]:justify-self-start flex flex-col h-full">
          <h2 className="text-xs font-semibold text-white tracking-wider uppercase mb-4">
            Contact Us
          </h2>

          <div className="flex flex-col space-y-3">
            <a
              className={`${linkClasses} [&_svg]:text-[#65b3b0] [&_svg]:flex-none`}
              href={TEL_HREF}
            >
              <Phone size={16} />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <a
              className={`${linkClasses} [&_svg]:text-[#65b3b0] [&_svg]:flex-none`}
              href={`mailto:${BUSINESS.email}`}
            >
              <Mail size={16} />
              <span>{BUSINESS.email}</span>
            </a>

            <a
              className={`${linkClasses} [&_svg]:text-[#65b3b0] [&_svg]:flex-none`}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon size={16} />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>

            <div
              className={`${linkClasses} items-start [&_svg]:text-[#65b3b0] [&_svg]:flex-none [&_svg]:mt-0.5`}
            >
              <MapPin size={16} />

              {SHOW_ADDRESS ? (
                <span>
                  {ADDRESS.street}
                  <br />
                  {ADDRESS.city}, {ADDRESS.region} {ADDRESS.postalCode}
                </span>
              ) : (
                <span>{SERVICE_AREA_LABEL}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}