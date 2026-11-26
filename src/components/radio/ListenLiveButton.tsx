"use client";

import { Loader2, Pause, Play, Radio } from "lucide-react";
import { useRadioPlayer } from "@/hooks/useRadioPlayer";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "header";

/** Every "Listen Live" CTA drives the same global audio instance. */
export function ListenLiveButton({
  label = "Listen Live",
  variant = "primary",
  className,
}: {
  label?: string;
  variant?: Variant;
  className?: string;
}) {
  const { status, toggle, retry } = useRadioPlayer();
  const playing = status === "playing";
  const connecting = status === "connecting";
  const text = playing ? "Pause Radio" : connecting ? "Connecting…" : label;

  if (variant === "header") {
    return (
      <button
        type="button"
        onClick={status === "error" ? retry : toggle}
        aria-label={playing ? "Pause live radio" : "Listen live"}
        className={cn(
          "group inline-flex h-11 items-center gap-2.5 rounded-full border border-gold/80 px-5 text-sm font-bold text-cream transition hover:bg-gold/10",
          className,
        )}
      >
        <span className="relative grid h-5 w-5 place-items-center text-gold">
          {connecting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : playing ? (
            <Pause className="h-4 w-4" fill="currentColor" />
          ) : (
            <>
              <span aria-hidden className="absolute inset-0 rounded-full bg-gold/30 animate-pulse-ring" />
              <Radio className="relative h-5 w-5" />
            </>
          )}
        </span>
        <span className="hidden sm:inline">{playing ? "On Air" : connecting ? "Connecting" : "Listen Live"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={status === "error" ? retry : toggle}
      className={cn(variant === "primary" ? "btn-primary" : "btn-outline", className)}
    >
      {connecting ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : playing ? (
        <Pause className="h-5 w-5" fill="currentColor" />
      ) : (
        <Play className="h-5 w-5" fill="currentColor" />
      )}
      {text}
    </button>
  );
}
