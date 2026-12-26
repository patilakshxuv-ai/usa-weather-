import { popularCities } from "./ui/locations";

const siteUrl = "https://weathernow-usa-vercel.vercel.app";

export default function sitemap() {
  const pages = [
    ["", 1],
    ["/weather-guides", 0.9],
    ["/about", 0.7],
    ["/privacy", 0.3],
    ["/cookies", 0.3],
    ["/terms", 0.3],
    ...popularCities.map(({ slug }) => [`/${slug}`, 0.8]),
  ];

  return pages.map(([path, priority]) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path ? "weekly" : "daily",
    priority,
  }));
}
