import { useEffect, useState } from 'react';
import { API_URL } from '../api';
import ErrorMessage from '../components/common/ErrorMessage';
import Loading from '../components/common/Loading';
import StationCard from '../components/stations/StationCard';
import StationFilter from '../components/stations/StationFilter';

export default function StationsPage() {
  const [stations, setStations] = useState([]);
  const [cities, setCities] = useState([]);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [chargerType, setChargerType] = useState('');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStations = async () => {
      setLoading(true);
      setError('');

      const params = new URLSearchParams();
      if (search.trim()) params.append('search', search.trim());
      if (city) params.append('city', city);
      if (chargerType) params.append('chargerType', chargerType);
      if (sort) params.append('sort', sort);
      params.append('page', String(page));
      params.append('limit', '6');

      try {
        const response = await fetch(`${API_URL}/api/stations?${params.toString()}`);
        const data = await response.json();

        if (!response.ok) {
          setError(data.message || 'Failed to load stations');
          setLoading(false);
          return;
        }

        setStations(data.data || []);
        setCities(data.cities || []);
        setTotalPages(data.totalPages || 1);
        setTotal(data.total || 0);
        setLoading(false);
      } catch {
        setError('Could not connect to server');
        setLoading(false);
      }
    };

    fetchStations();
  }, [search, city, chargerType, sort, page]);

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleCityChange = (value) => {
    setCity(value);
    setPage(1);
  };

  const handleChargerTypeChange = (value) => {
    setChargerType(value);
    setPage(1);
  };

  const handleSortChange = (value) => {
    setSort(value);
    setPage(1);
  };

  const handleReset = () => {
    setSearch('');
    setCity('');
    setChargerType('');
    setSort('');
    setPage(1);
  };

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Find EV Charging Stations</h1>
        <p className="text-sm text-gray-600">
          Browse available charging stations by city, charger type, power, or price.
        </p>
      </div>

      <StationFilter
        search={search}
        city={city}
        chargerType={chargerType}
        sort={sort}
        cities={cities}
        onSearchChange={handleSearchChange}
        onCityChange={handleCityChange}
        onChargerTypeChange={handleChargerTypeChange}
        onSortChange={handleSortChange}
        onReset={handleReset}
      />

      <ErrorMessage message={error} />

      {loading ? (
        <Loading message="Loading stations..." />
      ) : stations.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
          <p className="mb-3 text-sm text-gray-600">No stations match your filters.</p>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs text-gray-500">
            Showing {stations.length} of {total} stations (Page {page} of {totalPages})
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stations.map((station) => (
              <StationCard key={station._id} station={station} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm text-gray-700">
                Page {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
