import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function AboutPreview() {
  return (
    <section aria-labelledby="story-heading" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[14/11] overflow-hidden rounded-[1.75rem] border border-line">
            <Image
              src="/images/about-studio.webp"
              alt="Vintage radio studio with broadcast microphone, vinyl records and warm lighting"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-ink/60 to-transparent" />
          </div>
          <div aria-hidden className="absolute -bottom-6 -right-4 hidden h-32 w-32 rounded-full bg-[repeating-radial-gradient(circle,#0b0b0b_0,#0b0b0b_2px,#1b1b1b_3px)] ring-1 ring-gold/30 sm:block">
            <span className="absolute inset-[36%] rounded-full bg-gradient-to-br from-gold to-orange" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Our Story</p>
          <h2 id="story-heading" className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
            More Than Music. <span className="block italic text-gold">A Legacy of Soul.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            57 Years of Soul Music Radio celebrates the voices, rhythms and stories that shaped generations — from the
            gospel-rooted pioneers of the 1940s to the Neo-Soul artists of today.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Our mission is simple: keep great soul music playing, honour the culture behind it, and connect listeners
            around the world through a shared love of the sound.
          </p>
          <Link href="/about" className="btn-outline mt-9">
            Discover Our Story <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
