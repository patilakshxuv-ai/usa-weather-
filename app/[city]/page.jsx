import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import WeatherSearch from "../ui/weather-search";
import AdUnit from "../ui/ad-unit";
import { popularCities } from "../ui/locations";
import { pageMetadata } from "../ui/seo";

export const revalidate = 1800;

export function generateStaticParams() {
  return popularCities.map(({ slug }) => ({ city: slug }));
}

function cityBySlug(slug) {
  return popularCities.find((city) => city.slug === slug);
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const selectedCity = cityBySlug(city);
  if (!selectedCity) return {};
  return pageMetadata({
    title: `${selectedCity.name}, ${selectedCity.region} Weather & 3-Day Forecast`,
    description: `Current conditions and a three-day forecast for ${selectedCity.name}, ${selectedCity.region}: temperature, humidity, wind and precipitation probability.`,
    path: `/${city}`,
  });
}

const conditions = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Depositing rime fog", 51: "Light drizzle", 53: "Drizzle",
  55: "Dense drizzle", 56: "Freezing drizzle", 57: "Dense freezing drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain", 66: "Freezing rain",
  67: "Heavy freezing rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow",
  77: "Snow grains", 80: "Rain showers", 81: "Rain showers",
  82: "Violent rain showers", 85: "Snow showers", 86: "Heavy snow showers",
  95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with heavy hail",
};

function temperature(value, unit) {
  return Number.isFinite(value) ? `${Math.round(value)}${unit || "°F"}` : "—";
}

async function getCityForecast(city) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    temperature_unit: "fahrenheit",
    wind_speed_unit: "mph",
    precipitation_unit: "inch",
    timezone: "auto",
    forecast_days: "3",
  });

  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return null;

    const data = await response.json();
    const validCurrent = Number.isFinite(data.current?.temperature_2m);
    const validDaily = Array.isArray(data.daily?.time) &&
      data.daily.time.length === 3 &&
      Array.isArray(data.daily?.temperature_2m_max) &&
      Array.isArray(data.daily?.temperature_2m_min);

    return validCurrent && validDaily ? data : null;
  } catch {
    return null;
  }
}

function dateLabel(date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export default async function CityPage({ params }) {
  const { city: slug } = await params;
  const city = cityBySlug(slug);
  if (!city) notFound();

  const weather = await getCityForecast(city);
  const temperatureUnit = weather?.current_units?.temperature_2m || "°F";
  const windUnit = weather?.current_units?.wind_speed_10m || "mph";

  return (
    <main className="result-main">
      <Link className="back-link" href="/#cities">← All US cities</Link>
      <div className="eyebrow">LOCAL CONDITIONS · {city.region.toUpperCase()}</div>
      <h1>{city.name}, {city.region} Weather Forecast</h1>
      <p className="hero-copy">
        Current weather observations and a three-day outlook for {city.name},
        { " " }{city.region}. Review temperature, humidity, wind and the daily
        chance of precipitation before making plans.
      </p>

      {weather ? (
        <section className="server-weather" aria-labelledby="current-weather-heading">
          <div className="eyebrow">LATEST AVAILABLE WEATHER DATA</div>
          <h2 id="current-weather-heading">{city.name} current conditions</h2>
          <div className="current-card">
            <div>
              <span className="weather-icon" aria-hidden="true">🌤️</span>
              <p>{conditions[weather.current.weather_code] || "Current conditions"}</p>
              <p>Feels like {temperature(weather.current.apparent_temperature, temperatureUnit)}</p>
            </div>
            <div>
              <h2>{temperature(weather.current.temperature_2m, temperatureUnit)}</h2>
              <p>
                Humidity {weather.current.relative_humidity_2m}% · Wind{" "}
                {Math.round(weather.current.wind_speed_10m)} {windUnit}
              </p>
              <p>Precipitation now: {weather.current.precipitation ?? "—"} {weather.current_units.precipitation || "in"}</p>
            </div>
          </div>

          <h2 className="forecast-title">Three-day forecast for {city.name}</h2>
          <div className="forecast-grid">
            {weather.daily.time.map((date, index) => (
              <article className="forecast-card" key={date}>
                <strong>{dateLabel(date)}</strong>
                <span className="weather-icon" aria-hidden="true">🌦️</span>
                <span>{conditions[weather.daily.weather_code[index]] || "Variable conditions"}</span>
                <strong>
                  High {temperature(weather.daily.temperature_2m_max[index], weather.daily_units.temperature_2m_max)}
                </strong>
                <strong>
                  Low {temperature(weather.daily.temperature_2m_min[index], weather.daily_units.temperature_2m_min)}
                </strong>
                <small>
                  {weather.daily.precipitation_probability_max[index] ?? "—"}% chance of precipitation
                </small>
              </article>
            ))}
          </div>
          <p className="weather-source">
            Source: Open-Meteo · Data timestamp: {weather.current.time} · Time zone: {weather.timezone}
          </p>
        </section>
      ) : (
        <section className="weather-status" role="status">
          <h2>Live forecast temporarily unavailable</h2>
          <p>
            The weather provider did not return a complete forecast for this
            request. Please try again later or check the National Weather Service
            for official local alerts. No advertisement is displayed in this
            unavailable-data state.
          </p>
          <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer">
            Visit the National Weather Service
          </a>
        </section>
      )}

      <section className="content-section">
        <h2>How to use the {city.name} weather forecast</h2>
        <p>
          Start with the current temperature and the “feels like” value. The
          first describes the measured air temperature in the weather data;
          the apparent temperature is an estimate of how conditions may feel.
          Wind and humidity can affect comfort, so consider those readings too.
        </p>
        <h3>Understand the daily high and low</h3>
        <p>
          The high and low are the forecast temperature range for each local
          calendar day. They are not a promise that the temperature will remain
          within that range at every moment. Conditions can change as new
          observations and forecast calculations become available.
        </p>
        <h3>What the precipitation percentage tells you</h3>
        <p>
          Precipitation probability estimates the chance of measurable
          precipitation at the forecast location during the period. It does not
          tell you how many inches of rain will fall or how long precipitation
          will last. Check precipitation amount separately when available.
        </p>
        <h3>Use official alerts for safety decisions</h3>
        <p>
          This page is a general forecast summary, not an emergency warning
          service. For watches, warnings and local safety instructions affecting
          { " " }{city.name} and nearby communities, consult the{" "}
          <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer">
            National Weather Service
          </a>{" "}and local emergency-management authorities.
        </p>
        <p className="weather-source">
          Weather data is supplied by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>.
          Forecasts are estimates and can change. Values on this page are
          displayed in US customary units.
        </p>
      </section>

      <section className="content-section">
        <h2>Explore other US city forecasts</h2>
        <div className="city-grid">
          {popularCities.filter((item) => item.slug !== city.slug).map((item) => (
            <Link className="city-card" href={`/${item.slug}`} key={item.slug}>
              <span>{item.name}, {item.region}</span>
              <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2>Learn how to read weather information</h2>
        <p>
          Read our <Link href="/weather-guides">US weather guide</Link> for
          explanations of precipitation probability, wind chill, heat index,
          forecast updates and official weather alerts.
        </p>
        <h2>Search another location</h2>
        <WeatherSearch />
      </section>

      {weather && (
        <>
          <Script
            id="google-adsense"
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7950440884088062"
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
          <div className="ad-wrap" aria-label="Advertisement">
            <AdUnit format="auto" slot="7697748881" fullWidthResponsive />
          </div>
        </>
      )}
      <p className="disclaimer">
        WeatherNow USA is an independent informational service, not a
        government agency or official warning provider. Forecasts are estimates.
        Follow local authorities during severe weather.
      </p>
    </main>
  );
}
