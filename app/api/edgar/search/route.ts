import { NextRequest, NextResponse } from "next/server";
import { searchCompanies } from "@/lib/edgar/tickers";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q");
  if (!q || q.trim().length < 1) {
    return NextResponse.json([]);
  }

  try {
    const results = await searchCompanies(q);
    return NextResponse.json(results);
  } catch {
    return NextResponse.json(
      { error: "Failed to search companies" },
      { status: 502 }
    );
  }
}
