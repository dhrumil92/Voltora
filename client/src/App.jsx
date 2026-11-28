import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import StationsPage from './pages/StationsPage';
import StationDetailsPage from './pages/StationDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AdminStationsPage from './pages/AdminStationsPage';
import AdminBookingsPage from './pages/AdminBookingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <header className="bg-white border-b border-gray-200 px-4 py-3">
          <nav className="max-w-5xl mx-auto flex flex-wrap gap-3 text-sm font-medium">
            <Link to="/" className="hover:text-emerald-600">Stations</Link>
            <Link to="/login" className="hover:text-emerald-600">Login</Link>
            <Link to="/register" className="hover:text-emerald-600">Register</Link>
            <Link to="/my-bookings" className="hover:text-emerald-600">My Bookings</Link>
            <Link to="/admin/stations" className="hover:text-emerald-600">Admin Stations</Link>
            <Link to="/admin/bookings" className="hover:text-emerald-600">Admin Bookings</Link>
          </nav>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<StationsPage />} />
            <Route path="/stations/:id" element={<StationDetailsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/my-bookings" element={<MyBookingsPage />} />
            <Route path="/admin/stations" element={<AdminStationsPage />} />
            <Route path="/admin/bookings" element={<AdminBookingsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
