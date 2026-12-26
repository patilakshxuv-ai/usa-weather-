import { popularCities } from "./ui/locations";

const siteUrl = "https://weathernow-usa-vercel.vercel.app";

export default function sitemap() {
  const pages = [
    ["", 1],
    ["/weather-guides", 0.8],
    ["/about", 0.6],
    ["/privacy", 0.3],
    ["/cookies", 0.3],
    ["/terms", 0.3],
    ...popularCities.map(({ slug }) => [`/${slug}`, 0.7]),
  ];

  return pages.map(([path, priority]) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path ? "weekly" : "daily",
    priority,
  }));
}
