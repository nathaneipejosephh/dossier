"use client";

import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { GlassCard } from "@/components/ui/glass-card";

const features = [
  {
    title: "SEC EDGAR Data",
    description:
      "Real financial data pulled directly from SEC filings. 10-K annual reports, 10-Q quarterlies, and 8-K events — no guesswork.",
  },
  {
    title: "AI Analysis",
    description:
      "Claude AI reads the numbers and gives you a plain-English breakdown: revenue trends, debt health, red flags, and an investment classification.",
  },
  {
    title: "Cinematic Dashboards",
    description:
      "Financial data presented like art. Interactive charts, scroll-driven animations, and a premium dark aesthetic that makes research feel epic.",
  },
];

export function FeaturesSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <ScrollReveal>
        <h2 className="mb-16 text-center font-serif text-headline text-dossier-cream">
          Research, reimagined.
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {features.map((feature, i) => (
          <ScrollReveal key={feature.title} delay={i * 0.15}>
            <GlassCard hover className="h-full">
              <h3 className="mb-3 font-serif text-2xl text-dossier-cream">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-dossier-silver">
                {feature.description}
              </p>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
