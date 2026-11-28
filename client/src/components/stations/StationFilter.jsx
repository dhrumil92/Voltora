import { useEffect, useRef } from 'react';

export default function StationFilter({
  search,
  city,
  chargerType,
  sort,
  cities,
  onSearchChange,
  onCityChange,
  onChargerTypeChange,
  onSortChange,
  onReset
}) {
  const searchInputRef = useRef(null);

  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-2">
          <label htmlFor="filter-search" className="mb-1 block text-xs font-medium text-gray-600">
            Search Station
          </label>
          <input
            ref={searchInputRef}
            id="filter-search"
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by station name..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="filter-city" className="mb-1 block text-xs font-medium text-gray-600">
            City
          </label>
          <select
            id="filter-city"
            value={city}
            onChange={(e) => onCityChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            <option value="">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-charger" className="mb-1 block text-xs font-medium text-gray-600">
            Charger Type
          </label>
          <select
            id="filter-charger"
            value={chargerType}
            onChange={(e) => onChargerTypeChange(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            <option value="">All Chargers</option>
            <option value="CCS2">CCS2</option>
            <option value="CHAdeMO">CHAdeMO</option>
            <option value="Type 2">Type 2</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-sort" className="mb-1 block text-xs font-medium text-gray-600">
            Sort By
          </label>
          <div className="flex gap-2">
            <select
              id="filter-sort"
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
            >
              <option value="">Newest</option>
              <option value="price">Price (Low to High)</option>
              <option value="power">Power (High to Low)</option>
            </select>
            <button
              type="button"
              onClick={onReset}
              className="shrink-0 rounded-lg border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
