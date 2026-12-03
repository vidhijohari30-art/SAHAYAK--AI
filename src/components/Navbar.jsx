import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  HandHeart,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  ShieldAlert
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/assistance', label: 'Get Help' },
  { to: '/directory', label: 'Support Directory' },
  { to: '/track', label: 'Track Request' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAdmin, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <>
      <div className="demo-ribbon">
        Sahayak AI — Multilingual Support Platform • For life-threatening emergencies in India, dial 112 immediately
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
            <div className="brand-mark" aria-hidden="true">
              <HandHeart size={22} />
            </div>
            <div className="brand-text">
              <span className="brand-name">SAHAYAK AI</span>
              <span className="brand-tagline">The Right Help, At The Right Time.</span>
            </div>
          </Link>

          <nav aria-label="Main navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    end={item.to === '/'}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            {user ? (
              <>
                {isAdmin && (
                  <Link to="/admin" className="btn btn-sm btn-teal">
                    <ShieldAlert size={16} />
                    Admin Panel
                  </Link>
                )}
                <Link to="/dashboard" className="btn btn-sm btn-secondary">
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={handleLogout}
                  title="Sign out"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-sm btn-secondary">
                  Login
                </Link>
                <Link to="/signup" className="btn btn-sm btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/request"
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                Request Assistance Form
              </Link>
              {user && (
                <Link
                  to="/dashboard"
                  className="nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  Dashboard
                </Link>
              )}
              {isAdmin && (
                <Link
                  to="/admin"
                  className="nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  Admin Panel
                </Link>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              {user ? (
                <button type="button" className="btn btn-sm btn-outline" onClick={handleLogout}>
                  <LogOut size={16} />
                  Sign Out ({user.fullName})
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn btn-sm btn-secondary"
                    onClick={() => setMobileOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="btn btn-sm btn-primary"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
