import InstagramIcon from '../components/InstagramIcon';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { CircleCheck, Mail, MapPin, Phone, Tag } from 'lucide-react';

import bg from '../assets/images/real-suburban-airport.webp';

import AddressInput from '../components/AddressInput';
import SchemaMarkup from '../components/SchemaMarkup';
import PageMeta from '../components/PageMeta';
import { contactSchema } from '../data/schema';
import { SITE_CONTAINER } from '../styles/container';
import { ADDRESS, BUSINESS, INSTAGRAM_HANDLE, INSTAGRAM_URL, SERVICE_AREA_LABEL, SHOW_ADDRESS, TEL_HREF } from '../data/business';
import { trackAdsConversion, trackEvent } from '../lib/analytics';

const COUNTRY_CODES = [
  { code: '+1', country: 'US/CA' },
  { code: '+44', country: 'UK' },
  { code: '+61', country: 'AU' },
  { code: '+33', country: 'FR' },
  { code: '+49', country: 'DE' },
  { code: '+971', country: 'UAE' },
  { code: '+961', country: 'LB' },
  { code: '+91', country: 'IN' },
  { code: '+81', country: 'JP' },
];

const SERVICE_TYPES = [
  'Airport — to Logan (BOS)',
  'Airport — from Logan (BOS)',
  'Airport — other (PVD / MHT)',
  'Point to Point Transportation',
  'Night Out',
  'Hourly Limo',
];

const CHILD_SEATS = ['None', 'Infant', 'Toddler', 'Booster'];

const initial = {
  name: '',
  email: '',
  countryCode: '+1',
  phone: '',
  serviceType: 'Airport — to Logan (BOS)',
  pickupLocation: '',
  dropoffLocation: '',
  passengers: '1',
  suitcases: '0',
  carType: 'Luxury Sedan (Up to 3 passengers)',
  pickupDate: '',
  pickupHour: '',
  flightNumber: '',
  airline: '',
  roundTrip: false,
  returnDate: '',
  returnHour: '',
  returnFlightNumber: '',
  childSeat: 'None',
  notes: '',
  couponCode: '',
};

const inputClasses =
  // Touch devices (and narrow windows) get 16px text and ~48px-tall fields:
  // under 16px iOS Safari zooms the page on focus, and min-h stops empty
  // iOS date/time inputs collapsing. Mouse users at >=640px keep the
  // original compact sizes via the pointer-fine:sm: overrides.
  'w-full border border-slate-300 bg-white text-slate-700 px-3 py-3 pointer-fine:sm:py-2 min-h-12 pointer-fine:sm:min-h-0 rounded-md outline-none text-base pointer-fine:sm:text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all';

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle');

  // Allows links like /contact/?coupon=SAVE25 (e.g. from Instagram) to
  // prefill the coupon field.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('coupon');
    // Quick-quote form on the home page and the price estimator send
    // pickup / dropoff / when (datetime-local) / car (sedan|suv|sprinter).
    const when = params.get('when') || '';
    const [date, time] = when.split('T');
    setForm((f) => ({
      ...f,
      ...(code && { couponCode: code.trim().toUpperCase().slice(0, 30) }),
      ...(params.get('pickup') && { pickupLocation: params.get('pickup').slice(0, 200) }),
      ...(params.get('dropoff') && { dropoffLocation: params.get('dropoff').slice(0, 200) }),
      ...(/^\d{4}-\d{2}-\d{2}$/.test(date || '') && { pickupDate: date }),
      ...(/^\d{2}:\d{2}/.test(time || '') && { pickupHour: time.slice(0, 5) }),
      ...(params.get('car') === 'suv' && { carType: 'Luxury SUV (3-6 passengers)' }),
      ...(params.get('car') === 'sprinter' && { carType: 'Mercedes-Benz Sprinter (Up to 14 passengers)' }),
    }));
  }, []);

  const update = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (status === 'error') setStatus('idle');
  };

  const submit = async (e) => {
    e.preventDefault();

    setStatus('sending');

    const templateParameters = {
      customer_name: form.name,
      customer_email: form.email,
      reply_to: form.email,
      phone: `${form.countryCode} ${form.phone}`,
      service_type: form.serviceType,
      pickup_location: form.pickupLocation,
      dropoff_location: form.dropoffLocation,
      passengers: form.passengers,
      suitcases: form.suitcases,
      car_type: form.carType,
      pickup_date: form.pickupDate,
      pickup_hour: form.pickupHour,
      flight_number: form.flightNumber || 'N/A',
      airline: form.airline || 'N/A',
      round_trip: form.roundTrip ? 'Yes' : 'No',
      return_date: form.roundTrip ? form.returnDate : 'N/A',
      return_hour: form.roundTrip ? form.returnHour : 'N/A',
      return_flight_number: form.roundTrip ? form.returnFlightNumber || 'N/A' : 'N/A',
      child_seat: form.childSeat,
      notes: form.notes || 'N/A',
      coupon_code: form.couponCode.trim() || 'N/A',
    };

    // Dev-only: lets you confirm every field reaches the EmailJS template.
    if (import.meta.env.DEV) console.info('Booking payload', templateParameters);

    // Fire-and-forget: creates the driver's Google Calendar event + reminders.
    // text/plain + no-cors avoids a preflight; a failure here never blocks
    // the booking email below.
    const webhook = import.meta.env.VITE_BOOKING_WEBHOOK_URL;
    if (webhook) {
      fetch(webhook, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          ...templateParameters,
          token: import.meta.env.VITE_BOOKING_WEBHOOK_TOKEN,
        }),
        keepalive: true,
      }).catch(() => {});
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParameters,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      trackEvent('booking_submit', {
        service_type: form.serviceType,
        car_type: form.carType,
        coupon_used: form.couponCode.trim() ? 'yes' : 'no',
      });
      trackEvent('generate_lead', {
        service_type: form.serviceType,
        car_type: form.carType,
      });
      trackAdsConversion('lead');

      setStatus('success');
      setForm(initial);
    } catch (error) {
      console.error('EmailJS error:', error);

      setStatus('error');
    }
  };

  return (
    <section
      className="min-h-[870px] bg-cover bg-[center_55%] flex items-center py-12 sm:py-16"
      style={{
        backgroundImage: `linear-gradient(
          90deg,
          rgba(3, 18, 22, 0.85),
          rgba(3, 18, 22, 0.45)
        ), url(${bg})`,
      }}
    >
      <PageMeta
        title="Request a Ride | Contact Dedham Airport Taxi & Livery"
        description="Book your airport taxi or car service in Dedham, MA. Call 781-777-8033 or request a ride online for 24/7 reliable transportation to Boston Logan Airport."
        path="/contact"
      />
      <SchemaMarkup schema={contactSchema} />

      {/*
        Mobile order: H1 -> form -> intro text + contact details, so the form
        starts near the top of the screen. Below lg the left column uses
        `contents`, which lets its children be ordered around the form; at lg
        it is a normal block again, so the desktop layout is unchanged.
      */}
      <div
        className={`${SITE_CONTAINER} grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-16 items-center`}
      >
        {/* Left Side Content */}
        <div className="text-white contents lg:block">
          <h1 className="order-1 lg:order-none text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-0 lg:mb-4 leading-tight">
            Request a Ride
          </h1>

          <p className="order-3 lg:order-none text-sm sm:text-base text-slate-200 max-w-lg mb-0 lg:mb-8 leading-relaxed">
            Experience the pinnacle of reliable, sophisticated transportation.
            Whether for corporate travel, airport transfers, or a special
            evening, our premium fleet and professional chauffeurs await.
          </p>

          <div className="order-3 lg:order-none border-t border-white/20 pt-6 space-y-4">
            <a
              className="flex items-center gap-3 text-sm font-medium text-slate-200 hover:text-teal-400 transition-colors"
              href={TEL_HREF}
            >
              <Phone size={18} className="text-teal-400 shrink-0" />
              {BUSINESS.phoneDisplay}
            </a>

            <a
              className="flex items-center gap-3 text-sm font-medium text-slate-200 hover:text-teal-400 transition-colors"
              href={`mailto:${BUSINESS.email}`}
            >
              <Mail size={18} className="text-teal-400 shrink-0" />
              {BUSINESS.email}
            </a>

            <span className="flex items-center gap-3 text-sm font-medium text-slate-200">
              <MapPin size={18} className="text-teal-400 shrink-0" />
              {SHOW_ADDRESS
                ? `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postalCode}`
                : SERVICE_AREA_LABEL}
            </span>

            <a
              className="flex items-center gap-3 text-sm font-medium text-slate-200 hover:text-teal-400 transition-colors"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon size={18} className="text-teal-400 shrink-0" />
              {INSTAGRAM_HANDLE} — follow for coupon codes
            </a>
          </div>
        </div>

        {/* Right Side Form */}
        {status === 'success' ? (
          <div
            role="status"
            className="order-2 lg:order-none bg-white rounded-xl p-6 sm:p-8 shadow-2xl border border-slate-100 max-w-xl w-full mx-auto text-center"
          >
            <CircleCheck size={40} className="mx-auto mb-3 text-teal-600" aria-hidden="true" />
            {/* Confirmation stays manual: the team follows up before the ride is reserved. */}
            <h2 className="text-xl font-semibold text-teal-700 mb-3">
              Thank You!
              <span className="block text-base text-slate-800 mt-1">
                Your Ride Request Has Been Received.
              </span>
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Our team will contact you by phone or text to review your ride details and
              confirm your reservation.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed mb-5">
              Need it sooner? Call{' '}
              <a className="font-semibold text-teal-700 underline" href={TEL_HREF}>
                781-777-8033
              </a>
              .
            </p>
            <button
              type="button"
              className="text-xs font-semibold tracking-wider uppercase text-teal-700 underline cursor-pointer"
              onClick={() => setStatus('idle')}
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form
            className="order-2 lg:order-none bg-white rounded-xl p-6 sm:p-8 shadow-2xl border border-slate-100 max-w-xl w-full mx-auto"
            method="post"
            action="/contact/"
            onSubmit={submit}
          >
            {/* Intro notice: the team follows up to confirm (Terms: "preliminary request"). */}
            <div className="mb-4 rounded-md border border-teal-100 border-l-4 border-l-teal-600 bg-teal-50 px-3 py-2 leading-snug">
              <p className="mb-0.5 text-sm font-semibold text-slate-800">Ready for Your Ride?</p>
              <p className="text-[13px] pointer-fine:sm:text-xs text-slate-700">
                Fill out the form below, and our team will contact you to confirm your reservation details.
              </p>
            </div>

            {/* Section 1 */}
            <FormSection title="01 Passenger Info">
              <div className="grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-4">
                <Field label="FULL NAME" htmlFor="name" required>
                  <input
                    id="name"
                    className={inputClasses}
                    required
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="John Doe"
                    autoComplete="name"
                  />
                </Field>

                <Field label="EMAIL ADDRESS" htmlFor="email" required>
                  <input
                    id="email"
                    className={inputClasses}
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="john@example.com"
                    autoComplete="email"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-4 mt-4">
                <Field label="PHONE NUMBER" htmlFor="phone" required>
                  <div className="flex items-center border border-slate-300 bg-white rounded-md focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition-all overflow-hidden">
                    <select
                      className="bg-slate-50 border-r border-slate-200 text-slate-700 px-2 py-3 pointer-fine:sm:py-2 outline-none text-base pointer-fine:sm:text-sm font-medium cursor-pointer shrink-0 h-full"
                      name="countryCode"
                      aria-label="Phone country code"
                      value={form.countryCode}
                      onChange={update}
                    >
                      {COUNTRY_CODES.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.code} ({item.country})
                        </option>
                      ))}
                    </select>

                    <input
                      id="phone"
                      className="w-full bg-transparent text-slate-700 px-3 py-3 pointer-fine:sm:py-2 outline-none text-base pointer-fine:sm:text-sm"
                      required
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={update}
                      placeholder="(555) 000-0000"
                      autoComplete="tel"
                    />
                  </div>
                </Field>

                <Field label="SERVICE TYPE" htmlFor="serviceType" required>
                  <select
                    id="serviceType"
                    className={inputClasses}
                    name="serviceType"
                    value={form.serviceType}
                    onChange={update}
                  >
                    {SERVICE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </FormSection>

            {/* Section 2 */}
            <FormSection title="02 Trip Details">
              <div className="grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-4">
                <Field label="PICK-UP LOCATION" htmlFor="pickupLocation" required>
                  <AddressInput
                    id="pickupLocation"
                    className={inputClasses}
                    required
                    name="pickupLocation"
                    value={form.pickupLocation}
                    onChange={update}
                    placeholder="Street address, city, or airport"
                  />
                </Field>

                <Field label="DROP-OFF LOCATION" htmlFor="dropoffLocation" required>
                  <AddressInput
                    id="dropoffLocation"
                    className={inputClasses}
                    required
                    name="dropoffLocation"
                    value={form.dropoffLocation}
                    onChange={update}
                    placeholder="Street address, city, or airport"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-4 mt-4">
                <Field label="PICKUP DATE" htmlFor="pickupDate" required>
                  <input
                    id="pickupDate"
                    className={inputClasses}
                    required
                    type="date"
                    name="pickupDate"
                    value={form.pickupDate}
                    onChange={update}
                  />
                </Field>

                <Field label="PICKUP HOUR" htmlFor="pickupHour" required>
                  <input
                    id="pickupHour"
                    className={inputClasses}
                    required
                    type="time"
                    name="pickupHour"
                    value={form.pickupHour}
                    onChange={update}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-4 mt-4">
                <Field label="PICKUP FLIGHT NUMBER (OPTIONAL)" htmlFor="flightNumber">
                  <input
                    id="flightNumber"
                    className={inputClasses}
                    name="flightNumber"
                    value={form.flightNumber}
                    onChange={update}
                    placeholder="e.g. AA 1234"
                  />
                </Field>

                <Field label="AIRLINE (OPTIONAL)" htmlFor="airline">
                  <input
                    id="airline"
                    className={inputClasses}
                    name="airline"
                    value={form.airline}
                    onChange={update}
                    placeholder="e.g. Delta"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-4 mt-4">
                <Field label="NUMBER OF PASSENGERS" htmlFor="passengers" required>
                  <input
                    id="passengers"
                    className={inputClasses}
                    required
                    type="number"
                    min="1"
                    max="14"
                    name="passengers"
                    value={form.passengers}
                    onChange={update}
                  />
                </Field>

                <Field label="NUMBER OF SUITCASES" htmlFor="suitcases" required>
                  <input
                    id="suitcases"
                    className={inputClasses}
                    required
                    type="number"
                    min="0"
                    max="10"
                    name="suitcases"
                    value={form.suitcases}
                    onChange={update}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 sm:items-end gap-4 mt-4">
                <Field label="CAR TYPE" htmlFor="carType" required>
                  <select
                    id="carType"
                    className={inputClasses}
                    name="carType"
                    value={form.carType}
                    onChange={update}
                  >
                    <option value="Luxury Sedan (Up to 3 passengers)">
                      Luxury Sedan (Up to 3 passengers)
                    </option>
                    <option value="Luxury SUV (3-6 passengers)">
                      Luxury SUV (3-6 passengers)
                    </option>
                    <option value="Mercedes-Benz Sprinter (Up to 14 passengers)">
                      Mercedes-Benz Sprinter (Up to 14 passengers)
                    </option>
                  </select>
                </Field>

                <Field label="CHILD SEAT NEEDED" htmlFor="childSeat">
                  <select
                    id="childSeat"
                    className={inputClasses}
                    name="childSeat"
                    value={form.childSeat}
                    onChange={update}
                  >
                    {CHILD_SEATS.map((seat) => (
                      <option key={seat} value={seat}>
                        {seat}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="roundTrip"
                  className="flex items-center gap-3 pointer-fine:sm:gap-2 min-h-11 pointer-fine:sm:min-h-0 text-base pointer-fine:sm:text-sm font-medium text-slate-700 cursor-pointer"
                >
                  <input
                    id="roundTrip"
                    type="checkbox"
                    name="roundTrip"
                    checked={form.roundTrip}
                    onChange={update}
                    className="h-5 w-5 pointer-fine:sm:h-4 pointer-fine:sm:w-4 accent-teal-700"
                  />
                  Round trip (book my return too)
                </label>
              </div>

              {form.roundTrip && (
                <div className="grid grid-cols-1 sm:grid-cols-3 sm:items-end gap-4 mt-4">
                  <Field label="RETURN DATE" htmlFor="returnDate" required>
                    <input
                      id="returnDate"
                      className={inputClasses}
                      required
                      type="date"
                      name="returnDate"
                      value={form.returnDate}
                      onChange={update}
                    />
                  </Field>

                  <Field label="RETURN HOUR" htmlFor="returnHour" required>
                    <input
                      id="returnHour"
                      className={inputClasses}
                      required
                      type="time"
                      name="returnHour"
                      value={form.returnHour}
                      onChange={update}
                    />
                  </Field>

                  <Field label="RETURN FLIGHT (OPTIONAL)" htmlFor="returnFlightNumber">
                    <input
                      id="returnFlightNumber"
                      className={inputClasses}
                      name="returnFlightNumber"
                      value={form.returnFlightNumber}
                      onChange={update}
                      placeholder="e.g. AA 1234"
                    />
                  </Field>
                </div>
              )}

              <div className="mt-4">
                <Field label="NOTES (OPTIONAL)" htmlFor="notes">
                  <textarea
                    id="notes"
                    className={inputClasses}
                    rows={3}
                    name="notes"
                    value={form.notes}
                    onChange={update}
                    placeholder="Anything else we should know?"
                  />
                </Field>
              </div>

              <div className="mt-4">
                <Field label="COUPON CODE (OPTIONAL)" htmlFor="couponCode">
                  <div className="relative">
                    <Tag
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-600 pointer-events-none"
                    />
                    <input
                      id="couponCode"
                      className={`${inputClasses} pl-8 uppercase tracking-wider`}
                      name="couponCode"
                      value={form.couponCode}
                      onChange={update}
                      maxLength={30}
                      placeholder="Enter code from our Instagram"
                      autoComplete="off"
                      autoCapitalize="characters"
                    />
                  </div>
                </Field>
                <p className="text-[13px] pointer-fine:sm:text-[11px] text-slate-500 mt-1">
                  Found a code on Instagram? Enter it and we&apos;ll apply it when we confirm your ride.
                </p>
              </div>
            </FormSection>

            <button
              className="w-full py-4 pointer-fine:sm:py-3 cursor-pointer bg-turquoise hover:bg-[#1E5152] text-white font-semibold text-sm pointer-fine:sm:text-xs tracking-wider uppercase rounded-md transition-all shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 mt-2"
              type="submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending Request...' : 'Send Ride Request →'}
            </button>

            <p className="text-center text-[13px] pointer-fine:sm:text-[11px] text-slate-500 mt-3">
              By submitting you agree to our{' '}
              <Link className="underline" to="/privacy/">
                Privacy Policy
              </Link>
              .
            </p>

            {status === 'error' && (
              <p role="alert" className="text-center text-sm pointer-fine:sm:text-xs font-medium mt-3 text-red-700">
                We could not send your request. Please try again or call{' '}
                <a className="underline" href={TEL_HREF}>
                  781-777-8033
                </a>
                .
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

function FormSection({ title, children }) {
  return (
    <div className="mb-6">
      <h2 className="text-sm font-semibold text-slate-800 tracking-wide uppercase border-b border-slate-200 pb-2 mb-4">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Field({ label, htmlFor, required, children }) {
  return (
    <div className="block">
      <label
        htmlFor={htmlFor}
        className="block text-xs pointer-fine:sm:text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1.5 pointer-fine:sm:mb-1"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}
