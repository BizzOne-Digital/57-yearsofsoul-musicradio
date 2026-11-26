import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { ListenLiveButton } from "@/components/radio/ListenLiveButton";
import { Reveal } from "./Reveal";

/** Closing call-to-action band, shared across pages. */
export function CtaBand({
  title,
  text,
  secondaryLabel = "Get In Touch",
  secondaryHref = "/contact",
}: {
  title: ReactNode;
  text: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="grain relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-gold/25 px-6 py-16 text-center sm:px-12 sm:py-20">
        <Image src="/images/vinyl-texture.webp" alt="" fill sizes="(max-width: 1200px) 100vw, 1152px" className="-z-20 object-cover opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,121,0,.35),transparent_60%),linear-gradient(180deg,rgba(5,9,17,.75),rgba(5,9,17,.95))]" />
        <h2 className="mx-auto max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <ListenLiveButton />
          <Link href={secondaryHref} className="btn-outline">
            {secondaryLabel} <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
