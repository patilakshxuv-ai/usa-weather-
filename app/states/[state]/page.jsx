import { notFound } from "next/navigation";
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
  return {
    ...pageMetadata({
      title: `${place.name} Weather Information`,
      description: `General official weather-resource links for ${place.name}. WeatherNow USA does not currently publish detailed local forecasts for every state or territory.`,
      path: `/states/${slug}`,
    }),
    robots: { index: false, follow: true },
  };
}

export default async function StateWeatherPage({ params }) {
  const { state: slug } = await params;
  const place = findPlace(slug);
  if (!place) notFound();

  const officialUrl = slug === "puerto-rico"
    ? "https://www.weather.gov/sju/"
    : slug === "guam"
      ? "https://www.weather.gov/gum/"
      : "https://www.weather.gov/";

  return (
    <main className="result-main">
      <a className="back-link" href="/">← WeatherNow USA</a>
      <div className="eyebrow">OFFICIAL WEATHER RESOURCES</div>
      <h1>{place.name} weather resources</h1>
      <section className="content-section">
        <h2>Where to find local forecasts and alerts</h2>
        <p>
          Weather conditions can vary considerably across {place.name}.
          WeatherNow USA does not currently provide a dedicated, data-backed
          forecast for every location in this area, so we do not present a
          generic state-wide summary as a local forecast.
        </p>
        <p>
          For current local forecasts, watches, warnings and preparedness
          information, use the official
          {" "}<a href={officialUrl} target="_blank" rel="noopener noreferrer">National Weather Service resource</a>.
          Always follow local emergency-management instructions during
          hazardous weather.
        </p>
        <p>
          <a href="/">Return to WeatherNow USA</a> to see the cities currently
          covered by our detailed forecast pages.
        </p>
      </section>
    </main>
  );
}
