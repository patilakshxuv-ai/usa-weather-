import { PolicyContent } from "../ui/policy-content";
import { pageMetadata } from "../ui/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how WeatherNow USA handles information, cookies, analytics, and advertising, including Google AdSense.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PolicyContent title="Privacy Policy">
      <p>
        WeatherNow USA provides local weather information and links to the
        Weather and Forecast Android app. This policy explains what information
        may be processed when you use this website and the choices available to
        you.
      </p>

      <h2>Information we process</h2>
      <p>
        When you search for a place, the city name you enter and its location
        coordinates are sent to Open-Meteo to find and return weather
        information. Do not enter sensitive personal information in the search
        box. We do not require you to create an account or provide payment
        details to use this website.
      </p>
      <p>
        Our hosting, security, analytics, and advertising providers may
        automatically receive technical information such as your IP address,
        browser and device type, pages viewed, approximate region, and request
        logs. The information collected depends on which services are enabled
        and your browser settings.
      </p>

      <h2>Cookies, analytics, and advertising</h2>
      <p>
        This website is configured with Google AdSense ad units. If an ad is
        served, Google or another advertising provider may use cookies, web
        beacons, IP addresses, or similar technologies to select and measure
        ads, including personalized ads where permitted and where you have
        given any consent required by law. Ad delivery depends on account
        approval and availability.
      </p>
      <p>
        Google’s use of advertising cookies is subject to Google’s own policies.
        You can review or change Google ad personalization choices in{" "}
        <a href="https://myadcenter.google.com/" rel="noreferrer">
          My Ad Center
        </a>{" "}
        and learn about Google’s advertising practices in its{" "}
        <a href="https://policies.google.com/technologies/ads" rel="noreferrer">
          advertising technologies disclosure
        </a>
        . You can also manage interest-based advertising through{" "}
        <a href="https://optout.aboutads.info/" rel="noreferrer">
          YourAdChoices
        </a>
        . Blocking cookies in your browser may affect site features and ad
        choices.
      </p>
      <p>
        Google requires publishers to use a Google-certified consent
        management platform for ads shown to visitors in the EEA, UK, and
        Switzerland where applicable. The publisher must configure the
        required consent controls in AdSense before serving ads that require
        consent in those regions. This policy page is a disclosure, not a
        consent mechanism. See the separate{" "}
        <a href="/cookies">Cookies &amp; Advertising Policy</a> for more detail.
      </p>

      <h2>How information is used and shared</h2>
      <p>
        Information may be used to provide weather results, operate and protect
        the website, understand usage, diagnose errors, and support advertising
        where enabled. We share information with service providers only as
        needed for these purposes, or when required by law. Open-Meteo, Google,
        the hosting provider, and other third parties process information under
        their own privacy terms; we do not control their independent practices.
      </p>

      <h2>Retention and security</h2>
      <p>
        Service providers retain technical logs according to their own
        schedules. We do not keep a user account profile on this website.
        Reasonable safeguards are used to protect information, but no internet
        transmission or storage method can be guaranteed completely secure.
      </p>

      <h2>Your privacy choices and rights</h2>
      <p>
        Depending on where you live, privacy laws may give you rights to
        request access, correction, deletion, portability, or to object to or
        restrict certain processing. You may also have the right to opt out of
        targeted advertising or certain sharing. Contact us to submit a
        request; we may need to verify it and will respond as required by
        applicable law. You can also adjust browser cookie settings and Google
        ad preferences using the links above.
      </p>

      <h2>Children’s privacy</h2>
      <p>
        This website is not directed to children under 13, and we do not
        knowingly collect personal information from children under 13. Contact
        us if you believe a child has provided personal information so we can
        review and address the request.
      </p>

      <h2>Third-party websites and app</h2>
      <p>
        Links to Google Play, Open-Meteo, and other services take you to
        third-party websites or apps. Their privacy policies and terms apply
        there. Review those policies before providing information.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We may update this policy as the website or applicable requirements
        change. The updated date above indicates when the latest version was
        published. Questions or privacy requests can be sent to{" "}
        <a href="mailto:patilakshxuv@gmail.com">patilakshxuv@gmail.com</a>.
      </p>
    </PolicyContent>
  );
}
