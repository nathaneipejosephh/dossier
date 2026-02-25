export interface EdgarTickerEntry {
  cik_str: number;
  ticker: string;
  title: string;
}

export interface EdgarFactUnit {
  start?: string;
  end: string;
  val: number;
  accn: string;
  fy: number;
  fp: string;
  form: string;
  filed: string;
  frame?: string;
}

export interface EdgarFact {
  label: string;
  description: string;
  units: Record<string, EdgarFactUnit[]>;
}

export interface EdgarCompanyFacts {
  cik: number;
  entityName: string;
  facts: {
    "us-gaap"?: Record<string, EdgarFact>;
    dei?: Record<string, EdgarFact>;
  };
}

export interface EdgarSubmissions {
  cik: string;
  name: string;
  tickers: string[];
  sicDescription: string;
  website: string;
  category: string;
  fiscalYearEnd: string;
  filings: {
    recent: {
      form: string[];
      filingDate: string[];
      reportDate: string[];
      primaryDocument: string[];
      accessionNumber: string[];
      primaryDocDescription: string[];
    };
  };
}

export interface AnnualMetric {
  year: number;
  endDate: string;
  value: number;
}

export interface RecentFiling {
  form: string;
  date: string;
  description: string;
  url: string;
}

export interface CompanyFinancials {
  cik: number;
  ticker: string;
  name: string;
  sicDescription: string;
  website: string;
  fiscalYearEnd: string;
  revenue: AnnualMetric[];
  netIncome: AnnualMetric[];
  grossProfit: AnnualMetric[];
  operatingIncome: AnnualMetric[];
  totalAssets: AnnualMetric[];
  totalLiabilities: AnnualMetric[];
  stockholdersEquity: AnnualMetric[];
  longTermDebt: AnnualMetric[];
  shortTermDebt: AnnualMetric[];
  cash: AnnualMetric[];
  eps: AnnualMetric[];
  operatingCashFlow: AnnualMetric[];
  researchAndDevelopment: AnnualMetric[];
  recentFilings: RecentFiling[];
}
