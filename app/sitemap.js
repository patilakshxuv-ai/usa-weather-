const siteUrl = "https://weathernow-usa-vercel.vercel.app";

const cities = [
  "new-york",
  "los-angeles",
  "chicago",
  "houston",
  "miami",
  "dallas",
  "seattle",
  "boston",
  "phoenix",
  "san-francisco",
  "atlanta",
  "denver",
];

export default function sitemap() {
  const lastModified = new Date();
  const pages = [
    ["", 1],
    ["/privacy", 0.4],
    ["/cookies", 0.3],
    ["/terms", 0.3],
    ["/about", 0.5],
    ...cities.map((city) => [`/${city}`, 0.7]),
  ];

  return pages.map(([path, priority]) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: path ? "weekly" : "daily",
    priority,
  }));
}
