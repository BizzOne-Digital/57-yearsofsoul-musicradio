import Link from "next/link";
import type { ReactNode } from "react";

export function StatusPage({ icon, title, children, actions }: { icon: ReactNode; title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="relative px-4 py-28 sm:px-6 sm:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(6,54,83,.5),transparent_60%)]" />
      <div className="card mx-auto max-w-xl p-10 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/30">{icon}</div>
        <h1 className="mt-6 font-serif text-3xl font-bold sm:text-4xl">{title}</h1>
        <div className="mt-4 text-muted">{children}</div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {actions ?? (
            <Link href="/" className="btn-outline">
              Back to Home
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
