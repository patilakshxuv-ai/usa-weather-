import { pageMetadata } from "../ui/seo";

export const metadata = pageMetadata({
  title: "About WeatherNow USA",
  description:
    "Learn who publishes WeatherNow USA, where its weather data comes from, which US cities are covered and how to contact the publisher.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="result-main">
      <a className="back-link" href="/">← WeatherNow USA</a>
      <div className="eyebrow">PUBLISHER INFORMATION</div>
      <h1>About WeatherNow USA</h1>

      <section className="content-section">
        <h2>What this website provides</h2>
        <p>
          WeatherNow USA is a weather information website that helps visitors
          check current conditions and a short-range, three-day forecast for a
          selected group of cities in the United States. City forecast pages
          display temperature, apparent temperature, humidity, wind, current
          precipitation and daily forecast information when the data provider
          returns a complete response.
        </p>
        <p>
          The site currently provides dedicated forecast pages for twelve
          selected US cities. It is not a nationwide observation network and
          does not claim to provide a forecast for every town or street address.
        </p>

        <h2>Publisher and contact</h2>
        <p>
          WeatherNow USA is published by Akshuv Apps, an independent app and
          software publisher. For questions about this website, corrections,
          privacy requests or publisher enquiries, contact:
          {" "}<a href="mailto:patilakshxuv@gmail.com">patilakshxuv@gmail.com</a>.
        </p>
        <p>
          We aim to keep the website usable, identify its data sources and
          explain the limitations of forecast information. If you find a broken
          page or a display error, please include the page URL and a description
          of the issue in your message.
        </p>

        <h2>Weather data and update process</h2>
        <p>
          Weather data is retrieved from the Open-Meteo forecast service using
          the latitude and longitude assigned to each listed city. The site
          requests current conditions and daily forecast fields, then displays
          the returned values with their units and the provider's data timestamp.
          Successful forecast responses may be cached for up to thirty minutes
          to reduce repeated requests and improve page performance.
        </p>
        <p>
          Forecasts are generated from weather models and can differ from
          observations at a nearby weather station. Data availability, model
          updates and network conditions can affect what appears on a page.
          When a complete response is unavailable, the page explains that the
          forecast could not be loaded rather than inventing weather values.
        </p>
        <p>
          Read the <a href="https://open-meteo.com/">Open-Meteo website</a> for
          information about its data sources, documentation, attribution and
          terms of use.
        </p>

        <h2>Not an emergency alert provider</h2>
        <p>
          WeatherNow USA is not operated by the US government, the National
          Weather Service or NOAA. It does not issue official watches or
          warnings and must not be used as the sole source for emergency
          decisions. For official alerts and instructions, visit
          {" "}<a href="https://www.weather.gov/">weather.gov</a> and follow
          local emergency-management authorities.
        </p>

        <h2>Related app</h2>
        <p>
          The publisher also offers the Weather and Forecast Android app.
          App features and availability are described on its
          {" "}<a href="https://play.google.com/store/apps/details?id=com.akshaypatil.weatherandrainforecast">
            Google Play listing
          </a>.
        </p>

        <h2>Policies</h2>
        <p>
          Read our <a href="/privacy">Privacy Policy</a>,
          {" "}<a href="/cookies">Cookies and Advertising Policy</a> and
          {" "}<a href="/terms">Terms of Use</a> to understand website data
          handling, third-party services and the terms that apply to visitors.
        </p>
      </section>
    </main>
  );
}
