import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../api';
import { AuthContext } from '../context/AuthContext';
import BookingCard from '../components/booking/BookingCard';
import ErrorMessage from '../components/common/ErrorMessage';
import Loading from '../components/common/Loading';

export default function MyBookingsPage() {
  const { token, handleAuthFailure } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchBookings = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/bookings/my`, {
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
      fetchBookings();
    }
  }, [token]);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    setError('');
    setSuccess('');
    setCancelling(true);

    try {
      const response = await fetch(`${API_URL}/api/bookings/${id}/cancel`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (handleAuthFailure(response, data)) {
        setCancelling(false);
        return;
      }

      if (!response.ok) {
        setError(data.message || 'Could not cancel booking');
        setCancelling(false);
        return;
      }

      setSuccess(data.message || 'Booking cancelled');
      setCancelling(false);
      await fetchBookings();
    } catch {
      setError('Could not connect to server');
      setCancelling(false);
    }
  };

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
        <p className="text-sm text-gray-600">
          View your charging slot reservations and cancel upcoming bookings.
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

      {loading ? (
        <Loading message="Loading your bookings..." />
      ) : bookings.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
          <p className="mb-3 text-sm text-gray-600">You have no bookings yet.</p>
          <Link
            to="/"
            className="inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Browse Stations
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <BookingCard
              key={booking._id}
              booking={booking}
              onCancel={handleCancel}
              cancelling={cancelling}
            />
          ))}
        </div>
      )}
    </section>
  );
}
