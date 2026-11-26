import Image from "next/image";
import type { ReactNode } from "react";

/** Cinematic hero used by inner pages (text is HTML, never baked into images). */
export function PageHero({
  image,
  alt,
  eyebrow,
  title,
  intro,
  children,
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="grain relative isolate -mt-20 overflow-hidden pt-20 lg:-mt-24 lg:pt-24">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
        <p className="inline-block rounded-full border border-red/70 bg-rich/50 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-cream">
          {eyebrow}
        </p>
        <h1 className="mt-6 max-w-3xl font-serif text-4xl font-bold italic leading-[1.05] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        {children && <div className="mt-9 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}
