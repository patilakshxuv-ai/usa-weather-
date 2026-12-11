export function PolicyContent({ title, children }) {
  return (
    <main className="result-main">
      <a className="back-link" href="/">
        ← WeatherNow USA
      </a>
      <h1>{title}</h1>
      <p className="updated">Last updated: December 11, 2026</p>
      {children}
    </main>
  );
}
