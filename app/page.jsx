import Link from "next/link";
import WeatherSearch from "./ui/weather-search";
import AdUnit from "./ui/ad-unit";
import { popularCities } from "./ui/locations";
import { usStates, usTerritories } from "./ui/states";

const appUrl = "https://play.google.com/store/apps/details?id=com.akshaypatil.weatherandrainforecast";
const siteUrl = "https://weathernow-usa-vercel.vercel.app";
const district = { slug: "district-of-columbia", name: "District of Columbia", capital: "Washington" };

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
                description: "Local weather conditions and three-day forecasts for cities and state capitals across the United States.",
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
        <div className="eyebrow">LOCAL WEATHER · UNITED STATES</div>
        <h1>Know your weather.<br /><span>Plan your next three days.</span></h1>
        <p className="hero-copy">
          Search any city across the United States to explore current weather
          conditions, temperature, humidity, wind and a three-day forecast.
          Simple weather information for everyday plans.
        </p>
        <WeatherSearch />
        <a className="app-download-button" href={appUrl} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">▶</span> Download the Android app on Google Play <span aria-hidden="true">↗</span>
        </a>
        <div className="trust-line">Search US cities · 3-day forecast · Mobile-friendly</div>
      </section>

      <section className="section" id="coverage">
        <div className="section-heading">
          <div><div className="eyebrow">NATIONWIDE WEATHER SEARCH</div><h2>Weather across the United States</h2></div>
          <p>From the Northeast to Hawaii, look up local conditions in every US state and territory where location data is available.</p>
        </div>
        <p className="trust-line">West Coast · Mountain West · Midwest · South · Northeast · Pacific &amp; Alaska</p>
      </section>

      <section className="section" id="cities">
        <div className="section-heading">
          <div><div className="eyebrow">EXPLORE LOCAL WEATHER</div><h2>Popular US cities</h2></div>
          <p>Select a city to view its current conditions and forecast.</p>
        </div>
        <div className="city-grid">
          {popularCities.map(({ name, region, slug }) => (
            <Link className="city-card" href={`/${slug}`} key={slug}>
              <span className="city-icon" aria-hidden="true">⌖</span>
              <span>{name}, {region}</span>
              <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" id="states">
        <div className="section-heading">
          <div><div className="eyebrow">ALL 50 US STATES</div><h2>Browse state weather</h2></div>
          <p>Choose a state to open its capital-city weather information and official forecast resources.</p>
        </div>
        <div className="city-grid">
          {usStates.map((state) => (
            <Link className="city-card" href={`/states/${state.slug}`} key={state.slug}>
              <span className="city-icon" aria-hidden="true">⌖</span>
              <span>{state.name} <small>{state.capital}</small></span>
              <span className="arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
        <div className="section-heading">
          <div><div className="eyebrow">WASHINGTON, D.C. &amp; TERRITORIES</div><h2>Complete US coverage</h2></div>
          <p>Check the District of Columbia and inhabited US territories.</p>
        </div>
        <div className="city-grid">
          {[usFederalDistrict, ...usTerritories].map((place) => (
            <Link className="city-card" href={`/states/${place.slug}`} key={place.slug}>
              <span className="city-icon" aria-hidden="true">⌖</span>
              <span>{place.name} <small>{place.capital}</small></span>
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
            Forecasts are guidance and can change as new data becomes available.
          </p>
        </div>
        <div className="feature-list">
          <div>☁️ <span><b>Current conditions</b><small>Temperature, humidity, apparent temperature and wind.</small></span></div>
          <div>📅 <span><b>Three-day outlook</b><small>Daily high and low temperatures and precipitation probability.</small></span></div>
          <div>📱 <span><b>Take it with you</b><small>Get the Android app for convenient weather checks.</small></span></div>
        </div>
      </section>

      <section className="content-section">
        <div className="eyebrow">WEATHER BASICS</div>
        <h2>Understand the numbers in a forecast</h2>
        <article>
          <h3>Air temperature and “feels like” temperature</h3>
          <p>Air temperature measures how warm or cold the air is at a location. Apparent temperature estimates how conditions may feel when factors such as humidity and wind are considered. These values can differ, so check both when planning time outside.</p>
        </article>
        <article>
          <h3>Precipitation probability is not rainfall amount</h3>
          <p>Precipitation probability is the chance of measurable precipitation during a forecast period at a location. It does not describe the expected duration or volume of rain. Look for rainfall amount data separately when you need to understand how much precipitation may fall.</p>
        </article>
        <article>
          <h3>Why forecasts change</h3>
          <p>Forecasts use observations and numerical weather models to estimate future conditions. New observations and model updates can change the outlook, especially farther into the future. Recheck before important outdoor activities and use official warnings for urgent decisions.</p>
        </article>
        <article>
          <h3>Where to find official US weather warnings</h3>
          <p>WeatherNow USA provides general forecast information. For official watches, warnings and emergency guidance, consult the <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer">National Weather Service</a> and follow local emergency-management instructions.</p>
        </article>
        <p className="weather-source">Forecast data is provided by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>. See our <Link href="/about">publisher and data information</Link>.</p>
      </section>

      <section className="content-section guide-promo">
        <div className="eyebrow">PRACTICAL WEATHER EDUCATION</div>
        <h2>Learn how to interpret weather forecasts</h2>
        <p>Our US weather guide explains precipitation probability, wind chill, heat index, severe-weather alerts and the limits of forecast models.</p>
        <Link className="button" href="/weather-guides">Read the US weather guide ↗</Link>
      </section>

      <section className="app-cta">
        <div className="eyebrow">WEATHER AND FORECAST FOR ANDROID</div>
        <h2>Your weather companion, wherever you go.</h2>
        <p>Get the Weather and Forecast app on Google Play.</p>
        <a className="button button-light" href={appUrl} target="_blank" rel="noopener noreferrer">Get it on Google Play ↗</a>
      </section>

      <div className="ad-wrap" aria-label="Advertisement">
        <AdUnit format="auto" slot="7650656586" fullWidthResponsive />
      </div>
    </main>
  );
}
