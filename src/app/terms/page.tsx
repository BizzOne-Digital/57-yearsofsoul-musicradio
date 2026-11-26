import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the 57 Years of Soul Music Radio website and live stream.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="November 2026">
      <p>By using this website and listening to our stream you agree to these terms.</p>
      <h2>Use of the stream</h2>
      <p>
        Our live stream is provided for personal listening. Recording, re-broadcasting or redistributing the stream or
        any music played on it is not permitted. Availability may occasionally be interrupted for maintenance or
        technical reasons.
      </p>
      <h2>Promotional and advertising services</h2>
      <p>
        Artist promotion and advertising services are agreed individually. Scope, pricing and any deliverables are
        confirmed in writing before payment. We do not guarantee specific audience sizes or results.
      </p>
      <h2>Payments</h2>
      <p>Where online payment is offered, it is processed by a third-party payment provider. Refunds, if any, are handled as agreed for the specific service.</p>
      <h2>Content and imagery</h2>
      <p>Photographs on this site are used for illustration and do not depict station staff, performers or affiliated artists unless stated.</p>
      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
