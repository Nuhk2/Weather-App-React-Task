import React from 'react';

export default function WeatherDashboard({ status, weatherData, errorMessage }) {
  // 1. Loading State
  if (status === 'loading') {
    return (
      <div className="glass-panel p-5 text-center my-4 d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '300px' }}>
        <div className="position-relative mb-4">
          <div className="spinner-border" style={{ width: '3.5rem', height: '3.5rem', color: '#6366f1' }} role="status">
            <span className="visually-hidden">Loading weather data...</span>
          </div>
          <i className="bi bi-clouds position-absolute top-50 start-50 translate-middle fs-4" style={{ color: '#4f46e5' }}></i>
        </div>
        <h3 className="h5 fw-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Connecting to Satellite Telemetry...</h3>
        <p className="font-mono mb-0" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Synchronizing atmospheric sensor data</p>
      </div>
    );
  }

  // 2. Error State
  if (status === 'error') {
    return (
      <div className="glass-panel p-4 my-4" style={{ background: 'var(--pastel-rose-bg)', borderColor: 'var(--pastel-rose-border)' }}>
        <div className="d-flex align-items-start gap-3">
          <div className="p-3 rounded-3" style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--pastel-rose-text)', flexShrink: 0 }}>
            <i className="bi bi-exclamation-triangle-fill fs-3"></i>
          </div>
          <div>
            <h3 className="h6 fw-bold mb-1 text-uppercase tracking-wider" style={{ color: 'var(--pastel-rose-text)' }}>Retrieval Failure</h3>
            <p className="mb-0" style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>
              {errorMessage || 'Unable to resolve atmospheric metrics for the specified location. Please verify the city name and try again.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 3. Success State
  if (status === 'success' && weatherData) {
    const {
      location,
      temperature,
      temperatureUnit,
      apparentTemperature,
      apparentTemperatureUnit,
      humidity,
      humidityUnit,
      windSpeed,
      windSpeedUnit,
      timestamp
    } = weatherData;

    const formattedTime = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formattedDate = new Date(timestamp).toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });

    return (
      <div className="glass-panel p-4 p-md-5 my-4 position-relative overflow-hidden">
        {/* Ambient Gradient Accent Glow */}
        <div
          className="position-absolute top-0 end-0 p-5 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)',
            width: '320px',
            height: '320px',
            transform: 'translate(25%, -25%)',
          }}
        ></div>

        {/* Hero Header & Main Temperature Panel */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-4 mb-5 pb-4 border-bottom" style={{ borderColor: 'var(--glass-border)' }}>
          <div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span
                className="badge rounded-pill px-3 py-1 font-mono"
                style={{
                  background: 'var(--pastel-indigo-bg)',
                  color: 'var(--pastel-indigo-text)',
                  border: '1px solid var(--pastel-indigo-border)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              >
                LIVE WEATHER
              </span>
              <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <i className="bi bi-clock me-1"></i>
                {formattedTime}
              </span>
            </div>
            <h2 className="display-6 fw-extrabold mb-1 d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <i className="bi bi-geo-alt-fill" style={{ color: '#6366f1' }}></i>
              <span>{location}</span>
            </h2>
            <p className="mb-0" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Recorded on {formattedDate}
            </p>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="p-3 rounded-4" style={{ background: 'var(--pastel-amber-bg)', border: '1px solid var(--pastel-amber-border)' }}>
              <i className="bi bi-sun-fill display-4" style={{ color: 'var(--pastel-amber-text)' }}></i>
            </div>
            <div>
              <div className="display-4 fw-bold font-mono gradient-text lh-1">
                {temperature}<span className="fs-2">{temperatureUnit}</span>
              </div>
              <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Current Temperature</span>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div>
          <h3 className="h6 text-uppercase tracking-wider mb-4 font-mono fw-semibold" style={{ fontSize: '0.775rem', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
            Atmospheric Telemetry Metrics
          </h3>

          <div className="row g-3 g-md-4">
            {/* Metric 1: Apparent Temp */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="glass-card p-3 p-md-4 h-100">
                <div className="d-flex align-items-center gap-3">
                  <div className="p-3 rounded-3" style={{ background: 'var(--pastel-amber-bg)', color: 'var(--pastel-amber-text)', border: '1px solid var(--pastel-amber-border)' }}>
                    <i className="bi bi-thermometer-half fs-4"></i>
                  </div>
                  <div>
                    <span className="d-block font-mono text-uppercase" style={{ fontSize: '0.725rem', color: 'var(--text-secondary)' }}>Apparent Temp</span>
                    <span className="fs-5 fw-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                      {apparentTemperature}{apparentTemperatureUnit}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric 2: Humidity */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="glass-card p-3 p-md-4 h-100">
                <div className="d-flex align-items-center gap-3">
                  <div className="p-3 rounded-3" style={{ background: 'var(--pastel-sky-bg)', color: 'var(--pastel-sky-text)', border: '1px solid var(--pastel-sky-border)' }}>
                    <i className="bi bi-droplet-fill fs-4"></i>
                  </div>
                  <div>
                    <span className="d-block font-mono text-uppercase" style={{ fontSize: '0.725rem', color: 'var(--text-secondary)' }}>Relative Humidity</span>
                    <span className="fs-5 fw-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                      {humidity}{humidityUnit}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric 3: Wind Speed */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="glass-card p-3 p-md-4 h-100">
                <div className="d-flex align-items-center gap-3">
                  <div className="p-3 rounded-3" style={{ background: 'var(--pastel-emerald-bg)', color: 'var(--pastel-emerald-text)', border: '1px solid var(--pastel-emerald-border)' }}>
                    <i className="bi bi-wind fs-4"></i>
                  </div>
                  <div>
                    <span className="d-block font-mono text-uppercase" style={{ fontSize: '0.725rem', color: 'var(--text-secondary)' }}>Wind Velocity</span>
                    <span className="fs-5 fw-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                      {windSpeed} <span className="fs-6" style={{ color: 'var(--text-muted)' }}>{windSpeedUnit}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric 4: API Handshake */}
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="glass-card p-3 p-md-4 h-100">
                <div className="d-flex align-items-center gap-3">
                  <div className="p-3 rounded-3" style={{ background: 'var(--pastel-violet-bg)', color: 'var(--pastel-violet-text)', border: '1px solid var(--pastel-violet-border)' }}>
                    <i className="bi bi-cloud-arrow-down-fill fs-4"></i>
                  </div>
                  <div>
                    <span className="d-block font-mono text-uppercase" style={{ fontSize: '0.725rem', color: 'var(--text-secondary)' }}>Data Engine</span>
                    <span className="fs-5 fw-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                      Open-Meteo
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // 4. Idle State (Default)
  return (
    <div className="glass-panel p-5 text-center my-4 position-relative overflow-hidden">
      <div className="py-4">
        <div
          className="d-inline-flex align-items-center justify-content-center p-4 rounded-circle mb-4"
          style={{
            background: 'var(--pastel-indigo-bg)',
            border: '1px solid var(--pastel-indigo-border)',
            width: '90px',
            height: '90px',
          }}
        >
          <i className="bi bi-cloud-sun fs-1" style={{ color: 'var(--pastel-indigo-text)' }}></i>
        </div>
        <h3 className="h4 font-sans fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>No Location Selected</h3>
        <p className="mx-auto mb-0" style={{ maxWidth: '440px', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
          Enter a location in the search bar above or choose one of the quick preset cities to stream real-time atmospheric telemetry.
        </p>
      </div>
    </div>
  );
}
