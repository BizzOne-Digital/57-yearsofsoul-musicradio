import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={cn(center ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <p className={cn("eyebrow flex items-center gap-4 text-[11px] sm:text-xs", center && "justify-center")}>
          {center && <span aria-hidden className="h-px w-10 bg-gold/60 sm:w-20" />}
          {eyebrow}
          <span aria-hidden className="h-px w-10 bg-gold/60 sm:w-20" />
        </p>
      )}
      <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-cream sm:text-4xl lg:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
    </div>
  );
}
