import { useContext, useEffect, useState } from 'react';
import { API_URL } from '../api';
import { AuthContext } from '../context/AuthContext';
import StationForm from '../components/admin/StationForm';
import ErrorMessage from '../components/common/ErrorMessage';
import Loading from '../components/common/Loading';

export default function AdminStationsPage() {
  const { token, handleAuthFailure } = useContext(AuthContext);
  const [stations, setStations] = useState([]);
  const [editingStation, setEditingStation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchStations = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/api/stations`);
      const data = await response.json();

      if (handleAuthFailure(response, data)) {
        setLoading(false);
        return;
      }

      if (!response.ok) {
        setError(data.message || 'Failed to load stations');
        setLoading(false);
        return;
      }

      setStations(data.data || []);
      setLoading(false);
    } catch {
      setError('Could not connect to server');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStations();
  }, []);

  const handleSave = async (stationPayload) => {
    setError('');
    setSuccess('');
    setSaving(true);

    const isEditing = Boolean(editingStation);
    const url = isEditing
      ? `${API_URL}/api/stations/${editingStation._id}`
      : `${API_URL}/api/stations`;
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(stationPayload)
      });

      const data = await response.json();

      if (handleAuthFailure(response, data)) {
        setSaving(false);
        return false;
      }

      if (!response.ok) {
        setError(data.message || 'Could not save station');
        setSaving(false);
        return false;
      }

      setSuccess(data.message || (isEditing ? 'Station updated' : 'Station added'));
      setEditingStation(null);
      setSaving(false);
      await fetchStations();
      return true;
    } catch {
      setError('Could not connect to server');
      setSaving(false);
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this station?')) {
      return;
    }

    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/api/stations/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (handleAuthFailure(response, data)) {
        return;
      }

      if (!response.ok) {
        setError(data.message || 'Failed to delete station');
        return;
      }

      if (editingStation && editingStation._id === id) {
        setEditingStation(null);
      }
      setSuccess(data.message || 'Station deleted');
      await fetchStations();
    } catch {
      setError('Could not connect to server');
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Manage Charging Stations</h1>
        <p className="text-sm text-gray-600">
          Add, edit, or remove EV charging stations.
        </p>
      </div>

      <ErrorMessage message={error} />

      {success && (
        <div
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          role="status"
        >
          {success}
        </div>
      )}

      <StationForm
        editingStation={editingStation}
        onSave={handleSave}
        onCancelEdit={() => setEditingStation(null)}
        loading={saving}
      />

      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900">
          All Stations ({stations.length})
        </h2>

        {loading ? (
          <Loading message="Loading stations..." />
        ) : stations.length === 0 ? (
          <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-sm text-gray-500">
            No stations found.
          </p>
        ) : (
          <>
            {/* Mobile-first card list */}
            <div className="space-y-3 md:hidden">
              {stations.map((station) => (
                <article
                  key={station._id}
                  className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{station.name}</h3>
                      <p className="text-xs text-gray-500">{station.city}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                      {station.chargerType}
                    </span>
                  </div>
                  <p className="mb-3 text-xs text-gray-600">{station.address}</p>
                  <div className="mb-3 flex flex-wrap gap-3 text-xs text-gray-700">
                    <span>{station.powerKW} kW</span>
                    <span>Rs {station.pricePerUnit}/kWh</span>
                    <span>{station.totalSlots} slots</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingStation(station)}
                      className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(station._id)}
                      className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-600">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">City</th>
                    <th className="px-4 py-3">Charger</th>
                    <th className="px-4 py-3">Power</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Slots</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {stations.map((station) => (
                    <tr key={station._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">{station.name}</td>
                      <td className="px-4 py-3 text-gray-600">{station.city}</td>
                      <td className="px-4 py-3 text-gray-600">{station.chargerType}</td>
                      <td className="px-4 py-3 text-gray-600">{station.powerKW} kW</td>
                      <td className="px-4 py-3 text-gray-600">Rs {station.pricePerUnit}</td>
                      <td className="px-4 py-3 text-gray-600">{station.totalSlots}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingStation(station)}
                            className="rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(station._id)}
                            className="rounded-md bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
