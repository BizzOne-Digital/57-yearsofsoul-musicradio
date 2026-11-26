import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link href="/" aria-label="57 Years of Soul Music Radio — Home" className={cn("flex items-center gap-3 sm:gap-4", className)}>
      <Image
        src="/images/logo.webp"
        alt="Soul 57 logo"
        width={480}
        height={480}
        priority
        className={cn("w-auto", compact ? "h-11" : "h-12 sm:h-16")}
      />
      <span aria-hidden className="hidden h-10 w-px bg-gold/50 sm:block" />
      <span className="font-sans font-extrabold leading-[1.05] tracking-tight">
        <span className={cn("block text-cream", compact ? "text-sm" : "text-base sm:text-xl")}>57 Years of</span>
        <span className={cn("block text-gold", compact ? "text-sm" : "text-base sm:text-xl")}>Soul Music Radio</span>
      </span>
    </Link>
  );
}
