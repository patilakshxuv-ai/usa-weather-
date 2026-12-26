import { popularCities } from "./ui/locations";
import { usStates, usTerritories, usFederalDistrict } from "./ui/states";

const siteUrl = "https://weathernow-usa-vercel.vercel.app";

export default function sitemap() {
  const pages = [
    ["", 1],
    ["/states", 0.8],
    ["/weather-guides", 0.8],
    ["/about", 0.6],
    ["/privacy", 0.3],
    ["/cookies", 0.3],
    ["/terms", 0.3],
    ...popularCities.map(({ slug }) => [`/${slug}`, 0.7]),
    ...[...usStates, usFederalDistrict, ...usTerritories].map(({ slug }) => [`/states/${slug}`, 0.65]),
  ];

  return pages.map(([path, priority]) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path ? "weekly" : "daily",
    priority,
  }));
}
