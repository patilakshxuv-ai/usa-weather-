import { pageMetadata } from "../ui/seo";

export const metadata = pageMetadata({
  title: "About WeatherNow USA",
  description:
    "WeatherNow USA helps you check local conditions and short-range forecasts for cities across the United States.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="result-main">
      <a className="back-link" href="/">
        ← WeatherNow USA
      </a>
      <div className="eyebrow">ABOUT WEATHERNow USA</div>
      <h1>Local weather, made simple.</h1>
      <p>
        WeatherNow USA helps people check current conditions and a three-day
        forecast for cities across the United States. Weather information is
        provided by Open-Meteo.
      </p>
      <p>
        For weather on the go, get the{" "}
        <a href="https://play.google.com/store/apps/details?id=com.akshaypatil.weatherandrainforecast">
          Weather and Forecast Android app
        </a>
        .
      </p>
      <p>
        Questions? Email{" "}
        <a href="mailto:patilakshxuv@gmail.com">patilakshxuv@gmail.com</a>.
      </p>
    </main>
  );
}
