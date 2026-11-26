import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How 57 Years of Soul Music Radio handles information collected through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="November 2026">
      <p>
        This policy explains how {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) handles information when you visit
        this website, listen to our stream, or contact us.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you choose to send through our contact form or by email/phone (such as your name, email address, phone number and message).</li>
        <li>Standard technical data processed by our hosting and streaming providers to deliver the website and audio stream (such as IP address and browser type).</li>
        <li>Your player volume preference, stored only in your own browser.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use contact details only to respond to your inquiry. We do not store contact form submissions in a database on this website and we do not sell personal information.</p>
      <h2>Third-party services</h2>
      <ul>
        <li>Our live stream and Now Playing information are delivered by our broadcast hosting provider.</li>
        <li>If online payments are offered, they are processed by our payment provider on its secure hosted checkout; we never receive your full card details.</li>
        <li>Contact form messages are delivered by email through our email service provider.</li>
      </ul>
      <h2>Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
