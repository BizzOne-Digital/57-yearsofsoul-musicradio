import type { Metadata } from "next";
import Link from "next/link";
import { adCampaigns } from "@/data/ads";
import { rateCard, rateCardCurrency } from "@/data/rate-card";
import { AdHomepageBanner, AdPartnerTile, AdShowSponsor, AdSidebar } from "@/components/ads/AdFormats";
import { NowPlayingText, PlayPauseButton, StatusBadge } from "@/components/radio/RadioControls";

export const metadata: Metadata = {
  title: "Advertising Formats Preview",
  robots: { index: false, follow: false },
};

const tier = (id: string) => rateCard.find((t) => t.id === id)!;

function FormatHeader({ step, title, tierId, where }: { step: string; title: string; tierId: string; where: string }) {
  const t = tier(tierId);
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
      <div>
        <p className="font-sans text-xs font-extrabold uppercase tracking-[0.25em] text-orange">Format {step}</p>
        <h2 className="mt-1 font-serif text-3xl font-bold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{where}</p>
      </div>
      <p className="rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm font-bold">
        {t.name} · {t.rate} {rateCardCurrency}/mo
      </p>
    </div>
  );
}

export default function AdPreviewPage() {
  const ad = adCampaigns[0];
  return (
    <div className="px-4 py-16 sm:px-6 sm:py-24">
      <header className="mx-auto max-w-4xl text-center">
        <p className="eyebrow">Private preview · not indexed</p>
        <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">How Ads Look on Soul 57</h1>
        <p className="mt-4 text-lg text-muted">
          Sample campaign: <strong className="text-cream">“{ad.headline}” by Box 7</strong> from {ad.advertiser}. Each
          format below matches a package on the{" "}
          <Link href="/services#rates" className="font-bold text-gold hover:underline">
            rate card
          </Link>
          . Every ad is labelled “Sponsored” and links to the advertiser.
        </p>
      </header>

      <div className="mx-auto mt-16 max-w-7xl space-y-24">
        <section>
          <div className="mx-auto max-w-7xl px-0 sm:px-0">
            <FormatHeader step="1" title="Homepage Feature Banner" tierId="all-access" where="Full-width feature between homepage sections." />
          </div>
          <div className="-mx-4 sm:-mx-6">
            <AdHomepageBanner ad={ad} />
          </div>
        </section>

        <section>
          <FormatHeader step="2" title="Sidebar Banner" tierId="growth" where="Compact card beside page content, e.g. next to the live player." />
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
            <div className="card p-6 sm:p-8" aria-hidden>
              <div className="flex items-center gap-3">
                <StatusBadge />
                <span className="text-xs font-bold uppercase tracking-widest text-muted">Example page content</span>
              </div>
              <p className="mt-3 font-serif text-2xl font-bold">57 Years of Soul Music Radio</p>
              <NowPlayingText className="mt-1" />
              <div className="mt-6 flex items-center gap-4">
                <PlayPauseButton />
                <div className="h-2 flex-1 rounded-full bg-white/10" />
              </div>
              <div className="mt-8 space-y-3">
                <div className="h-3 w-11/12 rounded bg-white/10" />
                <div className="h-3 w-10/12 rounded bg-white/10" />
                <div className="h-3 w-8/12 rounded bg-white/10" />
              </div>
            </div>
            <AdSidebar ad={ad} />
          </div>
        </section>

        <section>
          <FormatHeader step="3" title="“Presented By” Show Sponsorship" tierId="sponsor" where="Strip on a show or segment page and the live player area." />
          <AdShowSponsor ad={ad} segment="New Music Hour" />
        </section>

        <section>
          <FormatHeader step="4" title="Station Partners Listing" tierId="starter" where="Tile on a future Station Partners page alongside other advertisers." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AdPartnerTile ad={ad} />
            {["Your Business Here", "Your Business Here"].map((t, i) => (
              <div key={i} className="grid place-items-center rounded-[1.25rem] border border-dashed border-white/15 p-6 text-sm text-muted">
                {t}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
