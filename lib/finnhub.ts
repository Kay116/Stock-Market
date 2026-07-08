import "server-only";
import { z } from "zod";

const FINNHUB_BASE_URL = "https://finnhub.io/api/v1";

const quoteSchema = z.object({
  c: z.number(), // current price
  d: z.number().nullable(), // change
  dp: z.number().nullable(), // percent change
  h: z.number(), // high
  l: z.number(), // low
  o: z.number(), // open
  pc: z.number(), // previous close
  t: z.number(), // timestamp
});

export type Quote = z.infer<typeof quoteSchema>;

function getApiKey(): string {
  const key = process.env.FINNHUB_API_KEY;
  if (!key) {
    throw new Error(
      "FINNHUB_API_KEY is not set. Add it to .env.local (see .env.example)."
    );
  }
  return key;
}

export async function getQuote(symbol: string): Promise<Quote> {
  const url = `${FINNHUB_BASE_URL}/quote?symbol=${encodeURIComponent(symbol)}&token=${getApiKey()}`;
  const res = await fetch(url, { next: { revalidate: 15 } });

  if (!res.ok) {
    throw new Error(`Finnhub quote request failed for ${symbol}: ${res.status}`);
  }

  const json = await res.json();
  const parsed = quoteSchema.safeParse(json);
  if (!parsed.success) {
    throw new Error(`Unexpected Finnhub quote shape for ${symbol}: ${parsed.error.message}`);
  }

  // Finnhub returns all-zero fields for an unknown/unsupported symbol instead of an error.
  if (parsed.data.c === 0 && parsed.data.pc === 0) {
    throw new Error(`No quote data returned for ${symbol} (invalid or delisted symbol?)`);
  }

  return parsed.data;
}

export async function getQuotes(symbols: string[]): Promise<Record<string, Quote | null>> {
  const entries = await Promise.all(
    symbols.map(async (symbol) => {
      try {
        return [symbol, await getQuote(symbol)] as const;
      } catch {
        return [symbol, null] as const;
      }
    })
  );
  return Object.fromEntries(entries);
}

const searchResultSchema = z.object({
  count: z.number(),
  result: z.array(
    z.object({
      description: z.string(),
      displaySymbol: z.string(),
      symbol: z.string(),
      type: z.string(),
    })
  ),
});

export type SymbolSearchResult = z.infer<typeof searchResultSchema>["result"][number];

export async function searchSymbols(query: string): Promise<SymbolSearchResult[]> {
  const url = `${FINNHUB_BASE_URL}/search?q=${encodeURIComponent(query)}&token=${getApiKey()}`;
  const res = await fetch(url, { next: { revalidate: 60 } });

  if (!res.ok) {
    throw new Error(`Finnhub search request failed: ${res.status}`);
  }

  const json = await res.json();
  const parsed = searchResultSchema.safeParse(json);
  if (!parsed.success) {
    throw new Error(`Unexpected Finnhub search shape: ${parsed.error.message}`);
  }

  // Prefer plain common stock over warrants/preferred/foreign share classes for a cleaner list.
  return parsed.data.result
    .filter((r) => r.type === "Common Stock" && !r.symbol.includes("."))
    .slice(0, 8);
}

const profileSchema = z.object({
  name: z.string().optional().default(""),
  exchange: z.string().optional().default(""),
  logo: z.string().optional().default(""),
  marketCapitalization: z.number().optional(), // in millions USD
  ticker: z.string().optional().default(""),
});

export type CompanyProfile = z.infer<typeof profileSchema>;

export async function getProfile(symbol: string): Promise<CompanyProfile | null> {
  const url = `${FINNHUB_BASE_URL}/stock/profile2?symbol=${encodeURIComponent(symbol)}&token=${getApiKey()}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return null;

  const json = await res.json();
  if (!json || Object.keys(json).length === 0) return null;

  const parsed = profileSchema.safeParse(json);
  return parsed.success ? parsed.data : null;
}

const basicFinancialsSchema = z.object({
  metric: z
    .object({
      peBasicExclExtraTTM: z.number().optional(),
      "52WeekHigh": z.number().optional(),
      "52WeekLow": z.number().optional(),
      "10DayAverageTradingVolume": z.number().optional(),
    })
    .partial()
    .default({}),
});

export type BasicFinancials = z.infer<typeof basicFinancialsSchema>["metric"];

export async function getBasicFinancials(symbol: string): Promise<BasicFinancials | null> {
  const url = `${FINNHUB_BASE_URL}/stock/metric?symbol=${encodeURIComponent(symbol)}&metric=all&token=${getApiKey()}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return null;

  const json = await res.json();
  const parsed = basicFinancialsSchema.safeParse(json);
  return parsed.success ? parsed.data.metric : null;
}

const newsItemSchema = z.object({
  id: z.number(),
  headline: z.string(),
  source: z.string(),
  url: z.string(),
  datetime: z.number(), // unix seconds
  image: z.string().optional().default(""),
  summary: z.string().optional().default(""),
});

export type CompanyNewsItem = z.infer<typeof newsItemSchema>;

export async function getCompanyNews(symbol: string): Promise<CompanyNewsItem[]> {
  const to = new Date();
  const from = new Date(to.getTime() - 14 * 24 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);

  const url = `${FINNHUB_BASE_URL}/company-news?symbol=${encodeURIComponent(symbol)}&from=${fmt(from)}&to=${fmt(to)}&token=${getApiKey()}`;
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) return [];

  const json = await res.json();
  if (!Array.isArray(json)) return [];

  return json
    .map((item) => newsItemSchema.safeParse(item))
    .filter((r): r is { success: true; data: CompanyNewsItem } => r.success)
    .map((r) => r.data)
    .sort((a, b) => b.datetime - a.datetime)
    .slice(0, 8);
}
