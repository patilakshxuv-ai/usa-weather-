import Link from "next/link";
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
    description: `See current weather conditions, temperature, humidity, wind and the next three days of forecast for ${selectedCity.name}, ${selectedCity.region}.`,
    path: `/${city}`,
  });
}

const conditions = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Depositing rime fog", 51: "Light drizzle", 53: "Drizzle",
  55: "Dense drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain",
  71: "Light snow", 73: "Snow", 75: "Heavy snow", 80: "Rain showers",
  81: "Rain showers", 82: "Heavy rain showers", 85: "Snow showers",
  86: "Heavy snow showers", 95: "Thunderstorm", 96: "Thunderstorm with hail",
  99: "Thunderstorm with heavy hail",
};

function temperature(value, unit) {
  return `${Math.round(value)}${unit || "°C"}`;
}

async function getCityForecast(city) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "auto",
    forecast_days: "3",
  });
  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.current && data.daily?.time?.length ? data : null;
  } catch {
    return null;
  }
}

function dateLabel(date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long", month: "short", day: "numeric", timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export default async function CityPage({ params }) {
  const { city: slug } = await params;
  const city = cityBySlug(slug);
  if (!city) notFound();

  const weather = await getCityForecast(city);
  const unit = weather?.current_units?.temperature_2m || "°C";

  return (
    <main className="result-main">
      <Link className="back-link" href="/#cities">← All US cities</Link>
      <div className="eyebrow">LOCAL CONDITIONS · {city.region.toUpperCase()}</div>
      <h1>{city.name}, {city.region} Weather Forecast</h1>
      <p className="hero-copy">
        Check the latest available conditions for {city.name}, then review the
        three-day outlook for temperature and the chance of precipitation.
      </p>

      {weather ? (
        <section className="server-weather" aria-labelledby="current-weather-heading">
          <div className="eyebrow">CURRENT WEATHER</div>
          <h2 id="current-weather-heading">{city.name} right now</h2>
          <div className="current-card">
            <div>
              <span className="weather-icon" aria-hidden="true">🌤️</span>
              <p>{conditions[weather.current.weather_code] || "Current conditions"}</p>
              <p>Feels like {temperature(weather.current.apparent_temperature, unit)}</p>
            </div>
            <div>
              <h2>{temperature(weather.current.temperature_2m, unit)}</h2>
              <p>
                Humidity {weather.current.relative_humidity_2m}% · Wind{" "}
                {Math.round(weather.current.wind_speed_10m)}{" "}
                {weather.current_units.wind_speed_10m}
              </p>
            </div>
          </div>
          <h2 className="forecast-title">3-Day Forecast for {city.name}</h2>
          <div className="forecast-grid">
            {weather.daily.time.map((date, index) => (
              <article className="forecast-card" key={date}>
                <strong>{dateLabel(date)}</strong>
                <span className="weather-icon" aria-hidden="true">🌦️</span>
                <span>{conditions[weather.daily.weather_code[index]] || "Variable conditions"}</span>
                <strong>
                  {temperature(weather.daily.temperature_2m_max[index], weather.daily_units.temperature_2m_max)}
                  {" / "}
                  {temperature(weather.daily.temperature_2m_min[index], weather.daily_units.temperature_2m_min)}
                </strong>
                <small>{weather.daily.precipitation_probability_max[index] ?? "—"}% chance of precipitation</small>
              </article>
            ))}
          </div>
          <p className="weather-source">
            Weather data: Open-Meteo · Forecast timestamp: {weather.current.time} ({weather.timezone})
          </p>
        </section>
      ) : (
        <section className="weather-status" role="status">
          The forecast service is temporarily unavailable. Please try again shortly.
        </section>
      )}

      <section className="content-section">
        <h2>How to read this {city.name} forecast</h2>
        <p>
          The current temperature describes the air temperature at the forecast
          location. “Feels like” estimates how warm or cold it may feel when
          factors such as humidity and wind are considered. The daily high and
          low show the forecast temperature range for each day.
        </p>
        <h3>What does the precipitation percentage mean?</h3>
        <p>
          The precipitation probability is the forecast chance of measurable
          precipitation at the location during the stated period. It does not
          tell you how long it will rain or how much rain will fall. Check the
          forecast again before outdoor plans because weather predictions can change.
        </p>
        <h3>Use forecasts with official alerts</h3>
        <p>
          A general forecast is not a substitute for an emergency warning.
          For watches, warnings and safety instructions affecting {city.name}
          and nearby communities, check the <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer">National Weather Service</a>.
        </p>
      </section>

      <section className="content-section">
        <h2>Explore weather in other US cities</h2>
        <div className="city-grid">
          {popularCities.filter((item) => item.slug !== city.slug).slice(0, 6).map((item) => (
            <Link className="city-card" href={`/${item.slug}`} key={item.slug}>
              <span>{item.name}, {item.region}</span><span className="arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section">
        <h2>Search another location</h2>
        <WeatherSearch />
      </section>

      <div className="ad-wrap" aria-label="Advertisement">
        <AdUnit format="auto" slot="7697748881" fullWidthResponsive />
      </div>
      <p className="disclaimer">
        Forecasts are estimates and may change. WeatherNow USA is an informational
        service and is not an official government weather-warning provider.
        Always follow local authorities during severe weather.
      </p>
    </main>
  );
}
