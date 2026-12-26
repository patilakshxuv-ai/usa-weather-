const appUrl =
  "https://play.google.com/store/apps/details?id=com.akshaypatil.weatherandrainforecast";

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/">
        ☀️ WeatherNow <span>USA</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="/#cities">US Cities</a>
        <a href="/states">All States</a>
        <a href="/weather-guides">Weather Guide</a>
        <a href="/about">About</a>
        <a href={appUrl} target="_blank" rel="noopener noreferrer">
          Android App ↗
        </a>
      </nav>
    </header>
  );
}
