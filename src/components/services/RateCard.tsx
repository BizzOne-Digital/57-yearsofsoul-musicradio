import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { rateCard, rateCardCurrency } from "@/data/rate-card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function RateCard() {
  return (
    <section id="rates" aria-labelledby="rates-heading" className="relative scroll-mt-40 px-4 pb-24 sm:px-6 sm:pb-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(6,54,83,.45),transparent_60%)]" />
      <div className="mx-auto max-w-7xl">
        <div id="rates-heading">
          <SectionHeading
            eyebrow="Advertising Rates"
            title={
              <>
                Packages Built to <span className="text-gold">Grow With You</span>
              </>
            }
            intro={`Suggested monthly rates in ${rateCardCurrency}. Every campaign is confirmed with you before it starts — get in touch for a tailored quote.`}
          />
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {rateCard.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 0.08} className="h-full">
              <article
                aria-labelledby={`tier-${t.id}`}
                className={cn(
                  "relative flex h-full flex-col rounded-[1.5rem] border p-7 transition duration-300 hover:-translate-y-1",
                  t.featured
                    ? "border-gold/60 bg-gradient-to-b from-burnt/25 via-card to-card shadow-[0_20px_60px_-25px_rgba(255,121,0,.6)]"
                    : "card hover:border-gold/40",
                )}
              >
                {t.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-orange to-red px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}
                <h3 id={`tier-${t.id}`} className="font-serif text-2xl font-bold">
                  {t.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{t.bestFor}</p>
                <p className="mt-6">
                  <span className="block whitespace-nowrap text-[1.7rem] font-extrabold leading-tight text-cream">{t.rate}</span>
                  <span className="text-sm text-muted">{rateCardCurrency} per month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6 text-sm">
                  {t.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-cream/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden />
                      {inc}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?inquiry=advertising&package=${t.id}`}
                  className={cn("mt-8 w-full text-sm", t.featured ? "btn-primary" : "btn-outline")}
                >
                  Get Started <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted">
          Rates are ranges and depend on campaign length, timing and creative. Artists interested in promotion can{" "}
          <Link href="/contact?inquiry=artist" className="font-bold text-gold hover:underline">
            send an artist inquiry
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
