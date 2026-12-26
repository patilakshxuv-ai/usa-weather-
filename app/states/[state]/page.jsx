import Link from "next/link";
import { notFound } from "next/navigation";
import { popularCities } from "../../ui/locations";
import { usStates, usTerritories, usFederalDistrict } from "../../ui/states";
import { pageMetadata } from "../../ui/seo";

const places = [...usStates, usFederalDistrict, ...usTerritories];

export function generateStaticParams() {
  return places.map(({ slug }) => ({ state: slug }));
}

function findPlace(slug) {
  return places.find((place) => place.slug === slug);
}

export async function generateMetadata({ params }) {
  const { state: slug } = await params;
  const place = findPlace(slug);
  if (!place) return {};
  return pageMetadata({
    title: `${place.name} Weather Information & Forecast Resources`,
    description: `Weather information for ${place.name}. Find its capital, available city forecasts and official National Weather Service resources.`,
    path: `/states/${slug}`,
  });
}

export default async function StateWeatherPage({ params }) {
  const { state: slug } = await params;
  const place = findPlace(slug);
  if (!place) notFound();
  const cities = popularCities.filter((city) => city.region === place.name);
  const isTerritory = usTerritories.some((item) => item.slug === slug);
  const officialUrl = isTerritory && slug === "puerto-rico"
    ? "https://www.weather.gov/sju/"
    : isTerritory && slug === "guam"
      ? "https://www.weather.gov/gum/"
      : "https://www.weather.gov/";
  return (
    <main className="result-main">
      <Link className="back-link" href="/states">← All states & territories</Link>
      <div className="eyebrow">WEATHER INFORMATION · {place.name.toUpperCase()}</div>
      <h1>{place.name} Weather</h1>
      <p className="hero-copy">Explore weather information for {place.name}. The state or territory capital is {place.capital}. Forecast conditions can vary significantly across the area, so use a forecast for the specific city or location you plan to visit.</p>
      <section className="content-section">
        <h2>{place.name} location details</h2>
        <p>Capital: {place.capital}{place.code ? ` · State abbreviation: ${place.code}` : ""}.</p>
        {cities.length > 0 ? <>
          <h2>Available city forecasts</h2>
          <ul>{cities.map((city) => <li key={city.slug}><Link href={`/${city.slug}`}>{city.name}, {city.region} weather and 3-day forecast</Link></li>)}</ul>
        </> : <p>Dedicated city forecast pages for this location are not currently listed on WeatherNow USA. Check an official local forecast for the exact place you need.</p>}
        <h2>Official weather information</h2>
        <p>For government watches, warnings and local forecast discussions, visit the <a href={officialUrl} target="_blank" rel="noopener noreferrer">National Weather Service</a>. WeatherNow USA is an independent information website and does not issue official alerts.</p>
        <p>Forecasts are estimates and may change as new observations and weather-model updates become available. For emergency decisions, follow official local authorities.</p>
      </section>
    </main>
  );
}
