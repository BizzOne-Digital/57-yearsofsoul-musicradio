import type { Metadata } from "next";
import { Instagram, Mail, Phone, Radio } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { ListenLiveButton } from "@/components/radio/ListenLiveButton";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact 57 Years of Soul Music Radio — listeners, emerging artists and businesses interested in promotion or advertising. Email or call Soul 57.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | 57 Years of Soul Music Radio", url: "/contact" },
};

export default function ContactPage() {
  const items = [
    { icon: Mail, label: "Email", value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
    { icon: Phone, label: "Phone", value: siteConfig.contact.phone, href: siteConfig.contact.phoneHref },
    { icon: Instagram, label: "Instagram", value: siteConfig.contact.socialHandle, href: siteConfig.social.instagram, external: true },
  ];

  return (
    <>
      <PageHero
        image="/images/contact-hero.webp"
        alt="Golden vintage microphone in a dark, warm-lit studio"
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s Make a <span className="text-gold-gradient">Connection.</span>
          </>
        }
        intro="Whether you're a listener, an emerging artist, or a business looking to advertise, we'd love to hear from you."
      />

      <section className="px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <div className="card h-full p-6 sm:p-10">
              <p className="eyebrow">Get in Touch</p>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight">57 Years of Soul Music Radio</h2>
              <p className="mt-3 text-muted">Reach out about artist promotion, advertising, partnerships, streaming or anything else.</p>
              <ul className="mt-8 space-y-4">
                {items.map((it) => {
                  const inner = (
                    <>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20">
                        <it.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-widest text-muted">{it.label}</span>
                        <span className="block break-all font-semibold text-cream">{it.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={it.label}>
                      {it.href ? (
                        <a
                          href={it.href}
                          {...("external" in it && it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="flex items-center gap-4 rounded-xl p-2 transition hover:bg-white/5"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 p-2">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-10 rounded-2xl border border-line bg-gradient-to-br from-burnt/20 to-transparent p-6">
                <p className="flex items-center gap-2 font-bold">
                  <Radio className="h-5 w-5 text-gold" aria-hidden /> On air 24/7/365
                </p>
                <p className="mt-2 text-sm text-muted">Keep the music playing while you write to us.</p>
                <ListenLiveButton className="mt-5 !min-h-11 text-sm" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
