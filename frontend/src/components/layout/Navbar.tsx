import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Home, Menu, X, Bell, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export function Navbar() {
  const { user, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const dashboardPath =
    user?.role === 'admin'
      ? '/admin'
      : user?.role === 'provider'
      ? '/provider'
      : '/dashboard';

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal text-white shadow-sm">
            <Home className="h-5 w-5" />
          </div>
          <span className="font-display text-xl font-extrabold tracking-tight text-navy">
            Smart<span className="text-royal">Service</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${isActive ? 'text-royal' : 'text-muted hover:text-navy'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${isActive ? 'text-royal' : 'text-muted hover:text-navy'}`
            }
          >
            Services
          </NavLink>
          <a
            href="/#how-it-works"
            className="text-sm font-medium text-muted transition-colors hover:text-navy"
          >
            How It Works
          </a>
          {!user && (
            <Link
              to="/register?role=provider"
              className="text-sm font-medium text-muted transition-colors hover:text-navy"
            >
              Become a Pro
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-semibold text-navy transition hover:border-royal/40 hover:bg-royal-soft/50"
              >
                <LayoutDashboard className="h-4 w-4 text-royal" />
                <span>{user.role === 'admin' ? 'Admin' : user.role === 'provider' ? 'Provider Hub' : 'Dashboard'}</span>
              </Link>
              <Link
                to={dashboardPath}
                aria-label="Notifications"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-line text-muted transition hover:text-navy"
              >
                <Bell className="h-4 w-4" />
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-muted transition hover:bg-slate-100 hover:text-navy"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-100"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-royal px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-royal-hover"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-navy md:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-navy">
              Home
            </Link>
            <Link to="/services" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-navy">
              Explore Services
            </Link>
            <a href="/#how-it-works" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-navy">
              How It Works
            </a>
            {user ? (
              <>
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-royal-soft px-3.5 py-2.5 text-sm font-semibold text-royal"
                >
                  Open Dashboard ({user.name})
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-line px-3.5 py-2 text-left text-sm font-medium text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl border border-line py-2.5 text-center text-sm font-semibold text-navy"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl bg-royal py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
