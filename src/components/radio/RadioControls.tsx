"use client";

import { Loader2, Pause, Play, RotateCcw } from "lucide-react";
import { useRadioPlayer } from "@/hooks/useRadioPlayer";
import { cn } from "@/lib/utils";

/** Main play / pause button bound to the single global player. */
export function PlayPauseButton({ size = "md", className }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const { status, toggle, retry } = useRadioPlayer();
  const dims = size === "lg" ? "h-20 w-20" : size === "sm" ? "h-11 w-11" : "h-14 w-14";
  const icon = size === "lg" ? "h-8 w-8" : size === "sm" ? "h-5 w-5" : "h-6 w-6";

  const label =
    status === "playing"
      ? "Pause live radio"
      : status === "connecting"
        ? "Connecting — press to stop"
        : status === "error"
          ? "Retry live radio"
          : "Play live radio";

  return (
    <button
      type="button"
      onClick={status === "error" ? retry : toggle}
      aria-label={label}
      className={cn(
        "relative grid shrink-0 place-items-center rounded-full text-white transition",
        "bg-gradient-to-br from-orange via-burnt to-red ring-1 ring-gold/60 shadow-[0_8px_30px_-8px_rgba(255,121,0,.7)] hover:brightness-110",
        dims,
        className,
      )}
    >
      {status === "playing" && (
        <span aria-hidden className="absolute inset-0 rounded-full ring-2 ring-orange/60 animate-pulse-ring" />
      )}
      {status === "connecting" ? (
        <Loader2 className={cn(icon, "animate-spin")} />
      ) : status === "playing" ? (
        <Pause className={icon} fill="currentColor" />
      ) : status === "error" ? (
        <RotateCcw className={icon} />
      ) : (
        <Play className={cn(icon, "translate-x-[2px]")} fill="currentColor" />
      )}
    </button>
  );
}

export function StatusBadge({ className }: { className?: string }) {
  const { status } = useRadioPlayer();
  const map = {
    idle: { text: "Live 24/7", dot: "bg-red" },
    paused: { text: "Paused", dot: "bg-muted" },
    connecting: { text: "Connecting…", dot: "bg-gold" },
    playing: { text: "On Air", dot: "bg-red" },
    error: { text: "Unavailable", dot: "bg-muted" },
  }[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-white/5 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider",
        className,
      )}
      aria-live="polite"
    >
      <span className="relative flex h-2 w-2">
        {(status === "playing" || status === "idle") && (
          <span className={cn("absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping", map.dot)} />
        )}
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", map.dot)} />
      </span>
      {map.text}
    </span>
  );
}

export function NowPlayingText({ className }: { className?: string }) {
  const { nowPlaying, status } = useRadioPlayer();
  const text =
    nowPlaying && (nowPlaying.artist || nowPlaying.title)
      ? [nowPlaying.artist, nowPlaying.title].filter(Boolean).join(" — ")
      : nowPlaying?.song || "57 Years of Soul Music Radio";
  return (
    <p className={cn("truncate text-sm text-muted", className)} title={text}>
      {status === "playing" && nowPlaying ? <span className="sr-only">Now playing: </span> : null}
      {text}
    </p>
  );
}
