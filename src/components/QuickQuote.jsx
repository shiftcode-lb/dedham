import { SITE_CONTAINER } from '../styles/container';

// Four-field quote starter for the home page. A plain GET form to
// /contact/ (works without JavaScript); Contact reads the query string and
// prefills the full booking form.
const field =
  'w-full border border-slate-300 bg-white text-slate-700 px-3 py-2.5 rounded-md text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500';

export default function QuickQuote() {
  return (
    <section className="bg-white border-b border-line py-8" aria-labelledby="quick-quote-heading">
      <div className={SITE_CONTAINER}>
        <h2 id="quick-quote-heading" className="font-semibold text-[22px] text-turquoise mb-4">
          Get a flat-rate quote
        </h2>
        <form
          action="/contact/"
          method="get"
          className="grid grid-cols-[1fr_1fr_1fr_1fr_auto] max-[1080px]:grid-cols-2 max-[600px]:grid-cols-1 gap-3 items-end"
        >
          <label className="text-[12px] font-semibold text-muted">
            Pickup
            <input className={field} name="pickup" required placeholder="Address or town" />
          </label>
          <label className="text-[12px] font-semibold text-muted">
            Drop-off
            <input className={field} name="dropoff" required placeholder="Logan, TF Green, address…" />
          </label>
          <label className="text-[12px] font-semibold text-muted">
            Date &amp; time
            <input className={field} name="when" type="datetime-local" required />
          </label>
          <label className="text-[12px] font-semibold text-muted">
            Vehicle
            <select className={field} name="car" defaultValue="sedan">
              <option value="sedan">Sedan (up to 3)</option>
              <option value="suv">SUV (3–6)</option>
              <option value="sprinter">Sprinter (up to 14)</option>
            </select>
          </label>
          <button
            type="submit"
            className="bg-turquoise hover:bg-[#1E5152] text-white rounded-lg px-6 py-2.5 text-[15px] font-medium max-[1080px]:col-span-2 max-[600px]:col-span-1"
          >
            Get quote
          </button>
        </form>
      </div>
    </section>
  );
}
