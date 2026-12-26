const appUrl =
  "https://play.google.com/store/apps/details?id=com.akshaypatil.weatherandrainforecast";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>WeatherNow USA</strong>
        <p>Local weather information and 3-day forecasts.</p>
        <a href={appUrl} target="_blank" rel="noreferrer">
          Get Weather and Forecast on Google Play ↗
        </a>
      </div>
      <div className="footer-links">
        <a href="/privacy">Privacy</a>
        <a href="/cookies">Cookies &amp; Ads</a>
        <a href="/terms">Terms</a>
        <a href="/weather-guides">Weather Guide</a>
        <a href="/about">About</a>
        <a href="mailto:patilakshxuv@gmail.com">Contact</a>
      </div>
      <small>
        Weather information is provided by Open-Meteo. Forecasts can change.
        Always follow official local weather alerts for safety-critical
        decisions.
      </small>
    </footer>
  );
}
