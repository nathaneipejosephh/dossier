"use client";

import { CinematicNumber } from "@/components/ui/cinematic-number";
import { formatPercentChange } from "@/lib/format";

interface MetricCardProps {
  label: string;
  value: number;
  previousValue?: number;
}

export function MetricCard({ label, value, previousValue }: MetricCardProps) {
  const hasChange = previousValue !== undefined && previousValue !== 0;
  const isPositive = hasChange ? value >= previousValue : true;

  return (
    <div className="flex flex-col items-center gap-2 p-6 text-center">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-dossier-silver">
        {label}
      </span>
      <CinematicNumber
        value={value}
        className="font-serif text-metric text-dossier-gold"
      />
      {hasChange && (
        <span
          className={`text-sm font-medium ${
            isPositive ? "text-dossier-green" : "text-dossier-red"
          }`}
        >
          {isPositive ? "\u2191" : "\u2193"}{" "}
          {formatPercentChange(value, previousValue)}
        </span>
      )}
    </div>
  );
}
