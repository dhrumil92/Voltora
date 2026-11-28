import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-emerald-600"
        >
          Voltora
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-5 text-sm font-medium text-gray-700 md:flex">
          <Link to="/" className="hover:text-emerald-600">
            Stations
          </Link>

          {user && (
            <Link to="/my-bookings" className="hover:text-emerald-600">
              My Bookings
            </Link>
          )}

          {user && user.role === 'admin' && (
            <>
              <Link to="/admin/stations" className="hover:text-emerald-600">
                Admin Stations
              </Link>
              <Link to="/admin/bookings" className="hover:text-emerald-600">
                Admin Bookings
              </Link>
            </>
          )}

          {user ? (
            <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
              <span className="text-xs text-gray-600">
                {user.name} ({user.role})
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 border-l border-gray-200 pl-4">
              <Link
                to="/login"
                className="rounded-lg px-3 py-1.5 hover:bg-gray-100"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-emerald-600 px-3 py-1.5 text-white hover:bg-emerald-700"
              >
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav className="flex flex-col gap-2 border-t border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-gray-700 md:hidden">
          <Link to="/" onClick={closeMenu} className="rounded-md px-2 py-2 hover:bg-gray-100">
            Stations
          </Link>

          {user && (
            <Link
              to="/my-bookings"
              onClick={closeMenu}
              className="rounded-md px-2 py-2 hover:bg-gray-100"
            >
              My Bookings
            </Link>
          )}

          {user && user.role === 'admin' && (
            <>
              <Link
                to="/admin/stations"
                onClick={closeMenu}
                className="rounded-md px-2 py-2 hover:bg-gray-100"
              >
                Admin Stations
              </Link>
              <Link
                to="/admin/bookings"
                onClick={closeMenu}
                className="rounded-md px-2 py-2 hover:bg-gray-100"
              >
                Admin Bookings
              </Link>
            </>
          )}

          <div className="mt-1 border-t border-gray-200 pt-2">
            {user ? (
              <div className="flex flex-col gap-2">
                <span className="px-2 text-xs text-gray-600">
                  Signed in as {user.name} ({user.role})
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-lg bg-gray-200 px-3 py-2 text-left font-medium text-gray-800 hover:bg-gray-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-center hover:bg-gray-100"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="rounded-lg bg-emerald-600 px-3 py-2 text-center text-white hover:bg-emerald-700"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
