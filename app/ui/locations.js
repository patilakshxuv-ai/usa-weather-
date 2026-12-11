export const popularCities = [
  {
    slug: "new-york",
    name: "New York",
    region: "New York",
    latitude: 40.7128,
    longitude: -74.006,
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    region: "California",
    latitude: 34.0522,
    longitude: -118.2437,
  },
  {
    slug: "chicago",
    name: "Chicago",
    region: "Illinois",
    latitude: 41.8781,
    longitude: -87.6298,
  },
  {
    slug: "houston",
    name: "Houston",
    region: "Texas",
    latitude: 29.7604,
    longitude: -95.3698,
  },
  {
    slug: "miami",
    name: "Miami",
    region: "Florida",
    latitude: 25.7617,
    longitude: -80.1918,
  },
  {
    slug: "dallas",
    name: "Dallas",
    region: "Texas",
    latitude: 32.7767,
    longitude: -96.797,
  },
  {
    slug: "seattle",
    name: "Seattle",
    region: "Washington",
    latitude: 47.6062,
    longitude: -122.3321,
  },
  {
    slug: "boston",
    name: "Boston",
    region: "Massachusetts",
    latitude: 42.3601,
    longitude: -71.0589,
  },
  {
    slug: "phoenix",
    name: "Phoenix",
    region: "Arizona",
    latitude: 33.4484,
    longitude: -112.074,
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    region: "California",
    latitude: 37.7749,
    longitude: -122.4194,
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    region: "Georgia",
    latitude: 33.749,
    longitude: -84.388,
  },
  {
    slug: "denver",
    name: "Denver",
    region: "Colorado",
    latitude: 39.7392,
    longitude: -104.9903,
  },
].map((city) => ({
  ...city,
  country: "United States",
  label: `${city.name}, ${city.region}, United States`,
}));

export function findPopularCityByName(name) {
  const query = name.trim().toLocaleLowerCase();
  return popularCities.find(
    (city) =>
      city.name.toLocaleLowerCase() === query ||
      `${city.name}, ${city.region}`.toLocaleLowerCase() === query,
  );
}
