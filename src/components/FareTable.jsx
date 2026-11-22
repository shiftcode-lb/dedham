import { Link } from 'react-router-dom';
import { fareRows } from '../data/rates';
import { SITE_CONTAINER } from '../styles/container';

// "Popular fares" — renders nothing until rates.js has real prices.
export default function FareTable() {
  const rows = fareRows();
  if (rows.length === 0) return null;

  return (
    <section className="py-14 bg-off-white" aria-labelledby="fares-heading">
      <div className={`${SITE_CONTAINER} max-w-[820px]`}>
        <h2 id="fares-heading" className="font-semibold text-[28px] text-turquoise mb-2">
          Popular fares
        </h2>
        <p className="text-[14px] text-muted mb-6">
          Flat rates. Your exact rate is confirmed at booking.
        </p>
        <table className="w-full text-left border border-line bg-white">
          <thead className="bg-[#eef3f3] text-[13px] uppercase tracking-wider text-muted">
            <tr>
              <th scope="col" className="p-4">Route</th>
              <th scope="col" className="p-4">Sedan</th>
              <th scope="col" className="p-4">SUV</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.path} className="border-t border-line">
                <th scope="row" className="p-4 font-medium">
                  <Link to={`${row.path}/`} className="text-turquoise-dark underline">
                    {row.label}
                  </Link>
                </th>
                <td className="p-4">{row.rates.sedan != null ? `$${row.rates.sedan}` : '—'}</td>
                <td className="p-4">{row.rates.suv != null ? `$${row.rates.suv}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
