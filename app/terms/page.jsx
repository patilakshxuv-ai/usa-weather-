import { PolicyContent } from "../ui/policy-content";
import { pageMetadata } from "../ui/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms governing use of WeatherNow USA.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PolicyContent title="Terms of Use">
      <p>
        By using WeatherNow USA, you agree to these terms. If you do not agree,
        please do not use the website.
      </p>
      <h2>Weather information</h2>
      <p>
        Weather results and forecasts are provided by Open-Meteo and are
        estimates that can change. They are provided for general information
        only and are not official emergency guidance. For warnings, watches,
        and safety decisions, consult the National Weather Service or the
        relevant local authority.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Do not misuse the website, interfere with its operation, attempt
        unauthorized access, or use it in a way that violates applicable law.
      </p>
      <h2>Third-party services</h2>
      <p>
        The website may link to third-party services, including Google Play,
        weather data providers, and advertising providers. Those services are
        governed by their own terms and policies. We are not responsible for
        their content or availability.
      </p>
      <h2>Availability and liability</h2>
      <p>
        The website is provided on an “as is” and “as available” basis. To the
        extent permitted by law, we make no warranties about uninterrupted
        service or the accuracy and completeness of weather information and
        disclaim liability for losses arising from reliance on it.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href="mailto:patilakshxuv@gmail.com">patilakshxuv@gmail.com</a>.
      </p>
    </PolicyContent>
  );
}
