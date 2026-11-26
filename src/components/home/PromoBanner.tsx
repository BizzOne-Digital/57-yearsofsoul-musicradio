import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** Full-width cinematic banner used by the Artist and Brand promotion sections. */
export function PromoBanner({
  id,
  image,
  alt,
  eyebrow,
  title,
  text,
  cta,
  href,
  align = "left",
}: {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  text: string;
  cta: string;
  href: string;
  align?: "left" | "right";
}) {
  const right = align === "right";
  return (
    <section aria-labelledby={`${id}-heading`} className="grain relative isolate overflow-hidden">
      <Image src={image} alt={alt} fill sizes="100vw" className="-z-20 object-cover" />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10",
          right ? "bg-gradient-to-l from-ink via-ink/85 to-ink/20" : "bg-gradient-to-r from-ink via-ink/85 to-ink/20",
        )}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-transparent to-ink/80" />
      <div className={cn("mx-auto flex max-w-7xl px-4 py-24 sm:px-6 sm:py-32", right && "justify-end")}>
        <Reveal className="max-w-xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-heading`} className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{text}</p>
          <Link href={href} className="btn-primary mt-9">
            {cta} <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
