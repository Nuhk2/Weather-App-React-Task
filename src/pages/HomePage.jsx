import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCity, clearCity } from '../store/weatherSlice';
import { useGetWeatherByCityQuery } from '../store/weatherApi';
import WeatherSearch from '../components/WeatherSearch';
import WeatherDashboard from '../components/WeatherDashboard';

const PRESET_CITIES = ['London', 'Tokyo', 'New York', 'Paris', 'Sydney', 'Dubai'];

export default function HomePage() {
  const dispatch = useDispatch();
  const selectedCity = useSelector((state) => state.weather.selectedCity);

  const {
    data: weatherData,
    error: apiError,
    isFetching,
    isSuccess,
  } = useGetWeatherByCityQuery(selectedCity, { skip: !selectedCity });

  const status = selectedCity
    ? isFetching
      ? 'loading'
      : apiError
      ? 'error'
      : isSuccess
      ? 'success'
      : 'idle'
    : 'idle';

  const errorMessage = apiError?.message || null;

  const fetchWeather = (cityName) => {
    dispatch(setCity(cityName));
  };

  const resetWeather = () => {
    dispatch(clearCity());
  };

  return (
    <div className="py-2" style={{ maxWidth: '960px', margin: '0 auto' }}>
      {/* Hero Intro */}
      <div className="text-center mb-4 pb-2">
        <span
          className="badge rounded-pill font-mono mb-2 px-3 py-1.5"
          style={{
            background: 'var(--pastel-indigo-bg)',
            color: 'var(--pastel-indigo-text)',
            border: '1px solid var(--pastel-indigo-border)',
            fontSize: '0.8rem',
            fontWeight: 600,
          }}
        >
          <i className="bi bi-broadcast me-1"></i> SATELLITE NETWORK ACTIVE
        </span>
        <h2 className="display-5 fw-extrabold mb-2" style={{ color: 'var(--text-primary)' }}>
          Global Weather <span className="gradient-text">Telemetry</span>
        </h2>
        <p className="mx-auto mb-3" style={{ maxWidth: '560px', fontSize: '1rem', color: 'var(--text-secondary)' }}>
          Stream real-time atmospheric readings, wind velocity, and humidity directly from Open-Meteo sensors worldwide.
        </p>

        {/* Quick Location Preset Chips */}
        <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 mb-4">
          <span className="font-mono" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
            Quick Presets:
          </span>
          {PRESET_CITIES.map((city) => (
            <button
              key={city}
              type="button"
              className={`preset-chip ${selectedCity?.toLowerCase() === city.toLowerCase() ? 'active' : ''}`}
              onClick={() => fetchWeather(city)}
            >
              <i className="bi bi-geo me-1"></i>
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Main Search Component */}
      <WeatherSearch status={status} onSearch={fetchWeather} />

      {/* Weather Dashboard Component */}
      <WeatherDashboard status={status} weatherData={weatherData} errorMessage={errorMessage} />

      {/* Reset Dashboard Control */}
      {status === 'success' && (
        <div className="text-center mt-4 pt-2">
          <button
            type="button"
            id="reset-dashboard-button"
            className="btn btn-godly-outline px-4 py-2 d-inline-flex align-items-center gap-2 shadow-sm"
            onClick={resetWeather}
          >
            <i className="bi bi-arrow-counterclockwise"></i>
            <span>Clear Telemetry Dashboard</span>
          </button>
        </div>
      )}
    </div>
  );
}
