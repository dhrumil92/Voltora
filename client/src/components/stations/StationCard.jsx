import { Link } from 'react-router-dom';

export default function StationCard({ station }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div>
        <div className="mb-2 flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-gray-900">{station.name}</h2>
            <p className="text-xs font-medium text-emerald-700">{station.city}</p>
          </div>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
            {station.chargerType}
          </span>
        </div>

        <p className="mb-4 text-sm text-gray-600">{station.address}</p>

        <div className="mb-4 grid grid-cols-3 gap-2 rounded-lg bg-gray-50 p-2.5 text-center text-xs">
          <div>
            <p className="text-gray-500">Power</p>
            <p className="font-semibold text-gray-900">{station.powerKW} kW</p>
          </div>
          <div>
            <p className="text-gray-500">Price</p>
            <p className="font-semibold text-gray-900">Rs {station.pricePerUnit}/kWh</p>
          </div>
          <div>
            <p className="text-gray-500">Slots</p>
            <p className="font-semibold text-gray-900">{station.totalSlots}</p>
          </div>
        </div>
      </div>

      <Link
        to={`/stations/${station._id}`}
        className="block w-full rounded-lg bg-emerald-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-emerald-700"
      >
        View Details &amp; Book
      </Link>
    </article>
  );
}
