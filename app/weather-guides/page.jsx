import Link from "next/link";
import { pageMetadata } from "../ui/seo";

export const metadata = pageMetadata({
  title: "US Weather Guide: Forecasts, Rain Chance, Wind Chill & Alerts",
  description:
    "A practical guide to reading US weather forecasts, precipitation probability, heat index, wind chill, forecast uncertainty and official weather alerts.",
  path: "/weather-guides",
});

export default function WeatherGuidesPage() {
  return (
    <main className="result-main">
      <Link className="back-link" href="/">← WeatherNow USA</Link>
      <div className="eyebrow">WEATHER EDUCATION · UNITED STATES</div>
      <h1>A practical guide to understanding US weather forecasts</h1>
      <p className="hero-copy">
        Weather forecasts are useful planning tools, but their numbers describe
        different things. This guide explains how to interpret common forecast
        information, where uncertainty comes from and when to check official
        alerts.
      </p>

      <section className="content-section">
        <h2>1. Air temperature versus apparent temperature</h2>
        <p>
          Air temperature is the temperature of the air measured or estimated
          for a location. Apparent temperature, often described as “feels like,”
          is an estimate of how warm or cold conditions may feel to a person.
          Wind, humidity and other environmental factors can make the apparent
          temperature different from the air temperature. The exact calculation
          depends on the weather provider and the variables available.
        </p>
        <p>
          When planning time outside, check both values rather than relying on
          the temperature alone. Also consider sun exposure, clothing, activity
          level and local official heat or cold advisories.
        </p>

        <h2>2. What does a 40% chance of rain mean?</h2>
        <p>
          Precipitation probability is the forecast likelihood of measurable
          precipitation at a given point or area during a defined forecast
          period. A 40% probability is not a statement that it will rain for
          40% of the day, nor does it mean that 40% of a city will necessarily
          get wet. The precise interpretation and calculation are provider
          specific.
        </p>
        <p>
          Probability also does not describe the amount of rain. A separate
          precipitation-amount forecast, usually shown in inches or millimeters,
          is needed to estimate how much may fall. For outdoor plans, consider
          both probability and expected amount, and check the forecast again
          closer to the event.
        </p>

        <h2>3. Wind speed, gusts and wind chill</h2>
        <p>
          Sustained wind speed is an average over a defined period, while a
          gust is a short-lived increase in wind speed. Gusts can matter for
          driving high-profile vehicles, outdoor equipment and exposed
          locations. Always check the units displayed: miles per hour and
          kilometers per hour are not interchangeable.
        </p>
        <p>
          Wind chill describes how cold exposed skin may feel because of wind
          and low air temperature. It is not a separate measurement of the air
          temperature. In cold conditions, use official wind-chill advisories
          and take steps to limit exposure.
        </p>

        <h2>4. Heat index and hot-weather planning</h2>
        <p>
          Heat index combines air temperature and humidity to estimate how hot
          conditions may feel in shaded areas with light wind. Direct sunlight,
          strenuous activity, clothing and individual health factors can raise
          heat stress beyond what a basic heat-index value suggests. The value
          is a guide, not a personal medical assessment.
        </p>
        <p>
          During hot weather, follow local heat advisories, take breaks, seek
          shade or air-conditioned spaces when possible, and follow public
          health guidance. Check official information when conditions are
          unusually hot or humid.
        </p>

        <h2>5. Why a forecast changes from one day to the next</h2>
        <p>
          Weather models use observations of the atmosphere and mathematical
          calculations to estimate future conditions. New observations become
          available over time, and model runs can produce different outcomes.
          Small differences in the starting conditions can lead to larger
          differences later in the forecast period.
        </p>
        <p>
          Short-range forecasts are generally more useful for specific timing
          than forecasts farther into the future, but no forecast is certain.
          For important travel or outdoor decisions, compare updated forecasts
          and official alerts instead of treating an older forecast as fixed.
        </p>

        <h2>6. Watches, warnings and advisories are different</h2>
        <p>
          In US weather communications, a watch generally means conditions are
          favorable for a hazardous event and people should stay informed and
          be prepared. A warning generally means a hazardous event is occurring,
          imminent or likely, and people should take protective action.
          Advisories communicate weather that may cause inconvenience or
          disruption but is generally less severe than warning-level conditions.
          The exact action required depends on the hazard and local instructions.
        </p>
        <p>
          WeatherNow USA is not an official alert issuer. For authoritative
          watches, warnings, radar, forecasts and preparedness instructions,
          use the <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer">National Weather Service</a>.
          During emergencies, follow local emergency-management authorities.
        </p>

        <h2>7. How to use WeatherNow USA city forecasts</h2>
        <p>
          Select one of the listed cities to view the latest available current
          conditions and a three-day outlook. City pages show values returned
          by the weather data provider, their units and the provider's data
          timestamp when available. The site uses US customary units on city
          forecast pages.
        </p>
        <p>
          The website currently lists selected cities rather than every US
          community. The forecast coordinate represents the listed city
          location and should not be treated as a street-level observation.
          If the data service is unavailable or returns incomplete information,
          the page displays an unavailable message rather than making up values.
        </p>

        <h2>Weather data, attribution and limitations</h2>
        <p>
          WeatherNow USA retrieves forecast information from
          {" "}<a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>.
          Forecasts are estimates and may change. Data availability and update
          timing depend on the provider, the forecast model and network
          conditions. Review the provider's
          {" "}<a href="https://open-meteo.com/en/docs" target="_blank" rel="noopener noreferrer">forecast API documentation</a>
          {" "}for details about variables and units.
        </p>
        <p>
          This guide is general educational information, not a substitute for
          official weather warnings or emergency instructions. For immediate
          hazards, use official sources and local authorities.
        </p>
      </section>

      <section className="content-section">
        <h2>Check a local forecast</h2>
        <p>Choose a city to view its current conditions and three-day outlook.</p>
        <div className="city-grid">
          <Link className="city-card" href="/new-york">New York, NY</Link>
          <Link className="city-card" href="/los-angeles">Los Angeles, CA</Link>
          <Link className="city-card" href="/chicago">Chicago, IL</Link>
          <Link className="city-card" href="/houston">Houston, TX</Link>
          <Link className="city-card" href="/miami">Miami, FL</Link>
          <Link className="city-card" href="/seattle">Seattle, WA</Link>
        </div>
        <p>
          Learn about the publisher and coverage on our
          {" "}<Link href="/about">About WeatherNow USA</Link> page.
        </p>
      </section>
    </main>
  );
}
