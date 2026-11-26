import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

const featured = ["artist-promotion", "brand-promotion", "live-radio"];

export function ServicesPreview() {
  const items = featured.map((id) => services.find((s) => s.id === id)!);
  return (
    <section aria-labelledby="services-heading" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div id="services-heading">
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                Our <span className="text-gold">Services</span>
              </>
            }
            intro="Broadcasting soul around the clock — and opening the door for artists and brands to be part of it."
          />
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 0.1}>
              <Link
                href={`/services#${s.id}`}
                className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-gold/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <span className="absolute bottom-4 left-5 grid h-12 w-12 place-items-center rounded-xl bg-ink/80 text-gold ring-1 ring-gold/40 backdrop-blur">
                    <ServiceIcon name={s.icon} className="h-6 w-6" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 flex-1 text-muted">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-bold text-gold">
                    Learn More <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
