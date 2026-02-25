import type { InvestmentType } from "@/lib/constants";

export interface AIAnalysis {
  summary: string[];
  investmentType: InvestmentType;
  investmentRationale: string;
  strengths: string[];
  risks: string[];
  outlook: string;
}
