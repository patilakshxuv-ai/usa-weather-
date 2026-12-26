import { pageMetadata } from "../ui/seo";

export const metadata = {
  ...pageMetadata({
    title: "US States & Territories Weather Directory",
    description: "WeatherNow USA currently publishes detailed forecast pages for selected US cities. Use the city directory for available forecasts.",
    path: "/states",
  }),
  robots: { index: false, follow: true },
};

export default function StatesDirectoryPage() {
  return (
    <main className="result-main">
      <a className="back-link" href="/">← WeatherNow USA</a>
      <div className="eyebrow">WEATHER COVERAGE</div>
      <h1>Weather forecast coverage</h1>
      <section className="content-section">
        <h2>Currently available city forecasts</h2>
        <p>
          WeatherNow USA provides detailed, data-backed three-day forecast
          pages for a selected group of US cities. We do not currently publish
          complete forecast coverage for every state, territory, town or
          community. Choose one of the available city forecasts to see the
          latest returned weather information.
        </p>
        <p>
          For an exact location not listed here, use the National Weather
          Service forecast tools at <a href="https://www.weather.gov/" target="_blank" rel="noopener noreferrer">weather.gov</a>.
        </p>
      </section>
    </main>
  );
}
