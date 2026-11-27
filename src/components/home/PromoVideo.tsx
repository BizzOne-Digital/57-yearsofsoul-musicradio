"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { useRadioPlayer } from "@/hooks/useRadioPlayer";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Station promo video. Nothing downloads until the visitor presses play
 * (preload="none"). The video and the live radio never play over each other:
 * starting one pauses the other.
 */
export function PromoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const { status, pause: pauseRadio } = useRadioPlayer();

  // Radio started → pause the video
  useEffect(() => {
    if ((status === "playing" || status === "connecting") && ref.current && !ref.current.paused) ref.current.pause();
  }, [status]);

  const start = () => {
    setStarted(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };

  return (
    <section aria-labelledby="promo-heading" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Station Promo</p>
          <h2 id="promo-heading" className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Nearly Six Decades <span className="block italic text-gold">of Pure Groove.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Rhythm &amp; blues from back in the day to help you get along on your way. No talk, no interruptions —
            just soul, all the time.
          </p>
          <p className="mt-6 font-serif text-xl italic text-cream/90">No Talk. All Soul, All the Time.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-gold/25 bg-rich shadow-2xl shadow-black/50">
            <video
              ref={ref}
              className="aspect-video w-full bg-rich"
              src="/videos/soul57-promo.mp4"
              poster="/images/promo-poster.webp"
              preload="none"
              playsInline
              controls={started}
              onPlay={() => {
                setStarted(true);
                if (status === "playing" || status === "connecting") pauseRadio();
              }}
              aria-label="Soul 57 station promo video"
            />
            {!started && (
              <button
                type="button"
                onClick={start}
                aria-label="Play the Soul 57 promo video"
                className="group absolute inset-0 flex items-end justify-between bg-gradient-to-t from-rich/80 via-transparent to-transparent p-4 sm:p-6"
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-orange via-burnt to-red text-white shadow-[0_10px_40px_-8px_rgba(255,121,0,.8)] ring-1 ring-gold/60 transition group-hover:scale-105 sm:h-16 sm:w-16">
                    <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
                  </span>
                  <span className="text-left text-sm font-bold text-cream">Watch the promo</span>
                </span>
                <span className="rounded-full bg-rich/70 px-3 py-1 text-xs font-bold text-cream backdrop-blur">0:24</span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
