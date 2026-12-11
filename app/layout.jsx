import "./globals.css";
import Script from "next/script";
import Header from "./ui/header";
import Footer from "./ui/footer";

export const metadata = {
  metadataBase: new URL("https://weathernow-usa-vercel.vercel.app"),
  title: {
    default: "WeatherNow USA | Local Weather & 3-Day Forecast",
    template: "%s | WeatherNow USA",
  },
  description:
    "Check local weather conditions and a 3-day forecast for cities across the United States.",
  robots: { index: true, follow: true },
  verification: {
    google: "SdkcGnZ0TJqAQD-XSaxdFHs3NhHoQCtlBqXM9RdpTBs",
  },
  other: {
    "google-adsense-account": "ca-pub-7950440884088062",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body>
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7950440884088062"
          strategy="beforeInteractive"
          crossOrigin="anonymous"
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
