import Anthropic from "@anthropic-ai/sdk";
import type { CompanyFinancials, AnnualMetric } from "@/lib/edgar/types";
import type { AIAnalysis } from "./types";
import { formatCurrency } from "@/lib/format";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function formatMetricTable(label: string, metrics: AnnualMetric[]): string {
  if (!metrics.length) return "";
  const rows = metrics
    .map((m) => `  FY${m.year}: ${formatCurrency(m.value)}`)
    .join("\n");
  return `${label}:\n${rows}`;
}

function formatEpsTable(metrics: AnnualMetric[]): string {
  if (!metrics.length) return "";
  const rows = metrics
    .map((m) => `  FY${m.year}: $${m.value.toFixed(2)}`)
    .join("\n");
  return `EPS (Diluted):\n${rows}`;
}

function buildPrompt(financials: CompanyFinancials): string {
  const sections = [
    formatMetricTable("Revenue (Annual)", financials.revenue),
    formatMetricTable("Net Income (Annual)", financials.netIncome),
    formatMetricTable("Gross Profit (Annual)", financials.grossProfit),
    formatMetricTable("Operating Income (Annual)", financials.operatingIncome),
    formatMetricTable("Total Assets", financials.totalAssets),
    formatMetricTable("Total Liabilities", financials.totalLiabilities),
    formatMetricTable("Stockholders' Equity", financials.stockholdersEquity),
    formatMetricTable("Long-Term Debt", financials.longTermDebt),
    formatMetricTable("Cash & Equivalents", financials.cash),
    formatEpsTable(financials.eps),
    formatMetricTable("Operating Cash Flow", financials.operatingCashFlow),
    formatMetricTable("R&D Expense", financials.researchAndDevelopment),
  ]
    .filter(Boolean)
    .join("\n\n");

  return `You are a financial analyst writing for retail investors and finance students. Analyze the following SEC EDGAR data for ${financials.name} (${financials.ticker}).

CRITICAL: Only reference numbers that appear in the data below. Do NOT hallucinate, estimate, or invent any financial figures. If data is missing for a metric, say so.

=== FINANCIAL DATA (from SEC EDGAR filings, all values in USD) ===

${sections}

Industry: ${financials.sicDescription || "Not specified"}

=== INSTRUCTIONS ===

Respond ONLY with valid JSON in this exact format (no markdown, no code blocks, just raw JSON):

{
  "summary": ["bullet 1", "bullet 2", "bullet 3", "bullet 4"],
  "investmentType": "Growth",
  "investmentRationale": "One to two sentence explanation",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "risks": ["risk 1", "risk 2", "risk 3"],
  "outlook": "One to two sentence forward-looking statement"
}

Rules:
- "summary" should contain 4-6 bullet points about the company's financial health
- "investmentType" must be exactly one of: "Growth", "Value", "Dividend", "Speculative", "Avoid"
- Use plain language a college student can understand — no jargon
- Reference specific dollar amounts from the data above
- Classify based on: revenue growth trajectory, profit margins, debt levels, and earnings consistency
- Each bullet should be one clear sentence`;
}

function parseAnalysis(text: string): AIAnalysis {
  let cleaned = text.trim();
  // Remove markdown code blocks if present
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  }

  const parsed = JSON.parse(cleaned);

  return {
    summary: parsed.summary || [],
    investmentType: parsed.investmentType || "Speculative",
    investmentRationale: parsed.investmentRationale || "",
    strengths: parsed.strengths || [],
    risks: parsed.risks || [],
    outlook: parsed.outlook || "",
  };
}

export async function analyzeCompany(
  financials: CompanyFinancials
): Promise<AIAnalysis> {
  const prompt = buildPrompt(financials);

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1500,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content
    .filter((c): c is Anthropic.TextBlock => c.type === "text")
    .map((c) => c.text)
    .join("");

  return parseAnalysis(text);
}
