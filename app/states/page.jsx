import Link from "next/link";
import { usStates, usTerritories, usFederalDistrict } from "../ui/states";
import { pageMetadata } from "../ui/seo";

export const metadata = pageMetadata({
  title: "US States & Territories Weather Directory",
  description: "Browse weather information by all 50 US states and the five inhabited US territories, with state capitals and available city forecasts.",
  path: "/states",
});

export default function StatesDirectoryPage() {
  return (
    <main className="result-main">
      <Link className="back-link" href="/">← WeatherNow USA</Link>
      <div className="eyebrow">UNITED STATES WEATHER DIRECTORY</div>
      <h1>Weather by US state and territory</h1>
      <p className="hero-copy">Browse all 50 states, the District of Columbia and the five inhabited US territories. Select a location to see its capital, relevant forecast links where available, and official weather information sources.</p>
      <section className="content-section">
        <h2>All 50 states</h2>
        <ul className="city-grid">
          {usStates.map((state) => <li key={state.slug}><Link href={`/states/${state.slug}`}>{state.name} ({state.code})</Link></li>)}
        </ul>
        <h2>District of Columbia</h2>\n        <ul className="city-grid"><li><Link href={`/states/${usFederalDistrict.slug}`}>{usFederalDistrict.name}</Link></li></ul>\n        <h2>US territories</h2>
        <ul className="city-grid">
          {usTerritories.map((place) => <li key={place.slug}><Link href={`/states/${place.slug}`}>{place.name}</Link></li>)}
        </ul>
      </section>
    </main>
  );
}
