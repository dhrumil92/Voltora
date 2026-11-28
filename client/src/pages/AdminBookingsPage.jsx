import { useContext, useEffect, useState } from 'react';
import { API_URL } from '../api';
import { AuthContext } from '../context/AuthContext';
import ErrorMessage from '../components/common/ErrorMessage';
import Loading from '../components/common/Loading';

export default function AdminBookingsPage() {
  const { token, handleAuthFailure } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchAllBookings = async () => {
    setLoading(true);
    setError('');

    const query = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';

    try {
      const response = await fetch(`${API_URL}/api/bookings${query}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (handleAuthFailure(response, data)) {
        setLoading(false);
        return;
      }

      if (!response.ok) {
        setError(data.message || 'Failed to load bookings');
        setLoading(false);
        return;
      }

      setBookings(data.data || []);
      setLoading(false);
    } catch {
      setError('Could not connect to server');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchAllBookings();
    }
  }, [token, statusFilter]);

  const handleStatusChange = async (id, status) => {
    if (status === 'cancelled' && !window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/api/bookings/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (handleAuthFailure(response, data)) {
        return;
      }

      if (!response.ok) {
        setError(data.message || 'Failed to update status');
        return;
      }

      setSuccess(data.message || 'Booking status updated');
      await fetchAllBookings();
    } catch {
      setError('Could not connect to server');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) {
      return;
    }

    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/api/bookings/${id}`, {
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
        setError(data.message || 'Failed to delete booking');
        return;
      }

      setSuccess(data.message || 'Booking deleted');
      await fetchAllBookings();
    } catch {
      setError('Could not connect to server');
    }
  };

  const badgeClass = (status) => {
    if (status === 'booked') return 'bg-emerald-50 text-emerald-700';
    if (status === 'completed') return 'bg-blue-50 text-blue-700';
    if (status === 'cancelled') return 'bg-red-50 text-red-700';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Bookings</h1>
          <p className="text-sm text-gray-600">
            View all user bookings, update status, or remove bookings.
          </p>
        </div>

        <div className="w-full sm:w-48">
          <label htmlFor="booking-filter" className="mb-1 block text-xs font-medium text-gray-600">
            Filter by Status
          </label>
          <select
            id="booking-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="booked">Booked</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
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

      {loading ? (
        <Loading message="Loading all bookings..." />
      ) : bookings.length === 0 ? (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-sm text-gray-500">
          No bookings found.
        </p>
      ) : (
        <>
          {/* Mobile-first card list */}
          <div className="space-y-3 md:hidden">
            {bookings.map((booking) => (
              <article
                key={booking._id}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-semibold text-gray-900">{booking.stationName}</h2>
                    <p className="text-xs text-gray-500">User: {booking.userName}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${badgeClass(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>

                <p className="mb-3 text-xs text-gray-600">
                  {booking.date} &middot; {booking.timeSlot}
                </p>

                <div className="flex flex-wrap gap-2">
                  {booking.status === 'booked' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(booking._id, 'completed')}
                        className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
                      >
                        Complete
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(booking._id, 'cancelled')}
                        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(booking._id)}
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
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">Station</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Time Slot</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{booking.userName}</td>
                    <td className="px-4 py-3 text-gray-700">{booking.stationName}</td>
                    <td className="px-4 py-3 text-gray-600">{booking.date}</td>
                    <td className="px-4 py-3 text-gray-600">{booking.timeSlot}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${badgeClass(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-2">
                        {booking.status === 'booked' && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleStatusChange(booking._id, 'completed')}
                              className="rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700"
                            >
                              Complete
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStatusChange(booking._id, 'cancelled')}
                              className="rounded-md border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(booking._id)}
                          className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-700"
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
    </section>
  );
}
