import WeatherSearch from "../ui/weather-search";
import AdUnit from "../ui/ad-unit";
import { popularCities } from "../ui/locations";
import { pageMetadata } from "../ui/seo";

export function generateStaticParams() {
  return popularCities.map(({ slug }) => ({ city: slug }));
}

function cityBySlug(slug) {
  return popularCities.find((city) => city.slug === slug);
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const name =
    cityBySlug(city)?.name ||
    city.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return pageMetadata({
    title: `${name} Weather Forecast & Local Conditions`,
    description: `Check current weather conditions and a 3-day forecast for ${name}, United States.`,
    path: `/${city}`,
  });
}

export default async function CityPage({ params }) {
  const { city } = await params;
  const selectedCity = cityBySlug(city);
  const name =
    selectedCity?.name ||
    city.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <main className="result-main">
      <a className="back-link" href="/#cities">
        ← All US cities
      </a>
      <div className="eyebrow">CITY WEATHER FORECAST</div>
      <h1>{name} Weather Forecast</h1>
      <WeatherSearch initialCity={name} initialLocation={selectedCity} />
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
