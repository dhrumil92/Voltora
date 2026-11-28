export default function BookingCard({ booking, onCancel, cancelling }) {
  const statusBadge = {
    booked: 'bg-emerald-50 text-emerald-700',
    cancelled: 'bg-red-50 text-red-700',
    completed: 'bg-blue-50 text-blue-700'
  }[booking.status] || 'bg-gray-100 text-gray-700';

  return (
    <article className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold text-gray-900">{booking.stationName}</h2>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusBadge}`}>
            {booking.status}
          </span>
        </div>
        <p className="text-sm text-gray-600">
          Date: <span className="font-medium text-gray-800">{booking.date}</span> &middot; Slot:{' '}
          <span className="font-medium text-gray-800">{booking.timeSlot}</span>
        </p>
      </div>

      {booking.status === 'booked' && (
        <button
          type="button"
          disabled={cancelling}
          onClick={() => onCancel(booking._id)}
          className="w-full rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 sm:w-auto"
        >
          Cancel Booking
        </button>
      )}
    </article>
  );
}
