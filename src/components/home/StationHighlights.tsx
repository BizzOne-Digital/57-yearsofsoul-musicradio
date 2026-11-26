import { Globe2, Megaphone, RadioTower, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const highlights = [
  { icon: RadioTower, title: "24 / 7 Live Stream", text: "Soul Music, Always On." },
  { icon: Users, title: "New Artist Promotion", text: "Supporting Emerging Talent." },
  { icon: Megaphone, title: "Brand & Business Promotion", text: "Audio & Visual Exposure." },
  { icon: Globe2, title: "Global Community", text: "Soul Music Without Borders." },
];

export function StationHighlights() {
  return (
    <section aria-label="Station highlights" className="relative z-10 -mt-10 px-4 sm:px-6">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal as="li" key={h.title} delay={i * 0.08}>
            <div className="card group flex h-full flex-col gap-3 p-4 transition duration-300 hover:-translate-y-1 hover:border-gold/40 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20 transition group-hover:bg-gold/15">
                <h.icon className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-extrabold text-cream sm:text-base">{h.title}</span>
                <span className="mt-0.5 block text-xs text-muted sm:text-sm">{h.text}</span>
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
