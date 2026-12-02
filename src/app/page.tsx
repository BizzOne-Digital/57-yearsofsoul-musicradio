import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { StationHighlights } from "@/components/home/StationHighlights";
import { MusicEraCarousel } from "@/components/home/MusicEraCarousel";
import { RotationCarousel } from "@/components/home/RotationCarousel";
import { PromoVideo } from "@/components/home/PromoVideo";
import { AdHomepageBanner } from "@/components/ads/AdFormats";
import { liveAdsFor } from "@/data/ads";
import { LiveRadioSection } from "@/components/home/LiveRadioSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { PromoBanner } from "@/components/home/PromoBanner";
import { CommunitySection } from "@/components/home/CommunitySection";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StationHighlights />
      <RotationCarousel />
      <MusicEraCarousel />
      <LiveRadioSection />
      <PromoVideo />
      <AboutPreview />
      <ServicesPreview />
      {liveAdsFor("homepage-banner").slice(0, 1).map((ad) => (
        <div key={ad.id} className="py-10">
          <AdHomepageBanner ad={ad} />
        </div>
      ))}
      <PromoBanner
        id="artist-promo"
        image="/images/artist-promotion-banner.webp"
        alt="Soul artist recording vocals in a studio with golden lighting"
        eyebrow="For Emerging Artists"
        title={
          <>
            Your Music Deserves <span className="italic text-gold">to Be Heard.</span>
          </>
        }
        text="Connect your sound with passionate soul music listeners. We support emerging artists and provide opportunities to share their music with a wider audience."
        cta="Promote Your Music"
        href="/contact?inquiry=artist"
      />
      <PromoBanner
        id="brand-promo"
        align="right"
        image="/images/brand-promotion-banner.webp"
        alt="Premium media production studio with cameras and broadcast equipment"
        eyebrow="For Brands & Businesses"
        title={
          <>
            Amplify Your Brand. <span className="italic text-gold">Reach New Audiences.</span>
          </>
        }
        text="Put your business in front of soul music lovers. We offer audio and visual promotional opportunities for consumer brands and businesses — talk to us about what fits your goals."
        cta="Advertise With Us"
        href="/contact?inquiry=advertising"
      />
      <CommunitySection />
      <CtaBand
        title={
          <>
            Great Music <span className="italic text-gold">Never Goes Out of Style.</span>
          </>
        }
        text="Rediscover the classics, experience new voices, and stay connected to the timeless sound of soul."
      />
    </>
  );
}
