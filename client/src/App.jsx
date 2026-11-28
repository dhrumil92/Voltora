import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import StationsPage from './pages/StationsPage';
import StationDetailsPage from './pages/StationDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AdminStationsPage from './pages/AdminStationsPage';
import AdminBookingsPage from './pages/AdminBookingsPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
          <Navbar />

          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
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

          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
