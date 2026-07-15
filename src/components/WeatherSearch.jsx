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
      <div className="input-group input-group-lg shadow-sm border rounded">
        <span className="input-group-text bg-white border-0 text-muted ps-3">
          <i className="bi bi-search text-secondary"></i>
        </span>
        <input
          type="text"
          id="city-search-input"
          className="form-control border-0 bg-white shadow-none ps-2"
          placeholder="Search for a city (e.g. Berlin, New York, Singapore)..."
          aria-label="City name"
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          disabled={isLoading}
          required
          autoComplete="off"
        />
        <button
          type="submit"
          id="city-search-submit-button"
          className="btn btn-primary px-4 d-flex align-items-center justify-content-center"
          disabled={isLoading}
          style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Searching...
            </>
          ) : (
            <>
              <i className="bi bi-cloud-arrow-down me-2"></i>
              Search
            </>
          )}
        </button>
      </div>
    </form>
  );
}
