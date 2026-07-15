import { useState, useCallback } from 'react';


export default function useWeather() {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [weatherData, setWeatherData] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const fetchWeather = useCallback(async (cityName) => {
    const cleanCityName = cityName?.trim();
    if (!cleanCityName) {
      setErrorMessage('Please enter a valid city name to search.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage(null);
    setWeatherData(null);

    try {
      // Step 1: Resolve city name to latitude/longitude using Open-Meteo Geocoding API
      const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCityName)}&count=1&language=en&format=json`;
      const geoResponse = await fetch(geocodingUrl);

      // Audit Geocoding HTTP status codes
      if (!geoResponse.ok) {
        throw new Error(`Location lookup failed (HTTP status ${geoResponse.status}). Please try again.`);
      }

      const geoData = await geoResponse.json();

      // Handle empty search result array cleanly
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`City "${cleanCityName}" not found. Please verify the spelling and try again.`);
      }

      const { latitude, longitude, name, country, admin1 } = geoData.results[0];
      const locationLabel = `${name}${admin1 ? `, ${admin1}` : ''}, ${country}`;

      // Step 2: Fetch current atmospheric telemetry using coordinates
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`;
      const weatherResponse = await fetch(forecastUrl);

      // Audit Weather API HTTP status codes
      if (!weatherResponse.ok) {
        throw new Error(`Weather lookup failed (HTTP status ${weatherResponse.status}). Please try again later.`);
      }

      const weatherDataJson = await weatherResponse.json();
      const current = weatherDataJson.current;
      const currentUnits = weatherDataJson.current_units;

      if (!current) {
        throw new Error('Current weather telemetry is currently unavailable for this location.');
      }

      // Store cleaned telemetry metrics
      setWeatherData({
        location: locationLabel,
        temperature: current.temperature_2m,
        temperatureUnit: currentUnits.temperature_2m || '°C',
        apparentTemperature: current.apparent_temperature,
        apparentTemperatureUnit: currentUnits.apparent_temperature || '°C',
        humidity: current.relative_humidity_2m,
        humidityUnit: currentUnits.relative_humidity_2m || '%',
        windSpeed: current.wind_speed_10m,
        windSpeedUnit: currentUnits.wind_speed_10m || 'km/h',
        timestamp: current.time
      });

      setStatus('success');
    } catch (error) {
      setErrorMessage(error.message || 'An unexpected error occurred during weather retrieval.');
      setStatus('error');
    }
  }, []);

  const resetWeather = useCallback(() => {
    setStatus('idle');
    setWeatherData(null);
    setErrorMessage(null);
  }, []);

  return {
    status,
    weatherData,
    errorMessage,
    fetchWeather,
    resetWeather
  };
}
