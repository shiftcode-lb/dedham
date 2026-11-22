import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LATE_NIGHT_FEE, fareRows } from '../data/rates';
import { trackEvent } from '../lib/analytics';
import { SITE_CONTAINER } from '../styles/container';
import { BTN_TEAL } from '../styles/buttons';

// Instant estimate = flat fare for the chosen route + vehicle (+ optional
// late-night fee). Driven only by src/data/rates.js, so it stays hidden
// until the client supplies real prices.
export default function QuoteEstimator() {
  const rows = fareRows();
  const [path, setPath] = useState(rows[0]?.path ?? '');
  const [vehicle, setVehicle] = useState('sedan');
  const [late, setLate] = useState(false);

  if (rows.length === 0) return null;

  const row = rows.find((r) => r.path === path) ?? rows[0];
  const base = row.rates[vehicle] ?? row.rates.sedan ?? row.rates.suv;
  const total = base + (late && LATE_NIGHT_FEE ? LATE_NIGHT_FEE : 0);
  const field = 'w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white';

  return (
    <section className="py-14 bg-white" aria-labelledby="estimator-heading">
      <div className={`${SITE_CONTAINER} max-w-[720px]`}>
        <h2 id="estimator-heading" className="font-semibold text-[28px] text-turquoise mb-6">
          Instant price estimate
        </h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <label className="text-[13px] font-medium">
            Route
            <select className={field} value={row.path} onChange={(e) => setPath(e.target.value)}>
              {rows.map((r) => (
                <option key={r.path} value={r.path}>{r.label}</option>
              ))}
            </select>
          </label>
          <label className="text-[13px] font-medium">
            Vehicle
            <select className={field} value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
              <option value="sedan">Sedan (up to 3)</option>
              <option value="suv">SUV (3–6)</option>
            </select>
          </label>
          {LATE_NIGHT_FEE != null && (
            <label className="text-[13px] font-medium flex items-end gap-2 pb-2">
              <input type="checkbox" checked={late} onChange={(e) => setLate(e.target.checked)} />
              Late night pickup
            </label>
          )}
        </div>
        <p className="text-[28px] font-semibold text-charcoal mb-1" aria-live="polite">
          ${total}
        </p>
        <p className="text-[13px] text-muted mb-5">
          Estimate only — your flat rate is confirmed when you book.
        </p>
        <Link
          to={`/contact/?car=${vehicle}`}
          className={BTN_TEAL}
          onClick={() => trackEvent('quote_estimate_book', { route: row.label, vehicle })}
        >
          Book this ride
        </Link>
      </div>
    </section>
  );
}
