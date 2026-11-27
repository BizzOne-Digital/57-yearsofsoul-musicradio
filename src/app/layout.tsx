import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { radioConfig } from "@/config/radio";
import { RadioPlayerProvider } from "@/components/radio/RadioPlayerProvider";
import { PersistentRadioPlayer } from "@/components/radio/PersistentRadioPlayer";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Soul, R&B & Neo-Soul Live 24/7`,
    template: `%s | ${siteConfig.shortName} — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  keywords: ["soul music radio", "online radio", "classic soul", "R&B radio", "neo-soul", "internet radio", "Soul 57"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#050911",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      alternateName: siteConfig.shortName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/logo.png`,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      sameAs: Object.values(siteConfig.social).filter(Boolean),
    },
    {
      "@type": "RadioStation",
      "@id": `${siteConfig.url}/#radiostation`,
      name: siteConfig.name,
      alternateName: siteConfig.shortName,
      url: siteConfig.url,
      description: siteConfig.description,
      image: `${siteConfig.url}${siteConfig.ogImage}`,
      parentOrganization: { "@id": `${siteConfig.url}/#organization` },
      openingHours: "Mo-Su 00:00-23:59",
      genre: ["Soul", "R&B", "Neo-Soul"],
      broadcastDisplayName: radioConfig.shortName,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <RadioPlayerProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <PersistentRadioPlayer />
        </RadioPlayerProvider>
      </body>
    </html>
  );
}
