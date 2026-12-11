export function pageMetadata({ title, description, path }) {
  const brandedTitle = `${title} | WeatherNow USA`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: brandedTitle,
      description,
      url: path,
      siteName: "WeatherNow USA",
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: brandedTitle,
      description,
    },
  };
}
