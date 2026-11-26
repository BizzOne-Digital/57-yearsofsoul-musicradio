"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { useRadioPlayer } from "@/hooks/useRadioPlayer";
import { radioConfig } from "@/config/radio";
import { AudioEqualizer } from "@/components/radio/AudioEqualizer";
import { NowPlayingText, PlayPauseButton, StatusBadge } from "@/components/radio/RadioControls";
import { VolumeControl } from "@/components/radio/VolumeControl";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function LiveRadioSection() {
  const { status, isPlaying, error, retry } = useRadioPlayer();

  return (
    <section id="live" aria-labelledby="live-heading" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_50%,rgba(6,54,83,.55),transparent_55%),radial-gradient(ellipse_at_85%_60%,rgba(233,75,18,.22),transparent_50%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Live Radio Experience</p>
          <h2 id="live-heading" className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
            The Music <span className="italic text-gold">Never Stops.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Soul 57 broadcasts continuously — day and night, every day of the year. Press play and let decades of Soul,
            R&amp;B and Neo-Soul carry you, whether you&apos;re at home, at work or on the move.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3 text-sm">
            {["24/7 Broadcast", "Soul • R&B • Neo-Soul", "1940s – Today"].map((t) => (
              <li key={t} className="rounded-full border border-line bg-white/5 px-4 py-2 text-cream/90">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange/20 blur-3xl" />
            <div className="relative flex flex-col items-center gap-8 sm:flex-row">
              {/* Vinyl artwork */}
              <div
                className={cn(
                  "relative grid h-44 w-44 shrink-0 place-items-center rounded-full shadow-2xl ring-1 ring-white/10",
                  "bg-[repeating-radial-gradient(circle,#0b0b0b_0,#0b0b0b_2px,#1b1b1b_3px,#0b0b0b_4px)]",
                  isPlaying && "animate-spin-slow",
                )}
              >
                <span className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-red via-burnt to-orange">
                  <Image src="/images/logo.webp" alt="Soul 57 station artwork" width={48} height={48} className="h-14 w-14 rounded-xl" />
                </span>
              </div>

              <div className="w-full min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <StatusBadge />
                  <span className="text-xs font-bold uppercase tracking-widest text-muted">24/7 Broadcast</span>
                </div>
                <p className="mt-3 font-serif text-2xl font-bold">{radioConfig.stationName}</p>
                <NowPlayingText className="mt-1" />

                <div className="mt-6 flex items-center gap-5">
                  <PlayPauseButton size="lg" />
                  <AudioEqualizer active={isPlaying} bars={12} className="h-12 flex-1 justify-between" />
                </div>

                {status === "error" && error && (
                  <p role="alert" className="mt-4 text-sm text-orange">
                    {error}{" "}
                    <button type="button" onClick={retry} className="font-bold underline underline-offset-4">
                      Retry
                    </button>
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <VolumeControl />
                  <a
                    href={radioConfig.stationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-gold"
                  >
                    <ExternalLink className="h-4 w-4" /> Open External Player
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
