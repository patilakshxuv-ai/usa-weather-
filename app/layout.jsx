import "./globals.css";
import Script from "next/script";
import Header from "./ui/header";
import Footer from "./ui/footer";
import ScrollControls from "./ui/scroll-controls";

export const metadata = {
  metadataBase: new URL("https://weathernow-usa-vercel.vercel.app"),
  title: {
    default: "WeatherNow USA | Local Weather & 3-Day Forecast",
    template: "%s | WeatherNow USA",
  },
  description:
    "Check live weather conditions and a 3-day forecast for popular cities across the United States.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: "WeatherNow USA | Local Weather & 3-Day Forecast",
    description:
      "Check live weather conditions and a 3-day forecast for popular cities across the United States.",
    url: "/",
    siteName: "WeatherNow USA",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "WeatherNow USA | Local Weather & 3-Day Forecast",
    description:
      "Check live weather conditions and a 3-day forecast for popular cities across the United States.",
  },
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
        <Script id="google-tag-manager-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MB32HMJP"
          strategy="beforeInteractive"
        />
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7950440884088062"
          strategy="beforeInteractive"
          crossOrigin="anonymous"
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MB32HMJP"
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header />
        {children}
        <Footer />
        <ScrollControls />
      </body>
    </html>
  );
}
