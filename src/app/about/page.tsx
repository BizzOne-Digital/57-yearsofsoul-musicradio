import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Globe2, HeartHandshake, Library, Mic2, Sparkles, Target } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { ListenLiveButton } from "@/components/radio/ListenLiveButton";
import { musicEras } from "@/data/music-eras";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover 57 Years of Soul Music Radio — an online station celebrating Soul, R&B and Neo-Soul from the 1940s to the present, connecting generations worldwide.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About 57 Years of Soul Music Radio", url: "/about" },
};

const highlights = [
  { icon: Library, text: "A deep appreciation for classic soul music" },
  { icon: Sparkles, text: "Preserving the musical culture behind the sound" },
  { icon: HeartHandshake, text: "Connecting generations through shared songs" },
  { icon: Mic2, text: "Supporting emerging talent" },
  { icon: Globe2, text: "Accessible worldwide through internet radio" },
];

const commitments = [
  { icon: Library, title: "Timeless Music", text: "Programming that honours the classics and the stories behind them." },
  { icon: Sparkles, title: "Cultural Appreciation", text: "Respect for the African-American roots and cultural legacy of soul." },
  { icon: Mic2, title: "Emerging Talent", text: "Room on our platform for new artists carrying the sound forward." },
  { icon: Globe2, title: "Global Connection", text: "One stream, open to listeners in every time zone." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/about-hero.webp"
        alt="Vinyl records, vintage microphone and headphones in a warm-lit studio"
        eyebrow="About Soul 57"
        title={
          <>
            Celebrating <span className="text-gold-gradient">Generations of Soul.</span>
          </>
        }
        intro="An online radio station dedicated to the music that shaped our lives — from the 1940s to today."
      >
        <ListenLiveButton />
      </PageHero>

      {/* Our Story */}
      <section aria-labelledby="our-story" className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our Story</p>
            <h2 id="our-story" className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
              The soundtrack of a people, <span className="italic text-gold">kept alive.</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Welcome to 57 Years of Soul Music Radio, your 24/7 nonstop destination for retro soul from the past up
                until the present. With zero interruptions and no talk shows to break the groove, we stream pure soul
                straight through the clock.
              </p>
              <p>
                Our rotation bridges the gap between timeless icons and hidden vinyl treasures — taking you from The
                Supremes to the unknown, and from Beyoncé to Little Mildred. Whether it is a beloved mainstream anthem
                or a deep crate-digging rarity, 57 Years of Soul Music Radio brings you soul music all the time, 24/7.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="card divide-y divide-line">
              {highlights.map((h) => (
                <li key={h.text} className="flex items-center gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20">
                    <h.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-semibold text-cream">{h.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section aria-label="Mission and vision" className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To celebrate the timeless influence of soul music and provide a platform that connects listeners, artists, businesses and communities worldwide.",
              tone: "from-burnt/25",
            },
            {
              icon: Compass,
              title: "Our Vision",
              text: "To build an inclusive and expandable digital media platform celebrating soul music, cultural expression, emerging artists and international communities.",
              tone: "from-navy/60",
            },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <div className={cn("card relative h-full overflow-hidden bg-gradient-to-br to-transparent p-8 sm:p-10", b.tone)}>
                <b.icon className="h-9 w-9 text-gold" aria-hidden />
                <h2 className="mt-5 font-serif text-3xl font-bold">{b.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section aria-labelledby="timeline-heading" className="relative px-4 py-20 sm:px-6 sm:py-28">
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-2 to-transparent" />
        <div id="timeline-heading">
          <SectionHeading eyebrow="Music Through the Decades" title={<>Every Era Has <span className="text-gold">a Voice</span></>} />
        </div>
        <ol className="relative mx-auto mt-16 max-w-6xl space-y-16 sm:space-y-24">
          <span aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-gold/0 via-gold/40 to-gold/0 md:left-1/2" />
          {musicEras.map((era, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={era.id} className="relative grid items-center gap-8 pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
                <span aria-hidden className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-orange ring-4 ring-orange/20 md:left-1/2 md:top-1/2 md:-translate-y-1/2" />
                <Reveal className={cn(flip && "md:order-2")}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                    <Image src={era.image} alt={era.alt} fill sizes="(min-width:768px) 45vw, 90vw" className="object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                  </div>
                </Reveal>
                <Reveal delay={0.1} className={cn(flip && "md:order-1 md:text-right")}>
                  <p className="font-sans text-sm font-extrabold uppercase tracking-[0.25em] text-orange">{era.label}</p>
                  <h3 className="mt-2 font-serif text-3xl font-bold italic">{era.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{era.description}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Commitment */}
      <section aria-labelledby="commitment-heading" className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div id="commitment-heading">
            <SectionHeading eyebrow="What We Stand For" title={<>Our <span className="text-gold">Commitment</span></>} />
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.08}>
                <div className="card group h-full p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/40">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange to-red text-white shadow-lg shadow-orange/20">
                    <c.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link href="/services" className="inline-flex items-center gap-2 font-bold text-gold hover:underline">
              See how we work with artists and brands <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Experience the <span className="italic text-gold">Soundtrack of Your Life.</span>
          </>
        }
        text="Tune in now, or get in touch to share your story, your music or your brand with us."
        secondaryLabel="Contact Us"
      />
    </>
  );
}
