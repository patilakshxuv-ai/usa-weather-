import { PolicyContent } from "../ui/policy-content";
import { pageMetadata } from "../ui/seo";

export const metadata = pageMetadata({
  title: "Cookies & Advertising Policy",
  description:
    "How WeatherNow USA and its advertising partners use cookies and how to manage ad personalization.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <PolicyContent title="Cookies & Advertising Policy">
      <p>
        Cookies are small files stored by your browser. Similar technologies
        include pixels, local storage, and tags. They can support basic site
        operations, measure traffic, protect services, and deliver or measure
        advertising.
      </p>

      <h2>Advertising cookies</h2>
      <p>
        This website is configured with Google AdSense ad units. If an ad is
        served, Google and other vendors may use cookies or similar
        technologies to serve, personalize, limit, and measure ads. These
        technologies may use information about this and other websites you
        visit. Personalized advertising is used only where allowed and subject
        to any consent required by law. Third-party vendors’ use of information
        is governed by their own privacy policies.
      </p>
      <p>
        Manage Google ad personalization in{" "}
        <a href="https://myadcenter.google.com/" rel="noreferrer">
          My Ad Center
        </a>
        . See{" "}
        <a href="https://policies.google.com/technologies/ads" rel="noreferrer">
          How Google uses information from sites or apps that use its services
        </a>{" "}
        and use{" "}
        <a href="https://optout.aboutads.info/" rel="noreferrer">
          YourAdChoices
        </a>{" "}
        for additional interest-based advertising controls.
      </p>

      <h2>Consent in the EEA, UK, and Switzerland</h2>
      <p>
        Google requires publishers to use a Google-certified consent
        management platform for ads shown in the European Economic Area, United
        Kingdom, and Switzerland where applicable. The publisher must configure
        the required consent controls in AdSense before serving ads that
        require consent in those regions. This policy page is a disclosure, not
        a consent mechanism. Essential technologies needed to provide or secure
        the service may still operate.
      </p>

      <h2>Managing cookies</h2>
      <p>
        Most browsers let you block, delete, or limit cookies in their privacy
        settings. If you block all cookies, some website features may not work
        as expected. Browser-level controls do not necessarily remove
        information already held by an advertising provider; use that
        provider’s privacy and advertising controls as well.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about cookies or advertising on this website, email{" "}
        <a href="mailto:patilakshxuv@gmail.com">patilakshxuv@gmail.com</a>.
        More information about personal information is available in our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
    </PolicyContent>
  );
}
