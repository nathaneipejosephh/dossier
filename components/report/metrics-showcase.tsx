"use client";

import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { MetricCard } from "./metric-card";
import type { CompanyFinancials } from "@/lib/edgar/types";

interface MetricsShowcaseProps {
  financials: CompanyFinancials;
}

function getLatest(metrics: { value: number }[]): number | undefined {
  return metrics.length > 0 ? metrics[metrics.length - 1].value : undefined;
}

function getPrevious(metrics: { value: number }[]): number | undefined {
  return metrics.length > 1 ? metrics[metrics.length - 2].value : undefined;
}

export function MetricsShowcase({ financials }: MetricsShowcaseProps) {
  const metrics = [
    {
      label: "Revenue",
      value: getLatest(financials.revenue),
      previous: getPrevious(financials.revenue),
    },
    {
      label: "Net Income",
      value: getLatest(financials.netIncome),
      previous: getPrevious(financials.netIncome),
    },
    {
      label: "Total Assets",
      value: getLatest(financials.totalAssets),
      previous: getPrevious(financials.totalAssets),
    },
  ].filter((m) => m.value !== undefined);

  if (!metrics.length) return null;

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {metrics.map((m, i) => (
          <ScrollReveal key={m.label} delay={i * 0.15}>
            <MetricCard
              label={m.label}
              value={m.value!}
              previousValue={m.previous}
            />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
