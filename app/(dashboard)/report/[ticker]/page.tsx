"use client";

import { useEffect, useState, use } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ReportHero } from "@/components/report/report-hero";
import { MetricsShowcase } from "@/components/report/metrics-showcase";
import { AISummary } from "@/components/report/ai-summary";
import { RevenueChart } from "@/components/report/revenue-chart";
import { IncomeChart } from "@/components/report/income-chart";
import { DebtGauge } from "@/components/report/debt-gauge";
import { FilingTimeline } from "@/components/report/filing-timeline";
import { PdfExportButton } from "@/components/report/pdf-export-button";
import { ReportSkeleton } from "@/components/report/report-skeleton";
import type { CompanyFinancials } from "@/lib/edgar/types";
import type { AIAnalysis } from "@/lib/ai/types";

export default function ReportPage({
  params,
}: {
  params: Promise<{ ticker: string }>;
}) {
  const { ticker } = use(params);
  const [financials, setFinancials] = useState<CompanyFinancials | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/edgar/company/${ticker}`);
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to fetch company data");
        }
        const data: CompanyFinancials = await res.json();
        setFinancials(data);
        setLoading(false);

        // Now fetch AI analysis
        setAnalysisLoading(true);
        try {
          const analysisRes = await fetch("/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ financials: data }),
          });
          if (analysisRes.ok) {
            const analysisData: AIAnalysis = await analysisRes.json();
            setAnalysis(analysisData);
          }
        } catch {
          // AI analysis failure is non-fatal
          console.error("AI analysis failed");
        } finally {
          setAnalysisLoading(false);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
        setLoading(false);
      }
    }

    fetchData();
  }, [ticker]);

  if (loading) return <ReportSkeleton />;

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6">
        <h2 className="font-serif text-3xl text-dossier-cream">
          Something went wrong
        </h2>
        <p className="text-dossier-silver">{error}</p>
        <a
          href="/search"
          className="mt-4 rounded-full border border-dossier-ash px-6 py-2.5 text-sm text-dossier-cream transition-colors hover:border-dossier-gold/40"
        >
          Try another search
        </a>
      </div>
    );
  }

  if (!financials) return null;

  return (
    <>
      <div id="report-content">
        <ReportHero
          name={financials.name}
          ticker={financials.ticker}
          sicDescription={financials.sicDescription}
        />

        <ScrollReveal>
          <MetricsShowcase financials={financials} />
        </ScrollReveal>

        {analysis && (
          <ScrollReveal direction="left">
            <AISummary analysis={analysis} />
          </ScrollReveal>
        )}

        {analysisLoading && !analysis && (
          <div className="mx-auto max-w-4xl px-6 py-16">
            <div className="glass animate-pulse rounded-2xl p-8 space-y-4">
              <div className="h-8 w-48 mx-auto rounded bg-dossier-smoke" />
              <div className="h-10 w-32 mx-auto rounded-full bg-dossier-smoke" />
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-5 w-full rounded bg-dossier-smoke" />
              ))}
            </div>
          </div>
        )}

        <ScrollReveal>
          <RevenueChart data={financials.revenue} />
        </ScrollReveal>

        <ScrollReveal>
          <IncomeChart data={financials.netIncome} />
        </ScrollReveal>

        <ScrollReveal>
          <DebtGauge financials={financials} />
        </ScrollReveal>

        <ScrollReveal direction="right">
          <FilingTimeline filings={financials.recentFilings} />
        </ScrollReveal>
      </div>

      <PdfExportButton ticker={financials.ticker} />
    </>
  );
}
