import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../../api';
import { AuthContext } from '../../context/AuthContext';
import ErrorMessage from '../common/ErrorMessage';
import Loading from '../common/Loading';

const TIME_SLOTS = [
  '08:00-09:00',
  '09:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-13:00',
  '14:00-15:00',
  '15:00-16:00',
  '16:00-17:00',
  '17:00-18:00',
  '18:00-19:00',
  '19:00-20:00',
  '20:00-21:00'
];

export default function BookingForm({ stationId }) {
  const { user, token, handleAuthFailure } = useContext(AuthContext);
  const today = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!token || !user) {
    return (
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-1 text-lg font-semibold text-gray-900">Book a Charging Slot</h2>
        <p className="mb-4 text-sm text-gray-600">
          Please log in to book a slot at this station.
        </p>
        <Link
          to="/login"
          className="inline-block w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-emerald-700 sm:w-auto"
        >
          Log in to Book
        </Link>
      </section>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ stationId, date, timeSlot })
      });

      const data = await response.json();

      if (handleAuthFailure(response, data)) {
        setLoading(false);
        return;
      }

      if (!response.ok) {
        setError(data.message || 'Could not complete booking');
        setLoading(false);
        return;
      }

      setSuccess('Slot booked successfully!');
      setLoading(false);
    } catch {
      setError('Could not connect to server');
      setLoading(false);
    }
  };

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-1 text-lg font-semibold text-gray-900">Book a Charging Slot</h2>
      <p className="mb-4 text-sm text-gray-600">
        Choose your date and 1-hour charging window.
      </p>

      <ErrorMessage message={error} />

      {success && (
        <div
          className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          role="status"
        >
          {success}{' '}
          <Link to="/my-bookings" className="font-semibold underline">
            View My Bookings
          </Link>
        </div>
      )}

      {loading && <Loading message="Booking your slot..." />}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-date" className="mb-1 block text-sm font-medium text-gray-700">
            Date
          </label>
          <input
            id="booking-date"
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="booking-slot" className="mb-1 block text-sm font-medium text-gray-700">
            Time Slot
          </label>
          <select
            id="booking-slot"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50 sm:w-auto"
          >
            Confirm Booking
          </button>
        </div>
      </form>
    </section>
  );
}
