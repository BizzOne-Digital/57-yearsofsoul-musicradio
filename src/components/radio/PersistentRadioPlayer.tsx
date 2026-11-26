"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, RotateCcw } from "lucide-react";
import { useRadioPlayer } from "@/hooks/useRadioPlayer";
import { radioConfig } from "@/config/radio";
import { AudioEqualizer } from "./AudioEqualizer";
import { NowPlayingText, PlayPauseButton, StatusBadge } from "./RadioControls";
import { VolumeControl } from "./VolumeControl";
import { cn } from "@/lib/utils";

function Artwork({ size = 48 }: { size?: number }) {
  const { nowPlaying, isPlaying } = useRadioPlayer();
  if (nowPlaying?.cover) {
    return (
      // Remote cover art from the broadcaster; plain img keeps it out of the image optimizer
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={nowPlaying.cover}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-lg object-cover ring-1 ring-gold/30"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-rich ring-1 ring-gold/40",
        isPlaying && "animate-spin-slow",
      )}
      style={{ width: size, height: size }}
    >
      <span aria-hidden className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle,#111_0,#111_2px,#1d1d1d_3px)]" />
      <Image src="/images/logo.webp" alt="" width={size} height={size} className="relative h-full w-full rounded-full object-cover" />
    </span>
  );
}

export function PersistentRadioPlayer() {
  const { status, error, retry } = useRadioPlayer();
  const [minimized, setMinimized] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState(false);

  return (
    <section
      aria-label="Live radio player"
      className="fixed inset-x-0 bottom-0 z-50 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="border-t border-gold/25 bg-rich/90 shadow-[0_-12px_40px_-12px_rgba(0,0,0,.8)] backdrop-blur-xl">
        <div className="mx-auto flex h-[var(--player-h)] max-w-7xl items-center gap-3 px-4 sm:gap-5 sm:px-6">
          <Artwork />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate font-bold text-cream">{radioConfig.shortName}</p>
              <StatusBadge />
              <AudioEqualizer active={status === "playing"} className="ml-1 hidden sm:flex" />
            </div>
            {status === "error" && error ? (
              <p className="truncate text-sm text-orange" role="alert">
                {error}
              </p>
            ) : (
              <NowPlayingText />
            )}
          </div>

          {!minimized && (
            <div className="hidden items-center gap-4 md:flex">
              {status === "error" && (
                <button
                  type="button"
                  onClick={retry}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-cream hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" /> Retry
                </button>
              )}
              <VolumeControl />
              <a
                href={radioConfig.stationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-gold"
              >
                <ExternalLink className="h-4 w-4" /> External Player
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          )}

          <PlayPauseButton size="sm" className="sm:h-12 sm:w-12" />

          <button
            type="button"
            onClick={() => setMinimized((m) => !m)}
            aria-label={minimized ? "Show player controls" : "Hide player controls"}
            aria-expanded={!minimized}
            className="hidden h-9 w-9 place-items-center rounded-full text-muted hover:bg-white/10 hover:text-cream md:grid"
          >
            {minimized ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setExpandedMobile((m) => !m)}
            aria-label={expandedMobile ? "Hide more player controls" : "Show more player controls"}
            aria-expanded={expandedMobile}
            aria-controls="mobile-player-extra"
            className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-white/10 md:hidden"
          >
            {expandedMobile ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
          </button>
        </div>

        {expandedMobile && (
          <div id="mobile-player-extra" className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 md:hidden">
            <VolumeControl />
            {status === "error" ? (
              <button type="button" onClick={retry} className="inline-flex items-center gap-1.5 text-sm text-cream">
                <RotateCcw className="h-4 w-4" /> Retry
              </button>
            ) : null}
            <a
              href={radioConfig.stationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-gold"
            >
              <ExternalLink className="h-4 w-4" /> External
              <span className="sr-only">player (opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
