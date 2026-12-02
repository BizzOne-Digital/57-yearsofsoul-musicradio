import Image from "next/image";
import { ArrowUpRight, Mic2 } from "lucide-react";
import type { AdCampaign } from "@/data/ads";
import { cn } from "@/lib/utils";

/** Every ad is clearly labelled and opens the advertiser's site in a new tab. */
function SponsoredTag({ className }: { className?: string }) {
  return (
    <span className={cn("rounded-full border border-white/20 bg-rich/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted backdrop-blur", className)}>
      Sponsored
    </span>
  );
}

const linkProps = { target: "_blank", rel: "noopener noreferrer sponsored" } as const;

/** All-Access Partner — large homepage feature banner. */
export function AdHomepageBanner({ ad }: { ad: AdCampaign }) {
  return (
    <aside aria-label={`Sponsored: ${ad.advertiser}`} className="px-4 sm:px-6">
      <a
        href={ad.href}
        {...linkProps}
        className="group relative mx-auto grid max-w-7xl overflow-hidden rounded-[1.75rem] border border-gold/30 bg-gradient-to-r from-rich via-card to-burnt/20 md:grid-cols-[1fr_1.15fr]"
      >
        <div className="relative aspect-[6/5]">
          <Image src={ad.image} alt={`${ad.headline} — ${ad.advertiser} cover art`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <SponsoredTag className="absolute left-4 top-4" />
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="eyebrow">{ad.advertiser} presents</p>
          <h3 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">{ad.headline}</h3>
          <p className="mt-4 text-lg text-muted">{ad.tagline}</p>
          <span className="btn-primary mt-8 w-fit">
            {ad.ctaLabel} <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </a>
    </aside>
  );
}

/** Growth Campaign — compact sidebar / in-content banner. */
export function AdSidebar({ ad }: { ad: AdCampaign }) {
  return (
    <aside aria-label={`Sponsored: ${ad.advertiser}`} className="w-full max-w-xs">
      <a href={ad.href} {...linkProps} className="group card block overflow-hidden transition hover:border-gold/40">
        <div className="relative aspect-square">
          <Image src={ad.imageSquare} alt={`${ad.headline} — ${ad.advertiser} cover art`} fill sizes="320px" className="object-cover transition duration-700 group-hover:scale-105" />
          <SponsoredTag className="absolute left-3 top-3" />
        </div>
        <div className="p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-gold">{ad.advertiser}</p>
          <p className="mt-1 font-serif text-2xl font-bold">{ad.headline}</p>
          <p className="mt-2 text-sm text-muted">{ad.tagline}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-gold">
            {ad.ctaLabel} <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </a>
    </aside>
  );
}

/** Show Sponsor — "presented by" strip for a show or segment. */
export function AdShowSponsor({ ad, segment = "New Music Hour" }: { ad: AdCampaign; segment?: string }) {
  return (
    <aside aria-label={`${segment} sponsor: ${ad.advertiser}`}>
      <a
        href={ad.href}
        {...linkProps}
        className="group flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-gradient-to-r from-navy/50 to-card p-4 transition hover:border-gold/40 sm:flex-nowrap sm:p-5"
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20">
          <Mic2 className="h-6 w-6" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold uppercase tracking-widest text-muted">{segment} is presented by</span>
          <span className="block truncate font-serif text-xl font-bold">
            {ad.advertiser} <span className="text-gold">· {ad.headline}</span>
          </span>
        </span>
        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
          <Image src={ad.imageSquare} alt="" fill sizes="56px" className="object-cover" />
        </span>
        <SponsoredTag />
      </a>
    </aside>
  );
}

/** Starter Spot Pack — tile on the Station Partners page. */
export function AdPartnerTile({ ad }: { ad: AdCampaign }) {
  return (
    <a href={ad.href} {...linkProps} className="group card flex items-center gap-4 p-4 transition hover:border-gold/40">
      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
        <Image src={ad.imageSquare} alt={`${ad.advertiser} logo`} fill sizes="64px" className="object-cover" />
      </span>
      <span className="min-w-0">
        <span className="block font-bold text-cream">{ad.advertiser}</span>
        <span className="block truncate text-sm text-muted">{ad.headline}</span>
        <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-gold">
          Visit <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </span>
    </a>
  );
}
