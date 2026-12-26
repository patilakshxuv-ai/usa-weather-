import Link from "next/link";
import WeatherSearch from "./ui/weather-search";

const cities = [
  ["New York", "new-york"],
  ["Los Angeles", "los-angeles"],
  ["Chicago", "chicago"],
  ["Houston", "houston"],
  ["Miami", "miami"],
  ["Dallas", "dallas"],
  ["Seattle", "seattle"],
  ["Boston", "boston"],
  ["Phoenix", "phoenix"],
  ["San Francisco", "san-francisco"],
  ["Atlanta", "atlanta"],
  ["Denver", "denver"],
];

const appUrl =
  "https://play.google.com/store/apps/details?id=com.akshaypatil.weatherandrainforecast";
const siteUrl = "https://weathernow-usa-vercel.vercel.app";

export default function HomePage() {
  return (
    <main>
      {/* Preserve the original homepage design; editorial information lives below the main discovery sections. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                url: siteUrl,
                name: "WeatherNow USA",
                description: "Local weather conditions and three-day forecasts for selected cities across the United States.",
                inLanguage: "en-US",
              },
              {
                "@type": "SoftwareApplication",
                "@id": `${siteUrl}/#android-app`,
                name: "Weather and Forecast",
                operatingSystem: "Android",
                applicationCategory: "WeatherApplication",
                installUrl: appUrl,
                url: appUrl,
                description: "Weather and forecast information for checking conditions on Android.",
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />

      <section className="hero">
        <div className="eyebrow">LOCAL WEATHER • UNITED STATES</div>
        <h1>
          Know your weather.
          <br />
          <span>Plan your next three days.</span>
        </h1>
        <p className="hero-copy">
          Search any city across the United States to explore current weather conditions and a
          3-day forecast. Simple weather information for everyday plans.
        </p>
        <WeatherSearch />
        <a className="hero-app-button" href={appUrl} target="_blank" rel="noreferrer">
          <span aria-hidden="true">▶</span>
          Download the Android app on Google Play
          <span aria-hidden="true">↗</span>
        </a>
        <div className="trust-line">
          Search US cities · 3-day forecast · Mobile-friendly
        </div>
      </section>

      {/* No ad unit is placed directly beside the search tool or on this tool-led homepage. */}
      <section className="section" id="cities">
        <div className="section-heading">
          <div>
            <div className="eyebrow">EXPLORE LOCAL WEATHER</div>
            <h2>Popular US cities</h2>
          </div>
          <p>Choose a location to see its weather forecast.</p>
        </div>
        <div className="city-grid">
          {cities.map(([name, slug]) => (
            <Link className="city-card" href={`/${slug}`} key={slug}>
              <span className="city-icon" aria-hidden="true">⌖</span>
              <span>{name}</span>
              <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="feature-band" id="about">
        <div>
          <div className="eyebrow">WEATHER AT A GLANCE</div>
          <h2>Make everyday plans with more confidence.</h2>
          <p>
            Check local conditions and look ahead with a three-day forecast
            before commuting, travelling or planning outdoor activities.
          </p>
        </div>
        <div className="feature-list">
          <div>
            ☁️{" "}
            <span>
              <b>Local conditions</b>
              <small>Look up weather for a selected city.</small>
            </span>
          </div>
          <div>
            📅{" "}
            <span>
              <b>3-day forecast</b>
              <small>See upcoming conditions for the next three days.</small>
            </span>
          </div>
          <div>
            📱{" "}
            <span>
              <b>Take it with you</b>
              <small>Get the Android app for convenient weather checks.</small>
            </span>
          </div>
        </div>
      </section>

      <section className="app-cta">
        <div className="eyebrow">WEATHER AND FORECAST FOR ANDROID</div>
        <h2>Your weather companion, wherever you go.</h2>
        <p>Get the Weather and Forecast app on Google Play.</p>
        <a className="button button-light" href={appUrl} target="_blank" rel="noreferrer">
          Get it on Google Play ↗
        </a>
      </section>

      <section className="content-section">
        <div className="eyebrow">WEATHER KNOWLEDGE</div>
        <h2>How to read a three-day weather forecast</h2>
        <p>
          A forecast is a planning estimate, not a guarantee. Check the current
          conditions first, then compare each day's high and low temperatures
          to understand the expected range. The daily high and low do not mean
          that the temperature will stay constant throughout the day.
        </p>
        <h3>Understand the chance of precipitation</h3>
        <p>
          A precipitation percentage describes the forecast likelihood of
          measurable precipitation for a location and forecast period. It does
          not tell you how many inches of rain will fall or how long it will
          rain. Look at the expected precipitation amount separately when it
          is available, and check the forecast again before time-sensitive
          outdoor plans.
        </p>
        <h3>Consider wind, humidity and apparent temperature</h3>
        <p>
          The “feels like” value can differ from the air temperature because
          wind and humidity affect how conditions feel. Wind gusts can also be
          more important than the average wind speed for exposed locations and
          outdoor activities. Use the displayed units when comparing readings.
        </p>
        <h3>Use official alerts for hazardous weather</h3>
        <p>
          WeatherNow USA is an independent forecast-information website. It
          does not issue official watches or warnings. For severe weather,
          flooding, winter storms and emergency instructions, check the
          <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer"> National Weather Service</a>
          and follow local authorities.
        </p>
        <p>
          For a fuller explanation of forecast terms, uncertainty and weather
          alerts, read our <Link href="/weather-guides">US weather guide</Link>.
          Learn about the publisher and data sources on the
          <Link href="/about"> About WeatherNow USA</Link> page.
        </p>
      </section>
    </main>
  );
}
