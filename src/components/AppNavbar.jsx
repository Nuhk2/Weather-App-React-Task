import React from 'react';
import { NavLink } from 'react-router-dom';

export default function AppNavbar() {
  return (
    <div className="rounded-4 bg-white shadow-sm p-3 mb-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
        <div>
          <p className="text-uppercase text-primary fw-semibold mb-2" style={{ letterSpacing: '0.15em' }}>
            Weather + Posts App
          </p>
          <h2 className="h4 mb-2">React Router, RTK Query, Suspense, and Error Boundaries</h2>
          <p className="mb-0 text-muted">Use the navigation to switch between the weather dashboard and the JSON Placeholder CRUD page.</p>
        </div>

        <div className="btn-group" role="group" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `btn ${isActive ? 'btn-primary' : 'btn-outline-primary'} fw-semibold`
            }
          >
            Weather Home
          </NavLink>
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              `btn ${isActive ? 'btn-primary' : 'btn-outline-primary'} fw-semibold`
            }
          >
            Posts CRUD
          </NavLink>
        </div>
      </div>
    </div>
  );
}
