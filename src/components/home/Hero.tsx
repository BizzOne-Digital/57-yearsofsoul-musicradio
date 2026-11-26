"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ListenLiveButton } from "@/components/radio/ListenLiveButton";
import { useRadioPlayer } from "@/hooks/useRadioPlayer";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduce = useReducedMotion();
  const { isPlaying } = useRadioPlayer();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="grain relative isolate -mt-20 overflow-hidden lg:-mt-24">
      {/* Ambient lighting */}
      <div aria-hidden className="absolute inset-0 -z-30 bg-ink" />
      <div aria-hidden className="absolute -left-40 top-1/3 -z-20 h-[36rem] w-[36rem] rounded-full bg-navy/60 blur-[120px] animate-glow" />
      <div aria-hidden className="absolute -bottom-40 left-1/4 -z-20 h-[28rem] w-[40rem] rounded-full bg-burnt/30 blur-[120px] animate-glow [animation-delay:-4s]" />

      {/* Desktop image (right) */}
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[68%] md:block">
        <Image
          src="/images/hero-desktop.webp"
          alt="A woman with closed eyes enjoying soul music through gold headphones, with a vinyl record behind her"
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 768px) 68vw, 1px"
          className="object-cover object-[70%_30%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/50 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>
      {/* Mobile image (top) */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] md:hidden">
        <Image
          src="/images/hero-mobile.webp"
          alt="A woman enjoying soul music through gold headphones"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 1px"
          className="object-cover object-[60%_20%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/60 to-ink" />
      </div>

      {/* Spinning vinyl accent — animates only while the radio is playing */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -bottom-24 right-[30%] -z-10 hidden h-80 w-80 rounded-full opacity-40 lg:block",
          "bg-[repeating-radial-gradient(circle,#0b0b0b_0,#0b0b0b_2px,#1a1a1a_3px,#0b0b0b_4px)] ring-1 ring-white/5",
          isPlaying ? "animate-spin-slow" : "",
        )}
      >
        <span className="absolute inset-[38%] rounded-full bg-gradient-to-br from-red to-burnt" />
      </div>

      <div className="mx-auto flex min-h-[44rem] max-w-7xl flex-col justify-end px-4 pb-20 pt-[22rem] sm:px-6 md:min-h-[46rem] md:justify-center md:pb-24 md:pt-40 lg:min-h-[52rem]">
        <motion.p
          {...item(0)}
          className="w-fit rounded-full border border-red/80 bg-rich/50 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.32em] text-cream sm:text-xs"
        >
          57 Years of Soul Music Radio
        </motion.p>
        <motion.h1
          {...item(1)}
          className="mt-6 max-w-3xl font-serif text-[2.6rem] font-bold italic leading-[1.02] tracking-tight text-cream sm:text-6xl lg:text-[5.25rem]"
        >
          Retro Soul Music <br className="hidden sm:block" />
          That Made The <br />
          <span className="text-gold-gradient">Soundtrack of Your Life</span>
        </motion.h1>
        <motion.p {...item(2)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Streaming the timeless sounds of Soul, R&amp;B, and Neo-Soul from the 1940s to the present. 24 hours a day,
          7 days a week, 365 days a year.
        </motion.p>
        <motion.div {...item(3)} className="mt-9 flex flex-col gap-4 sm:flex-row">
          <ListenLiveButton label="Listen Live Now" />
          <Link href="/about" className="btn-outline">
            About Our Radio <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
