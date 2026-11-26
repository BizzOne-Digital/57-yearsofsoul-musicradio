import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Disc3, HeartHandshake, Music4 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  { icon: Disc3, title: "Shared Classics", text: "The records that played at family gatherings, still bringing people together." },
  { icon: Music4, title: "New Voices", text: "Fresh talent carrying the tradition forward for the next generation." },
  { icon: HeartHandshake, title: "One Community", text: "Listeners across borders, united by a love of soul." },
];

export function CommunitySection() {
  return (
    <section aria-labelledby="community-heading" className="relative isolate overflow-hidden py-24 sm:py-32">
      <Image src="/images/community-banner.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Global Community</p>
          <h2 id="community-heading" className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Generations Connected <span className="italic text-gold">by Soul</span>
          </h2>
          <p className="mt-5 text-lg text-muted">
            Soul music has always been about connection — between artists and audiences, parents and children, and
            communities around the world. Wherever you are, you&apos;re part of the family.
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-white/10 bg-ink/60 p-7 backdrop-blur-md transition hover:border-gold/40">
                <p.icon className="h-8 w-8 text-gold" aria-hidden />
                <h3 className="mt-4 text-lg font-extrabold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link href="/contact" className="btn-outline">
            Join the Soul Experience <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
