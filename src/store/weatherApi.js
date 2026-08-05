import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const weatherApi = createApi({
  reducerPath: 'weatherApi',
  baseQuery: fetchBaseQuery(),
  endpoints: (builder) => ({
    getWeatherByCity: builder.query({
      async queryFn(cityName, _queryApi, _extraOptions, fetchWithBQ) {
        const cleanCityName = cityName?.trim();
        if (!cleanCityName) {
          return { error: { message: 'Please enter a valid city name to search.' } };
        }

        try {
          // Step 1: Resolve city name to latitude/longitude using Open-Meteo Geocoding API
          const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCityName)}&count=1&language=en&format=json`;
          const geoResult = await fetchWithBQ(geocodingUrl);

          if (geoResult.error) {
            const statusText = geoResult.error.status ? ` (HTTP status ${geoResult.error.status})` : '';
            return {
              error: {
                message: `Location lookup failed${statusText}. Please try again.`
              }
            };
          }

          const geoData = geoResult.data;

          // Handle empty search result array cleanly
          if (!geoData.results || geoData.results.length === 0) {
            return {
              error: {
                message: `City "${cleanCityName}" not found. Please verify the spelling and try again.`
              }
            };
          }

          const { latitude, longitude, name, country, admin1 } = geoData.results[0];
          const locationLabel = `${name}${admin1 ? `, ${admin1}` : ''}, ${country}`;

          // Step 2: Fetch current atmospheric telemetry using coordinates
          const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`;
          const weatherResult = await fetchWithBQ(forecastUrl);

          if (weatherResult.error) {
            const statusText = weatherResult.error.status ? ` (HTTP status ${weatherResult.error.status})` : '';
            return {
              error: {
                message: `Weather lookup failed${statusText}. Please try again later.`
              }
            };
          }

          const weatherDataJson = weatherResult.data;
          const current = weatherDataJson.current;
          const currentUnits = weatherDataJson.current_units;

          if (!current) {
            return {
              error: {
                message: 'Current weather telemetry is currently unavailable for this location.'
              }
            };
          }

          // Return successful structured telemetry data
          return {
            data: {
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
            }
          };
        } catch (error) {
          return {
            error: {
              message: error.message || 'An unexpected error occurred during weather retrieval.'
            }
          };
        }
      }
    })
  })
});

export const { useGetWeatherByCityQuery } = weatherApi;
