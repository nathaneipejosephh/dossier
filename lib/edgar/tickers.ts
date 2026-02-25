import { EDGAR_TICKERS_URL } from "@/lib/constants";
import { edgarFetch } from "./client";
import type { EdgarTickerEntry } from "./types";

interface TickerLookup {
  ticker: string;
  name: string;
  cik: number;
}

let tickerCache: TickerLookup[] | null = null;

async function getTickerList(): Promise<TickerLookup[]> {
  if (tickerCache) return tickerCache;

  const data =
    await edgarFetch<Record<string, EdgarTickerEntry>>(EDGAR_TICKERS_URL);

  tickerCache = Object.values(data).map((entry) => ({
    ticker: entry.ticker.toUpperCase(),
    name: entry.title,
    cik: entry.cik_str,
  }));

  return tickerCache;
}

export function padCik(cik: number): string {
  return String(cik).padStart(10, "0");
}

export async function lookupCik(
  ticker: string
): Promise<TickerLookup | null> {
  const list = await getTickerList();
  const normalized = ticker.toUpperCase().trim();
  return list.find((entry) => entry.ticker === normalized) || null;
}

export async function searchCompanies(query: string): Promise<TickerLookup[]> {
  const list = await getTickerList();
  const q = query.toUpperCase().trim();
  if (!q) return [];

  const exactTicker: TickerLookup[] = [];
  const tickerStartsWith: TickerLookup[] = [];
  const nameContains: TickerLookup[] = [];

  for (const entry of list) {
    if (entry.ticker === q) {
      exactTicker.push(entry);
    } else if (entry.ticker.startsWith(q)) {
      tickerStartsWith.push(entry);
    } else if (entry.name.toUpperCase().includes(q)) {
      nameContains.push(entry);
    }
  }

  return [...exactTicker, ...tickerStartsWith, ...nameContains].slice(0, 8);
}
