import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerServices, mainNav } from "@/data/navigation";
import { ListenLiveButton } from "@/components/radio/ListenLiveButton";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-rich">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-navy/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-burnt/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image src="/images/logo.webp" alt="Soul 57 logo" width={480} height={480} className="h-16 w-auto" />
            <p className="font-serif text-xl leading-tight">
              57 Years of <span className="block text-gold">Soul Music Radio</span>
            </p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            An online radio station streaming Soul, R&amp;B and Neo-Soul from the 1940s to the present — live 24 hours
            a day, 7 days a week, 365 days a year.
          </p>
          <ListenLiveButton className="mt-6 !min-h-11 !px-5 text-sm" />
        </div>

        <nav aria-label="Quick links">
          <h2 className="eyebrow mb-5">Quick Links</h2>
          <ul className="space-y-3 text-sm">
            {mainNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="eyebrow mb-5">Services</h2>
          <ul className="space-y-3 text-sm">
            {footerServices.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow mb-5">Contact</h2>
          <ul className="space-y-4 text-sm text-muted">
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-start gap-3 break-all hover:text-gold">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {siteConfig.contact.email}
              </a>
            </li>
            <li>
              <a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 hover:text-gold">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                {siteConfig.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 break-all hover:text-gold"
              >
                <Instagram className="h-4 w-4 shrink-0 text-gold" />
                {siteConfig.contact.socialHandle}
                <span className="sr-only">on Instagram (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6">
          <p>© {year} 57 Years of Soul Music Radio. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-5">
            <li>
              <Link href="/privacy" className="hover:text-gold">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-gold">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
