"use client";

import dynamic from "next/dynamic";
import { plotlyLayout, plotlyConfig } from "@/lib/charts/config";
import type { AnnualMetric } from "@/lib/edgar/types";

const Plot = dynamic(() => import("react-plotly.js"), {
  ssr: false,
  loading: () => (
    <div className="h-80 animate-pulse rounded-xl bg-dossier-charcoal/30" />
  ),
});

interface RevenueChartProps {
  data: AnnualMetric[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  if (!data.length) return null;

  return (
    <section className="mx-auto max-w-4xl px-6 py-8">
      <h2 className="mb-6 text-center font-serif text-3xl text-dossier-cream">
        Revenue
      </h2>
      <Plot
        data={[
          {
            x: data.map((d) => `FY${d.year}`),
            y: data.map((d) => d.value),
            type: "bar" as const,
            marker: {
              color: "rgba(201, 168, 76, 0.8)",
              line: { color: "rgba(201, 168, 76, 1)", width: 1 },
            },
            hovertemplate: "%{x}<br>$%{y:,.0f}<extra></extra>",
          },
        ]}
        layout={{
          ...plotlyLayout,
          height: 350,
          yaxis: {
            ...(plotlyLayout.yaxis as object),
            title: { text: "USD", font: { color: "#a0a0a0", size: 12 } },
          },
        }}
        config={plotlyConfig}
        className="w-full"
      />
    </section>
  );
}
