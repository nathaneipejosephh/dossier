export const EDGAR_BASE = "https://data.sec.gov";
export const EDGAR_TICKERS_URL =
  "https://www.sec.gov/files/company_tickers.json";
export const EDGAR_USER_AGENT = "Dossier contact@dossier.app";
export const EDGAR_RATE_LIMIT_MS = 110;

export const REVENUE_TAGS = [
  "RevenueFromContractWithCustomerExcludingAssessedTax",
  "RevenueFromContractWithCustomerIncludingAssessedTax",
  "Revenues",
  "SalesRevenueNet",
] as const;

export const FINANCIAL_TAGS = {
  revenue: REVENUE_TAGS,
  netIncome: ["NetIncomeLoss"] as const,
  grossProfit: ["GrossProfit"] as const,
  operatingIncome: ["OperatingIncomeLoss"] as const,
  totalAssets: ["Assets"] as const,
  totalLiabilities: ["Liabilities"] as const,
  stockholdersEquity: ["StockholdersEquity"] as const,
  longTermDebt: ["LongTermDebtNoncurrent", "LongTermDebt"] as const,
  shortTermDebt: ["ShortTermBorrowings", "DebtCurrent"] as const,
  cash: ["CashAndCashEquivalentsAtCarryingValue"] as const,
  eps: ["EarningsPerShareDiluted", "EarningsPerShareBasic"] as const,
  operatingCashFlow: [
    "NetCashProvidedByUsedInOperatingActivities",
  ] as const,
  researchAndDevelopment: ["ResearchAndDevelopmentExpense"] as const,
} as const;

export const INVESTMENT_TYPES = [
  "Growth",
  "Value",
  "Dividend",
  "Speculative",
  "Avoid",
] as const;

export type InvestmentType = (typeof INVESTMENT_TYPES)[number];
