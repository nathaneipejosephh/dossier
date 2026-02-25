import { EDGAR_BASE, FINANCIAL_TAGS } from "@/lib/constants";
import { edgarFetch } from "./client";
import { lookupCik, padCik } from "./tickers";
import type {
  EdgarCompanyFacts,
  EdgarSubmissions,
  EdgarFact,
  EdgarFactUnit,
  AnnualMetric,
  RecentFiling,
  CompanyFinancials,
} from "./types";

function extractAnnualMetric(
  gaapFacts: Record<string, EdgarFact> | undefined,
  tagPriority: readonly string[]
): AnnualMetric[] {
  if (!gaapFacts) return [];

  let entries: EdgarFactUnit[] = [];

  for (const tag of tagPriority) {
    const fact = gaapFacts[tag];
    if (fact) {
      const units = fact.units;
      entries = units["USD"] || units["USD/shares"] || [];
      if (entries.length > 0) break;
    }
  }

  if (!entries.length) return [];

  const annual = entries.filter(
    (e) => e.form === "10-K" && e.fp === "FY"
  );

  const byEnd = new Map<string, EdgarFactUnit>();
  for (const e of annual) {
    const existing = byEnd.get(e.end);
    if (!existing || e.filed > existing.filed) {
      byEnd.set(e.end, e);
    }
  }

  return Array.from(byEnd.values())
    .sort((a, b) => a.end.localeCompare(b.end))
    .slice(-5)
    .map((e) => ({
      year: e.fy,
      endDate: e.end,
      value: e.val,
    }));
}

function extractRecentFilings(
  submissions: EdgarSubmissions
): RecentFiling[] {
  const recent = submissions.filings.recent;
  const filings: RecentFiling[] = [];
  const cik = submissions.cik.replace(/^0+/, "");

  for (let i = 0; i < Math.min(recent.form.length, 50); i++) {
    const form = recent.form[i];
    if (!["10-K", "10-Q", "8-K"].includes(form)) continue;

    filings.push({
      form,
      date: recent.filingDate[i],
      description: recent.primaryDocDescription?.[i] || form,
      url: `https://www.sec.gov/Archives/edgar/data/${cik}/${recent.accessionNumber[i].replace(/-/g, "")}/${recent.primaryDocument[i]}`,
    });

    if (filings.length >= 10) break;
  }

  return filings;
}

export async function fetchCompanyFinancials(
  ticker: string
): Promise<CompanyFinancials> {
  const lookup = await lookupCik(ticker);
  if (!lookup) {
    throw new Error(`Ticker "${ticker}" not found`);
  }

  const paddedCik = padCik(lookup.cik);

  const [facts, submissions] = await Promise.all([
    edgarFetch<EdgarCompanyFacts>(
      `${EDGAR_BASE}/api/xbrl/companyfacts/CIK${paddedCik}.json`
    ),
    edgarFetch<EdgarSubmissions>(
      `${EDGAR_BASE}/submissions/CIK${paddedCik}.json`
    ),
  ]);

  const gaap = facts.facts["us-gaap"];

  return {
    cik: lookup.cik,
    ticker: lookup.ticker,
    name: facts.entityName || lookup.name,
    sicDescription: submissions.sicDescription || "",
    website: submissions.website || "",
    fiscalYearEnd: submissions.fiscalYearEnd || "",
    revenue: extractAnnualMetric(gaap, FINANCIAL_TAGS.revenue),
    netIncome: extractAnnualMetric(gaap, FINANCIAL_TAGS.netIncome),
    grossProfit: extractAnnualMetric(gaap, FINANCIAL_TAGS.grossProfit),
    operatingIncome: extractAnnualMetric(gaap, FINANCIAL_TAGS.operatingIncome),
    totalAssets: extractAnnualMetric(gaap, FINANCIAL_TAGS.totalAssets),
    totalLiabilities: extractAnnualMetric(
      gaap,
      FINANCIAL_TAGS.totalLiabilities
    ),
    stockholdersEquity: extractAnnualMetric(
      gaap,
      FINANCIAL_TAGS.stockholdersEquity
    ),
    longTermDebt: extractAnnualMetric(gaap, FINANCIAL_TAGS.longTermDebt),
    shortTermDebt: extractAnnualMetric(gaap, FINANCIAL_TAGS.shortTermDebt),
    cash: extractAnnualMetric(gaap, FINANCIAL_TAGS.cash),
    eps: extractAnnualMetric(gaap, FINANCIAL_TAGS.eps),
    operatingCashFlow: extractAnnualMetric(
      gaap,
      FINANCIAL_TAGS.operatingCashFlow
    ),
    researchAndDevelopment: extractAnnualMetric(
      gaap,
      FINANCIAL_TAGS.researchAndDevelopment
    ),
    recentFilings: extractRecentFilings(submissions),
  };
}
