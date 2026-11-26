import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageSquareQuote } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ListenLiveButton } from "@/components/radio/ListenLiveButton";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "24/7 online soul radio broadcasting, emerging artist promotion, and audio & visual advertising for brands. Contact Soul 57 for customized promotional packages.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services | 57 Years of Soul Music Radio", url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image="/images/services-hero.webp"
        alt="Professional recording studio with mixing console and vintage microphone"
        eyebrow="Our Services"
        title={
          <>
            Connecting Music, <span className="text-gold-gradient">Talent &amp; Brands.</span>
          </>
        }
        intro="From our round-the-clock soul broadcast to promotional opportunities for emerging artists and businesses — here's how you can be part of Soul 57."
      >
        <Link href="/contact" className="btn-primary">
          Request a Quote <ArrowRight className="h-5 w-5" />
        </Link>
      </PageHero>

      <nav aria-label="Services on this page" className="sticky top-20 z-30 border-y border-line bg-ink/85 backdrop-blur-xl lg:top-24">
        <ul className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted transition hover:border-gold/50 hover:text-cream">
                <ServiceIcon name={s.icon} className="h-4 w-4 text-gold" />
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-4 px-4 py-20 sm:px-6 sm:py-28">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mx-auto max-w-7xl scroll-mt-40 py-10 sm:py-14">
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn("relative", flip && "lg:order-2")}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line">
                    <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-ink/70 via-transparent to-transparent" />
                  </div>
                  <span aria-hidden className="absolute -top-5 left-6 font-serif text-7xl font-bold text-gold/20 sm:text-8xl">
                    0{i + 1}
                  </span>
                </Reveal>
                <Reveal delay={0.1} className={cn(flip && "lg:order-1")}>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold/10 text-gold ring-1 ring-gold/25">
                    <ServiceIcon name={s.icon} className="h-7 w-7" />
                  </span>
                  <h2 id={`${s.id}-title`} className="mt-5 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{s.description}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-cream/90">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    {s.cta.action === "listen" ? (
                      <ListenLiveButton label={s.cta.label} />
                    ) : (
                      <Link href={s.cta.href} className="btn-primary">
                        {s.cta.label} <ArrowRight className="h-5 w-5" />
                      </Link>
                    )}
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* Pricing — no fixed prices by design */}
      <section aria-labelledby="pricing-heading" className="px-4 pb-24 sm:px-6 sm:pb-32">
        <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-navy/50 via-card to-burnt/20 p-8 text-center sm:p-14">
          <MessageSquareQuote className="mx-auto h-10 w-10 text-gold" aria-hidden />
          <p className="eyebrow mt-5">Pricing</p>
          <h2 id="pricing-heading" className="mx-auto mt-3 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Interested in promoting your music or business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Contact us to discuss available promotional opportunities and customized pricing. Every package is shaped
            around your goals — no one-size-fits-all rate cards.
          </p>
          <Link href="/contact?inquiry=advertising" className="btn-primary mt-8">
            Request a Quote <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
