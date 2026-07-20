import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCity, clearCity } from './store/weatherSlice';
import { useGetWeatherByCityQuery } from './store/weatherApi';
import WeatherSearch from './components/WeatherSearch';
import WeatherDashboard from './components/WeatherDashboard';

export default function App() {
  const dispatch = useDispatch();
  const selectedCity = useSelector((state) => state.weather.selectedCity);

  const {
    data: weatherData,
    error: apiError,
    isFetching,
    isSuccess
  } = useGetWeatherByCityQuery(selectedCity, { skip: !selectedCity });

  // Map the RTK Query state to the dashboard expected status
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
    <div className="container py-5 d-flex flex-column justify-content-between min-vh-100" style={{ maxWidth: '680px' }}>
      <div>
        {/* Header Block */}
        <header className="text-center mb-5 mt-2">
          <div className="d-inline-flex align-items-center justify-content-center bg-dark text-white p-3 rounded shadow mb-3">
            <i className="bi bi-cloud-sun fs-2"></i>
          </div>
          <h1 className="display-5 fw-normal text-dark mb-1">Weather App</h1>
          <p className="lead text-muted fs-6">
            Atmospheric telemetry dashboard powered by Open-Meteo.
          </p>
        </header>

        {/* Main Interface Content */}
        <main>
          {/* presentational component: Search form */}
          <WeatherSearch status={status} onSearch={fetchWeather} />

          {/* presentational component: Dashboard visualization */}
          <WeatherDashboard
            status={status}
            weatherData={weatherData}
            errorMessage={errorMessage}
          />

          {/* Optional Action Reset Button for Success States */}
          {status === 'success' && (
            <div className="text-center mt-4">
              <button
                type="button"
                id="reset-dashboard-button"
                className="btn btn-outline-secondary btn-sm rounded-pill px-4 shadow-sm"
                onClick={resetWeather}
              >
                <i className="bi bi-arrow-counterclockwise me-1"></i>
                Clear Dashboard
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Footer Block */}
      <footer className="text-center text-muted mt-5 pt-4 border-top">
        <small className="d-block mb-1">
          Developed in React with Redux Toolkit and RTK Query.
        </small>
        <small className="text-muted-50">
          Source: <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer" className="text-decoration-none fw-semibold">Open-Meteo API</a>.
        </small>
      </footer>
    </div>
  );
}
