import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { analyzeCompany } from "@/lib/ai/analyze";
import type { CompanyFinancials } from "@/lib/edgar/types";

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { financials } = (await request.json()) as {
      financials: CompanyFinancials;
    };

    if (!financials || !financials.ticker) {
      return NextResponse.json(
        { error: "Missing financial data" },
        { status: 400 }
      );
    }

    const analysis = await analyzeCompany(financials);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze company" },
      { status: 500 }
    );
  }
}
