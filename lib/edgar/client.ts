import { EDGAR_USER_AGENT, EDGAR_RATE_LIMIT_MS } from "@/lib/constants";

let lastRequestTime = 0;

async function rateLimit() {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < EDGAR_RATE_LIMIT_MS) {
    await new Promise((resolve) =>
      setTimeout(resolve, EDGAR_RATE_LIMIT_MS - elapsed)
    );
  }
  lastRequestTime = Date.now();
}

export async function edgarFetch<T>(url: string): Promise<T> {
  await rateLimit();

  const response = await fetch(url, {
    headers: {
      "User-Agent": EDGAR_USER_AGENT,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `EDGAR API error: ${response.status} ${response.statusText} for ${url}`
    );
  }

  return response.json();
}
