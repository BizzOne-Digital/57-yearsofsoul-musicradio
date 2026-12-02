/**
 * Advertising campaigns. Each placement maps to a rate-card package:
 *   partner-listing  → Starter Spot Pack   (Station Partners page)
 *   sidebar          → Growth Campaign     (compact banner beside content)
 *   show-sponsor     → Show Sponsor        ("Presented by" strip)
 *   homepage-banner  → All-Access Partner  (large homepage feature)
 *
 * `live: true` renders the campaign on the public site. While false, it only
 * appears on the private /ad-preview page used to show clients the formats.
 */
export type AdPlacement = "partner-listing" | "sidebar" | "show-sponsor" | "homepage-banner";

export type AdCampaign = {
  id: string;
  advertiser: string;
  headline: string;
  tagline: string;
  image: string;
  imageSquare: string;
  href: string;
  ctaLabel: string;
  placements: AdPlacement[];
  live: boolean;
};

export const adCampaigns: AdCampaign[] = [
  {
    id: "box7-christmas-is-near",
    advertiser: "Cheektowaga Music",
    headline: "Christmas Is Near",
    tagline: "The new holiday track from Box 7 — out now on Cheektowaga Records.",
    image: "/images/ads/box7-christmas-is-near.webp",
    imageSquare: "/images/ads/box7-christmas-is-near-square.webp",
    href: "https://cheektowagarecords.bandcamp.com/track/christmas-is-near",
    ctaLabel: "Listen on Bandcamp",
    placements: ["partner-listing", "sidebar", "show-sponsor", "homepage-banner"],
    live: false,
  },
];

export const liveAdsFor = (placement: AdPlacement) =>
  adCampaigns.filter((c) => c.live && c.placements.includes(placement));
