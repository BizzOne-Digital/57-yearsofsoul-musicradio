import Image from "next/image";
import { coverAlt, rotationCovers } from "@/data/rotation";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * "In Rotation" — a continuously scrolling strip of real album artwork.
 * Pure CSS marquee (no JS); pauses on hover/focus and stops for reduced motion.
 */
export function RotationCarousel() {
  const loop = [...rotationCovers, ...rotationCovers];
  return (
    <section aria-labelledby="rotation-heading" className="relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div id="rotation-heading">
          <SectionHeading
            eyebrow="In Rotation"
            title={
              <>
                From The Supremes <span className="italic text-gold">to the Unknown.</span>
              </>
            }
            intro="Mainstream anthems and deep crate-digging rarities, side by side. A taste of the records you'll hear on Soul 57."
          />
        </div>
      </div>

      <div className="marquee group relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="marquee-track flex w-max gap-5 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          {loop.map((c, i) => {
            const dup = i >= rotationCovers.length;
            return (
              <li key={i} aria-hidden={dup || undefined} className="w-44 shrink-0 sm:w-56">
                <figure className="group/card">
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-card shadow-xl shadow-black/40">
                    <Image
                      src={c.image}
                      alt={dup ? "" : coverAlt(c)}
                      fill
                      sizes="(min-width:640px) 224px, 176px"
                      className="object-cover transition duration-500 group-hover/card:scale-105"
                    />
                    <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold/0 transition group-hover/card:ring-gold/50" />
                  </div>
                  {c.artist && (
                    <figcaption className="mt-3 px-1">
                      <span className="block truncate text-sm font-bold text-cream">{c.artist}</span>
                      {c.title && <span className="block truncate text-xs text-muted">{c.title}</span>}
                    </figcaption>
                  )}
                </figure>
              </li>
            );
          })}
        </ul>
      </div>

      {siteConfig.social.instagram && (
        <p className="mt-10 text-center text-sm text-muted">
          More from the crates on{" "}
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="font-bold text-gold hover:underline">
            Instagram {siteConfig.contact.socialHandle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}
    </section>
  );
}
