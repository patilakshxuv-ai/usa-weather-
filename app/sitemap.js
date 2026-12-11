import { popularCities } from "./ui/locations";

const siteUrl = "https://weathernow-usa-vercel.vercel.app";

export default function sitemap() {
  const lastModified = new Date();
  const pages = [
    ["", 1],
    ["/privacy", 0.4],
    ["/cookies", 0.3],
    ["/terms", 0.3],
    ["/about", 0.5],
    ...popularCities.map(({ slug }) => [`/${slug}`, 0.7]),
  ];

  return pages.map(([path, priority]) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: path ? "weekly" : "daily",
    priority,
  }));
}
