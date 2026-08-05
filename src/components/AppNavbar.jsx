import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

export default function AppNavbar() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <header className="glass-panel p-3 p-md-4 mb-4">
      <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
        {/* Brand & Logo */}
        <div className="d-flex align-items-center gap-3">
          <div
            className="d-flex align-items-center justify-content-center text-white rounded-3 shadow-sm"
            style={{ width: '48px', height: '48px', flexShrink: 0, background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)' }}
          >
            <i className="bi bi-cloud-sun-fill fs-4"></i>
          </div>
          <div>
            <div className="d-flex align-items-center gap-2">
              <h1 className="h5 mb-0 fw-bold tracking-tight text-primary-theme" style={{ color: 'var(--text-primary)' }}>
                Aetheria <span className="gradient-text">Telemetry</span>
              </h1>
              <span
                className="badge rounded-pill font-mono px-2 py-1"
                style={{
                  fontSize: '0.7rem',
                  background: 'var(--pastel-indigo-bg)',
                  color: 'var(--pastel-indigo-text)',
                  border: '1px solid var(--pastel-indigo-border)',
                }}
              >
                v2.0
              </span>
            </div>
            <p className="mb-0 style-subtitle" style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              Real-time atmospheric intelligence & local storage manager
            </p>
          </div>
        </div>

        {/* Controls: Theme Toggle & Navigation */}
        <div className="d-flex flex-wrap align-items-center gap-3 ms-lg-auto">
          {/* API Status Badge */}
          <div
            className="d-none d-sm-flex align-items-center gap-2 px-3 py-1-5 rounded-pill"
            style={{
              background: 'var(--pastel-emerald-bg)',
              border: '1px solid var(--pastel-emerald-border)',
              color: 'var(--pastel-emerald-text)',
              fontSize: '0.8rem',
              fontWeight: 600,
            }}
          >
            <span className="pulse-indicator"></span>
            <span>API Online</span>
          </div>

          {/* Light / Dark Mode Toggle Button */}
          <button
            type="button"
            className="theme-toggle-btn shadow-sm"
            onClick={toggleTheme}
            aria-label="Toggle light and dark mode"
          >
            {theme === 'light' ? (
              <>
                <i className="bi bi-sun-fill text-warning fs-6"></i>
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <i className="bi bi-moon-stars-fill text-indigo-400 fs-6" style={{ color: '#818cf8' }}></i>
                <span>Dark Mode</span>
              </>
            )}
          </button>

          {/* Navigation Links */}
          <nav
            className="d-flex gap-2 p-1 rounded-3"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--glass-border)',
            }}
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `btn btn-sm px-3 py-2 fw-semibold rounded-2 transition-all d-flex align-items-center gap-2 ${
                  isActive
                    ? 'btn-godly-primary'
                    : 'bg-transparent border-0'
                }`
              }
              style={({ isActive }) => (isActive ? {} : { color: 'var(--text-secondary)' })}
            >
              <i className="bi bi-clouds"></i>
              <span>Weather Home</span>
            </NavLink>
            <NavLink
              to="/posts"
              className={({ isActive }) =>
                `btn btn-sm px-3 py-2 fw-semibold rounded-2 transition-all d-flex align-items-center gap-2 ${
                  isActive
                    ? 'btn-godly-primary'
                    : 'bg-transparent border-0'
                }`
              }
              style={({ isActive }) => (isActive ? {} : { color: 'var(--text-secondary)' })}
            >
              <i className="bi bi-card-heading"></i>
              <span>Posts CRUD</span>
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
