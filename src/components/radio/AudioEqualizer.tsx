import { cn } from "@/lib/utils";

const DELAYS = [0, 0.35, 0.15, 0.55, 0.25, 0.45, 0.05, 0.3, 0.5, 0.2, 0.4, 0.1];

export function AudioEqualizer({
  active,
  bars = 5,
  className,
}: {
  active: boolean;
  bars?: number;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn("flex h-5 items-end gap-[3px]", !active && "eq-paused", className)}>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="eq-bar block h-full w-[3px] rounded-full bg-gradient-to-t from-orange to-gold"
          style={{ animationDelay: `${DELAYS[i % DELAYS.length]}s`, animationDuration: `${0.8 + (i % 4) * 0.15}s` }}
        />
      ))}
    </span>
  );
}
