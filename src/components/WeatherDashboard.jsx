import React from 'react';

export default function WeatherDashboard({ status, weatherData, errorMessage }) {
  // 1. Loading State
  if (status === 'loading') {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center py-5 my-3">
        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
          <span className="visually-hidden">Loading weather data...</span>
        </div>
        <p className="text-muted mt-3 fw-semibold">Fetching latest atmospheric telemetry...</p>
      </div>
    );
  }

  // 2. Error State
  if (status === 'error') {
    return (
      <div className="alert alert-danger d-flex align-items-center shadow-sm border-0 my-3" role="alert">
        <i className="bi bi-exclamation-triangle-fill fs-4 me-3"></i>
        <div>
          <strong className="d-block">Retrieval Failure</strong>
          {errorMessage}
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
      <div className="card border-0 shadow-lg overflow-hidden my-3">
        {/* Card Header & Main Condition Hero Panel */}
        <div className="card-header bg-primary bg-gradient text-white py-4 px-4 border-0">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h2 className="h4 mb-1 d-flex align-items-center fw-bold">
                <i className="bi bi-geo-alt-fill me-2"></i>
                {location}
              </h2>
              <span className="badge bg-white text-primary rounded-pill fw-normal">
                Last updated: {formattedDate} at {formattedTime}
              </span>
            </div>
            <div className="text-end">
              <span className="fs-1 fw-extrabold d-block lh-1">
                {temperature}{temperatureUnit}
              </span>
              <small className="text-white-50">Current Temperature</small>
            </div>
          </div>
        </div>

        {/* Detailed Metrics Panel */}
        <div className="card-body bg-white p-4">
          <h3 className="h6 text-uppercase text-muted tracking-wider mb-4 fw-bold">
            Detailed Atmospheric Metrics
          </h3>
          
          <div className="row g-4">
            {/* Metric 1: Apparent Temperature */}
            <div className="col-12 col-sm-6">
              <div className="d-flex align-items-center p-3 border rounded-3 bg-light shadow-sm transition-hover">
                <div className="bg-warning-subtle text-warning p-3 rounded me-3">
                  <i className="bi bi-thermometer-half fs-3"></i>
                </div>
                <div>
                  <small className="text-muted d-block text-uppercase fw-semibold" style={{ fontSize: '0.75rem' }}>
                    Apparent Temp
                  </small>
                  <span className="fs-5 fw-bold text-dark">
                    {apparentTemperature}{apparentTemperatureUnit}
                  </span>
                </div>
              </div>
            </div>

            {/* Metric 2: Relative Humidity */}
            <div className="col-12 col-sm-6">
              <div className="d-flex align-items-center p-3 border rounded-3 bg-light shadow-sm transition-hover">
                <div className="bg-info-subtle text-info p-3 rounded me-3 d-inline-flex align-items-center justify-content-center">
                 <i className="bi bi-droplet-fill fs-4"></i>
                </div>
                <div>
                  <small className="text-muted d-block text-uppercase fw-semibold" style={{ fontSize: '0.75rem' }}>
                    Relative Humidity
                  </small>
                  <span className="fs-5 fw-bold text-dark">
                    {humidity}{humidityUnit}
                  </span>
                </div>
              </div>
            </div>

            {/* Metric 3: Wind Speed */}
            <div className="col-12 col-sm-6">
              <div className="d-flex align-items-center p-3 border rounded-3 bg-light shadow-sm transition-hover">
                <div className="bg-success-subtle text-success p-3 rounded me-3">
                  <i className="bi bi-wind fs-3"></i>
                </div>
                <div>
                  <small className="text-muted d-block text-uppercase fw-semibold" style={{ fontSize: '0.75rem' }}>
                    Wind Speed
                  </small>
                  <span className="fs-5 fw-bold text-dark">
                    {windSpeed} {windSpeedUnit}
                  </span>
                </div>
              </div>
            </div>

            {/* Metric 4: Data Source */}
            <div className="col-12 col-sm-6">
              <div className="d-flex align-items-center p-3 border rounded-3 bg-light shadow-sm transition-hover">
                <div className="bg-secondary-subtle text-secondary p-3 rounded me-3">
                  <i className="bi bi-cloud-arrow-down fs-3"></i>
                </div>
                <div>
                  <small className="text-muted d-block text-uppercase fw-semibold" style={{ fontSize: '0.75rem' }}>
                    API Handshake
                  </small>
                  <span className="fs-5 fw-bold text-dark">
                    Open-Meteo
                  </span>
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
    <div className="card border-0 shadow-lg text-center p-5 my-3 bg-white">
      <div className="my-3 text-primary">
        <i className="bi bi-cloud-sun fs-1 display-1"></i>
      </div>
      <h3 className="h4 fw-bold">No City Selected</h3>
      <p className="text-muted mx-auto" style={{ maxWidth: '400px' }}>
        Enter a location name above to fetch real-time atmospheric data directly from the global weather sensor network.
      </p>
    </div>
  );
}
