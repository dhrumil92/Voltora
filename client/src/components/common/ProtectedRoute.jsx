import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, token, sessionMessage } = useContext(AuthContext);

  if (!token || !user) {
    return (
      <section className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
        <h1 className="mb-2 text-lg font-semibold text-gray-900">Login Required</h1>
        <p className="mb-4 text-sm text-gray-600">
          {sessionMessage || 'Please log in to view this page.'}
        </p>
        <Link
          to="/login"
          className="inline-block w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 sm:w-auto"
        >
          Go to Login
        </Link>
      </section>
    );
  }

  if (adminOnly && user.role !== 'admin') {
    return (
      <section className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
        <h1 className="mb-2 text-lg font-semibold text-gray-900">Admin Access Only</h1>
        <p className="mb-4 text-sm text-gray-600">
          You need an admin account to access this page.
        </p>
        <Link
          to="/"
          className="inline-block w-full rounded-lg bg-gray-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-900 sm:w-auto"
        >
          Back to Stations
        </Link>
      </section>
    );
  }

  return children;
}
