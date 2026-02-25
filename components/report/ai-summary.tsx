"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { InvestmentBadge } from "./investment-badge";
import type { AIAnalysis } from "@/lib/ai/types";

interface AISummaryProps {
  analysis: AIAnalysis;
}

export function AISummary({ analysis }: AISummaryProps) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <GlassCard className="space-y-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-serif text-3xl text-dossier-cream">
            AI Analysis
          </h2>
          <InvestmentBadge type={analysis.investmentType} />
          <p className="max-w-2xl text-dossier-silver">
            {analysis.investmentRationale}
          </p>
        </div>

        <div className="space-y-3">
          {analysis.summary.map((bullet, i) => (
            <div key={i} className="flex gap-3 border-l-2 border-dossier-ash pl-4">
              <p className="text-dossier-cream/90">{bullet}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-dossier-green">
              Strengths
            </h3>
            <ul className="space-y-2">
              {analysis.strengths.map((s, i) => (
                <li key={i} className="text-sm text-dossier-cream/80">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-dossier-red">
              Risks
            </h3>
            <ul className="space-y-2">
              {analysis.risks.map((r, i) => (
                <li key={i} className="text-sm text-dossier-cream/80">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-dossier-ash pt-6 text-center">
          <p className="font-serif text-lg italic text-dossier-silver">
            &ldquo;{analysis.outlook}&rdquo;
          </p>
        </div>
      </GlassCard>
    </section>
  );
}
