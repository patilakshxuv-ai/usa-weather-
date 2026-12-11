import Link from "next/link";
import WeatherSearch from "./ui/weather-search";
import AdUnit from "./ui/ad-unit";
import { popularCities } from "./ui/locations";

const appUrl =
  "https://play.google.com/store/apps/details?id=com.akshaypatil.weatherandrainforecast";
const siteUrl = "https://weathernow-usa-vercel.vercel.app";

export default function HomePage() {
  return (
    <main>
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
                description:
                  "Local weather conditions and three-day forecasts for cities across the United States.",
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
                description:
                  "Weather and forecast information for checking conditions on Android.",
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
          Search a city to explore current weather conditions and a 3-day
          forecast. Simple weather information for everyday plans.
        </p>
        <WeatherSearch />
        <a
          className="app-download-button"
          href={appUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span aria-hidden="true">▶</span>
          Download the Android app on Google Play
          <span aria-hidden="true">↗</span>
        </a>
        <div className="trust-line">
          Search US cities · 3-day forecast · Mobile-friendly
        </div>
      </section>

      <div className="ad-wrap" aria-label="Advertisement">
        <AdUnit />
      </div>

      <section className="section" id="cities">
        <div className="section-heading">
          <div>
            <div className="eyebrow">EXPLORE LOCAL WEATHER</div>
            <h2>Popular US cities</h2>
          </div>
          <p>Choose a location to see its weather forecast.</p>
        </div>
        <div className="city-grid">
          {popularCities.map(({ name, slug }) => (
            <Link className="city-card" href={`/${slug}`} key={slug}>
              <span className="city-icon" aria-hidden="true">
                ⌖
              </span>
              <span>{name}</span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="ad-wrap" aria-label="Advertisement">
        <AdUnit
          format="fluid"
          layoutKey="-6t+ed+2i-1n-4w"
          slot="7618032841"
        />
      </div>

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

      <div className="ad-wrap" aria-label="Advertisement">
        <AdUnit format="auto" slot="7650656586" fullWidthResponsive />
      </div>

      <section className="app-cta">
        <div className="eyebrow">WEATHER AND FORECAST FOR ANDROID</div>
        <h2>Your weather companion, wherever you go.</h2>
        <p>Get the Weather and Forecast app on Google Play.</p>
        <a
          className="button button-light"
          href={appUrl}
          target="_blank"
          rel="noreferrer"
        >
          Get it on Google Play ↗
        </a>
      </section>
    </main>
  );
}
