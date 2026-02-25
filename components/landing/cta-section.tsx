"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function CTASection() {
  return (
    <section className="px-6 py-32">
      <ScrollReveal>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <h2 className="font-serif text-headline text-dossier-cream">
            Start your first dossier.
          </h2>
          <p className="max-w-md text-lg text-dossier-silver">
            Enter any public company ticker. Get a cinematic breakdown of their
            financial health in seconds.
          </p>
          <Link
            href="/search"
            className="group inline-flex items-center gap-2 rounded-full border border-dossier-gold/40 bg-dossier-gold/10 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-dossier-gold transition-all hover:bg-dossier-gold/20 hover:shadow-lg hover:shadow-dossier-gold/10"
          >
            Begin Research
            <span className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
