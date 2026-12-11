import "./globals.css";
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
