"use client";

import dynamic from "next/dynamic";
import { plotlyConfig } from "@/lib/charts/config";
import type { CompanyFinancials } from "@/lib/edgar/types";

const Plot = dynamic(() => import("react-plotly.js"), {
  ssr: false,
  loading: () => (
    <div className="h-72 animate-pulse rounded-xl bg-dossier-charcoal/30" />
  ),
});

interface DebtGaugeProps {
  financials: CompanyFinancials;
}

export function DebtGauge({ financials }: DebtGaugeProps) {
  const equity =
    financials.stockholdersEquity.length > 0
      ? financials.stockholdersEquity[financials.stockholdersEquity.length - 1].value
      : 0;
  const debt =
    financials.longTermDebt.length > 0
      ? financials.longTermDebt[financials.longTermDebt.length - 1].value
      : 0;

  if (!equity || equity <= 0) return null;

  const ratio = debt / equity;
  const capped = Math.min(ratio, 3);

  return (
    <section className="mx-auto max-w-2xl px-6 py-8">
      <h2 className="mb-6 text-center font-serif text-3xl text-dossier-cream">
        Debt-to-Equity
      </h2>
      <Plot
        data={[
          {
            type: "indicator" as const,
            mode: "gauge+number" as const,
            value: capped,
            number: {
              font: { color: "#f5f0e8", size: 40, family: "Inter" },
              suffix: "x",
              valueformat: ".2f",
            },
            gauge: {
              axis: {
                range: [0, 3],
                tickwidth: 1,
                tickcolor: "#2a2a2a",
                tickfont: { color: "#a0a0a0" },
              },
              bar: { color: "#c9a84c", thickness: 0.6 },
              bgcolor: "#1e1e1e",
              bordercolor: "#2a2a2a",
              steps: [
                { range: [0, 0.5], color: "rgba(22, 163, 74, 0.15)" },
                { range: [0.5, 1.5], color: "rgba(201, 168, 76, 0.15)" },
                { range: [1.5, 3], color: "rgba(185, 28, 28, 0.15)" },
              ],
              threshold: {
                line: { color: "#f5f0e8", width: 2 },
                thickness: 0.8,
                value: capped,
              },
            },
          },
        ]}
        layout={{
          paper_bgcolor: "transparent",
          plot_bgcolor: "transparent",
          font: { color: "#f5f0e8" },
          height: 280,
          margin: { t: 20, r: 30, b: 20, l: 30 },
        }}
        config={plotlyConfig}
        className="w-full"
      />
    </section>
  );
}
