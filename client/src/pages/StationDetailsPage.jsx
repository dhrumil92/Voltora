import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { API_URL } from '../api';
import BookingForm from '../components/booking/BookingForm';
import ErrorMessage from '../components/common/ErrorMessage';
import Loading from '../components/common/Loading';
import StationMap from '../components/stations/StationMap';

export default function StationDetailsPage() {
  const { id } = useParams();
  const [station, setStation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStation = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}/api/stations/${id}`);
        const data = await response.json();

        if (!response.ok) {
          setError(data.message || 'Failed to load station details');
          setLoading(false);
          return;
        }

        setStation(data.data);
        setLoading(false);
      } catch {
        setError('Could not connect to server');
        setLoading(false);
      }
    };

    fetchStation();
  }, [id]);

  if (loading) {
    return <Loading message="Loading station details..." />;
  }

  if (error || !station) {
    return (
      <section className="space-y-4">
        <ErrorMessage message={error || 'Station not found'} />
        <Link
          to="/"
          className="inline-block rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Back to Stations
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <Link to="/" className="text-sm font-medium text-emerald-600 hover:underline">
          &larr; Back to Stations
        </Link>
      </div>

      <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{station.name}</h1>
            <p className="text-sm font-medium text-emerald-700">{station.city}</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {station.chargerType}
          </span>
        </div>

        <p className="mb-5 text-sm text-gray-600">{station.address}</p>

        <div className="grid grid-cols-2 gap-3 rounded-lg bg-gray-50 p-4 text-sm sm:grid-cols-4">
          <div>
            <p className="text-xs text-gray-500">Power Output</p>
            <p className="font-semibold text-gray-900">{station.powerKW} kW</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Price</p>
            <p className="font-semibold text-gray-900">Rs {station.pricePerUnit}/kWh</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Total Slots</p>
            <p className="font-semibold text-gray-900">{station.totalSlots}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Coordinates</p>
            <p className="font-semibold text-gray-900">
              {station.latitude}, {station.longitude}
            </p>
          </div>
        </div>
      </article>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <StationMap
          latitude={station.latitude}
          longitude={station.longitude}
          name={station.name}
        />
        <BookingForm stationId={station._id} />
      </div>
    </section>
  );
}
