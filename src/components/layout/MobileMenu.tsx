"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const btnRef = useRef<HTMLButtonElement>(null);

  // Close after navigating
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative z-50 grid h-11 w-11 place-items-center rounded-full border border-line bg-white/5"
      >
        <span className="relative block h-3.5 w-5">
          <span className={cn("absolute left-0 top-0 h-0.5 w-5 rounded bg-cream transition", open && "top-1.5 rotate-45")} />
          <span className={cn("absolute left-0 top-1.5 h-0.5 w-5 rounded bg-cream transition", open && "opacity-0")} />
          <span className={cn("absolute left-0 top-3 h-0.5 w-5 rounded bg-cream transition", open && "top-1.5 -rotate-45")} />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-rich/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              key="drawer"
              id="mobile-nav"
              aria-label="Mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-40 flex w-[min(86vw,360px)] flex-col border-l border-line bg-ink-2 px-6 pb-28 pt-28"
            >
              <ul className="space-y-1">
                {mainNav.map((item, i) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * i + 0.1 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-4 font-serif text-2xl transition",
                          active ? "bg-white/5 text-gold" : "text-cream hover:bg-white/5",
                        )}
                      >
                        {item.label}
                        {active && <span className="h-2 w-2 rounded-full bg-orange" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-auto space-y-3 border-t border-line pt-6 text-sm text-muted">
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 break-all hover:text-gold">
                  <Mail className="h-4 w-4 shrink-0 text-gold" /> {siteConfig.contact.email}
                </a>
                <a href={siteConfig.contact.phoneHref} className="flex items-center gap-2 hover:text-gold">
                  <Phone className="h-4 w-4 shrink-0 text-gold" /> {siteConfig.contact.phone}
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
