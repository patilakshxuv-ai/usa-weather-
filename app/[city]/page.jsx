import WeatherSearch from "../ui/weather-search";
import AdUnit from "../ui/ad-unit";

const cities = [
  ["new-york", "New York"],
  ["los-angeles", "Los Angeles"],
  ["chicago", "Chicago"],
  ["houston", "Houston"],
  ["miami", "Miami"],
  ["dallas", "Dallas"],
  ["seattle", "Seattle"],
  ["boston", "Boston"],
  ["phoenix", "Phoenix"],
  ["san-francisco", "San Francisco"],
  ["atlanta", "Atlanta"],
  ["denver", "Denver"],
];

export function generateStaticParams() {
  return cities.map(([city]) => ({ city }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const name =
    cities.find(([slug]) => slug === city)?.[1] ||
    city.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return {
    title: `${name} Weather Forecast & Local Conditions`,
    description: `Check current weather conditions and a 3-day forecast for ${name}.`,
  };
}

export default async function CityPage({ params }) {
  const { city } = await params;
  const name =
    cities.find(([slug]) => slug === city)?.[1] ||
    city.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <main className="result-main">
      <a className="back-link" href="/#cities">
        ← All US cities
      </a>
      <div className="eyebrow">CITY WEATHER FORECAST</div>
      <h1>{name} Weather Forecast</h1>
      <WeatherSearch initialCity={name} />
      <div className="ad-wrap" aria-label="Advertisement">
        <AdUnit
          layout="in-article"
          format="fluid"
          slot="7697748881"
          textAlign="center"
        />
      </div>
      <p className="disclaimer">
        Forecasts are estimates and may change. For official alerts and
        emergency information, consult the National Weather Service.
      </p>
    </main>
  );
}
