"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { musicEras } from "@/data/music-eras";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/** Native scroll-snap carousel: swipeable, keyboard-friendly, zero extra JS libs. */
export function MusicEraCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const navBtn =
    "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/70 text-gold transition hover:bg-gold/10 disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <section aria-labelledby="eras-heading" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="absolute -right-32 top-10 h-[30rem] w-[30rem] rounded-full bg-[repeating-radial-gradient(circle,#0a1626_0,#0a1626_2px,#0d1d33_3px)] opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div id="eras-heading">
          <SectionHeading
            eyebrow="The Sound of Generations"
            title={
              <>
                A Journey Through <span className="text-gold">Soul Music</span>
              </>
            }
            intro="From smoky post-war clubs to today's Neo-Soul — one continuous stream celebrating every era."
          />
        </div>

        <div className="mt-12 flex items-center gap-4">
          <button type="button" onClick={() => scrollBy(-1)} disabled={atStart} aria-label="Previous eras" className={cn(navBtn, "hidden md:grid")}>
            <ChevronLeft className="h-5 w-5" />
          </button>

          <ul
            ref={trackRef}
            aria-label="Soul music eras"
            className="no-scrollbar -mx-4 flex flex-1 snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 md:mx-0 md:px-0"
          >
            {musicEras.map((era) => (
              <li key={era.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[30%] lg:w-[calc((100%-100px)/6)] lg:min-w-[180px]">
                <article
                  tabIndex={0}
                  aria-label={`${era.label}: ${era.title}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-orange/30 bg-card outline-none transition hover:border-gold/60 focus-visible:border-gold"
                >
                  <Image
                    src={era.image}
                    alt={era.alt}
                    fill
                    sizes="(min-width:1024px) 200px, (min-width:768px) 30vw, (min-width:640px) 44vw, 72vw"
                    className="object-cover transition duration-700 group-hover:scale-110 group-focus-visible:scale-110"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-rich via-rich/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-lg font-extrabold text-cream">{era.label}</p>
                    <p className="font-serif text-sm italic text-gold">{era.title}</p>
                    <p className="mt-2 max-h-0 overflow-hidden text-xs leading-relaxed text-muted opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100 group-focus-visible:max-h-32 group-focus-visible:opacity-100">
                      {era.description}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <button type="button" onClick={() => scrollBy(1)} disabled={atEnd} aria-label="Next eras" className={cn(navBtn, "hidden md:grid")}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6 flex justify-center gap-3 md:hidden">
          <button type="button" onClick={() => scrollBy(-1)} disabled={atStart} aria-label="Previous eras" className={navBtn}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => scrollBy(1)} disabled={atEnd} aria-label="Next eras" className={navBtn}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
