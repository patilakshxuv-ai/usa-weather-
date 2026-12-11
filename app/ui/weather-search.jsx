"use client";

import { useEffect, useRef, useState } from "react";
import { findPopularCityByName } from "./locations";

const FORECAST_CACHE_MS = 5 * 60 * 1000;
const locationCache = new Map();
const forecastCache = new Map();

const descriptions = {
  0: ["Clear sky", "☀️"],
  1: ["Mainly clear", "🌤️"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"],
  53: ["Drizzle", "🌦️"],
  55: ["Heavy drizzle", "🌧️"],
  61: ["Light rain", "🌦️"],
  63: ["Rain", "🌧️"],
  65: ["Heavy rain", "🌧️"],
  71: ["Light snow", "🌨️"],
  73: ["Snow", "🌨️"],
  75: ["Heavy snow", "❄️"],
  80: ["Light showers", "🌦️"],
  81: ["Showers", "🌧️"],
  82: ["Heavy showers", "🌧️"],
  85: ["Snow showers", "🌨️"],
  86: ["Heavy snow showers", "❄️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm with hail", "⛈️"],
  99: ["Severe thunderstorm", "⛈️"],
};

function condition(code) {
  return descriptions[code] || ["Weather conditions", "🌡️"];
}

function displayTemperature(value, unit = "°C") {
  return `${Math.round(value)}${unit}`;
}

function getCachedValue(cache, key, maxAge = FORECAST_CACHE_MS) {
  const entry = cache.get(key);
  if (!entry || Date.now() - entry.savedAt > maxAge) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

function saveCachedValue(cache, key, value) {
  if (!cache.has(key) && cache.size >= 50) {
    cache.delete(cache.keys().next().value);
  }
  cache.set(key, { savedAt: Date.now(), value });
}

function forecastKey(latitude, longitude) {
  return `${latitude.toFixed(3)},${longitude.toFixed(3)}`;
}

function labelLocation(location) {
  return (
    location.label ||
    [location.name, location.admin1 || location.region, location.country]
      .filter((part, index, list) => part && list.indexOf(part) === index)
      .join(", ")
  );
}

export default function WeatherSearch({
  initialCity = "",
  initialLocation = null,
}) {
  const [query, setQuery] = useState(initialCity);
  const [place, setPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const requestId = useRef(0);
  const activeRequest = useRef(null);

  useEffect(() => {
    if (initialCity) {
      search(initialCity, initialLocation);
    }
    return () => {
      requestId.current += 1;
      activeRequest.current?.abort();
    };
  }, [initialCity, initialLocation]);

  async function loadForecast(latitude, longitude, signal) {
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      timezone: "auto",
      forecast_days: "3",
    });
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?${params}`,
      { signal },
    );
    if (!response.ok) {
      throw new Error(
        `Weather service returned ${response.status}. Please try again.`,
      );
    }
    const data = await response.json();
    if (!data.current || !data.daily?.time?.length) {
      throw new Error("Weather data is temporarily unavailable. Please try again.");
    }
    return data;
  }

  async function search(city, knownLocation = null) {
    const requestedCity = city.trim();
    if (!requestedCity) {
      setError("Enter a city name to search.");
      return;
    }

    activeRequest.current?.abort();
    const request = new AbortController();
    activeRequest.current = request;
    const currentRequestId = ++requestId.current;
    const timeoutId = setTimeout(
      () => request.abort(new DOMException("Weather request timed out.", "TimeoutError")),
      10000,
    );

    setLoading(true);
    setError("");
    let cachedForecast = null;
    try {
      const locationKey = requestedCity.toLocaleLowerCase();
      let location =
        knownLocation ||
        findPopularCityByName(requestedCity) ||
        getCachedValue(locationCache, locationKey, 24 * 60 * 60 * 1000);

      if (!location) {
        const params = new URLSearchParams({
          name: requestedCity,
          count: "1",
          language: "en",
          format: "json",
        });
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?${params}`,
          { signal: request.signal },
        );
        if (!response.ok) {
          throw new Error(
            `Location service returned ${response.status}. Please try again.`,
          );
        }
        const data = await response.json();
        location = data.results?.[0];
        if (!location) {
          throw new Error("We couldn't find that city. Try another location.");
        }
        saveCachedValue(locationCache, locationKey, location);
      }

      if (currentRequestId !== requestId.current) return;
      const label = labelLocation(location);
      const key = forecastKey(location.latitude, location.longitude);
      cachedForecast = getCachedValue(forecastCache, key);
      if (cachedForecast) {
        setPlace(label);
        setWeather(cachedForecast);
        setLoading(false);
      }

      const freshForecast = await loadForecast(
        location.latitude,
        location.longitude,
        request.signal,
      );
      if (currentRequestId !== requestId.current) return;
      saveCachedValue(forecastCache, key, freshForecast);
      setPlace(label);
      setWeather(freshForecast);
    } catch (reason) {
      if (currentRequestId !== requestId.current || request.signal.aborted && request.signal.reason?.name === "AbortError") {
        return;
      }
      if (cachedForecast) {
        setError("Live refresh failed; showing the recently saved forecast.");
      } else {
        setWeather(null);
        setError(
          request.signal.reason?.name === "TimeoutError"
            ? "The weather service took too long to respond. Please try again."
            : reason.message || "Weather data is temporarily unavailable.",
        );
      }
    } finally {
      clearTimeout(timeoutId);
      if (currentRequestId === requestId.current) {
        setLoading(false);
        activeRequest.current = null;
      }
    }
  }

  async function submit(event) {
    event.preventDefault();
    await search(query);
  }

  const dailyUnits = weather?.daily_units;

  return (
    <>
      <form className="search-form" onSubmit={submit}>
        <span className="search-icon" aria-hidden="true">
          ⌕
        </span>
        <input
          aria-label="Search a city"
          placeholder="Enter a city (e.g. Miami, Florida)"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Check weather"}
        </button>
      </form>

      {error && <p className="weather-status error" role="alert">{error}</p>}

      {weather && (
        <section className="result-main compact" aria-live="polite">
          <div className="eyebrow">CURRENT CONDITIONS</div>
          <h2>{place}</h2>
          <div className="current-card">
            <div>
              <span className="weather-icon" aria-hidden="true">
                {condition(weather.current.weather_code)[1]}
              </span>
              <p>{condition(weather.current.weather_code)[0]}</p>
              <p>Feels like {displayTemperature(weather.current.apparent_temperature, weather.current_units.temperature_2m)}</p>
            </div>
            <div>
              <h2>{displayTemperature(weather.current.temperature_2m, weather.current_units.temperature_2m)}</h2>
              <p>
                Humidity {weather.current.relative_humidity_2m}% · Wind{" "}
                {Math.round(weather.current.wind_speed_10m)}{" "}
                {weather.current_units.wind_speed_10m}
              </p>
            </div>
          </div>
          <h2 className="forecast-title">3-Day Forecast</h2>
          <div className="forecast-grid">
            {weather.daily.time.map((date, index) => {
              const [description, icon] = condition(
                weather.daily.weather_code[index],
              );
              const day = new Date(`${date}T12:00:00`).toLocaleDateString(
                "en-US",
                { weekday: "long", month: "short", day: "numeric" },
              );
              return (
                <article className="forecast-card" key={date}>
                  <strong>{day}</strong>
                  <span className="weather-icon" aria-hidden="true">{icon}</span>
                  <span>{description}</span>
                  <strong>
                    {displayTemperature(weather.daily.temperature_2m_max[index], dailyUnits.temperature_2m_max)}
                    {" / "}
                    {displayTemperature(weather.daily.temperature_2m_min[index], dailyUnits.temperature_2m_min)}
                  </strong>
                  <small>
                    {weather.daily.precipitation_probability_max[index] ?? 0}% chance of rain
                  </small>
                </article>
              );
            })}
          </div>
          <p className="weather-source">
            Live forecast from Open-Meteo · Updated{" "}
            {new Date(weather.current.time).toLocaleString()}
          </p>
        </section>
      )}
    </>
  );
}
