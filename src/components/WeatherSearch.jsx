import React, { useState } from 'react';

export default function WeatherSearch({ status, onSearch }) {
  const [cityInput, setCityInput] = useState('');
  const isLoading = status === 'loading';

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = cityInput.trim();
    if (query) {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="position-relative d-flex align-items-center">
        <div
          className="input-group input-group-lg shadow-sm rounded-3 overflow-hidden style-search-bar"
          style={{
            border: '1px solid var(--glass-border)',
            background: 'var(--bg-surface)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <span className="input-group-text bg-transparent border-0 ps-4" style={{ color: 'var(--text-muted)' }}>
            <i className="bi bi-search fs-5" style={{ color: '#6366f1' }}></i>
          </span>
          <input
            type="text"
            id="city-search-input"
            className="form-control border-0 bg-transparent shadow-none ps-2 font-sans"
            placeholder="Search city location (e.g. Tokyo, London, Paris, New York)..."
            aria-label="City name"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            disabled={isLoading}
            required
            autoComplete="off"
            style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}
          />
          {cityInput && !isLoading && (
            <button
              type="button"
              className="btn btn-transparent border-0 me-2"
              onClick={() => setCityInput('')}
              aria-label="Clear input"
              style={{ color: 'var(--text-muted)' }}
            >
              <i className="bi bi-x-circle-fill"></i>
            </button>
          )}
          <button
            type="submit"
            id="city-search-submit-button"
            className="btn btn-godly-primary px-4 px-md-5 d-flex align-items-center justify-content-center gap-2 font-sans"
            disabled={isLoading}
            style={{ borderRadius: '0 12px 12px 0' }}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                <span>Searching...</span>
              </>
            ) : (
              <>
                <i className="bi bi-compass-fill"></i>
                <span>Fetch Telemetry</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
