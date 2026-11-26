"use client";

import { Volume1, Volume2, VolumeX } from "lucide-react";
import { useRadioPlayer } from "@/hooks/useRadioPlayer";
import { cn } from "@/lib/utils";

export function VolumeControl({ className }: { className?: string }) {
  const { volume, muted, setVolume, toggleMute } = useRadioPlayer();
  const effective = muted ? 0 : volume;
  const Icon = effective === 0 ? VolumeX : effective < 0.5 ? Volume1 : Volume2;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute radio" : "Mute radio"}
        aria-pressed={muted}
        className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-white/10 hover:text-cream"
      >
        <Icon className="h-5 w-5" />
      </button>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(effective * 100)}
        onChange={(e) => setVolume(Number(e.target.value) / 100)}
        aria-label="Volume"
        aria-valuetext={`${Math.round(effective * 100)}%`}
        className="volume w-24"
        style={{ ["--val" as string]: `${Math.round(effective * 100)}%` }}
      />
    </div>
  );
}
