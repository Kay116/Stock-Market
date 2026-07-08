"use client";

import useSWR from "swr";

export type LiveQuote = {
  c: number;
  d: number | null;
  dp: number | null;
};

type QuotesResponse = { quotes: Record<string, LiveQuote | null> };

const fetcher = (url: string) =>
  fetch(url).then(async (res) => {
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error ?? `Request failed: ${res.status}`);
    }
    return res.json() as Promise<QuotesResponse>;
  });

export function useQuotes(symbols: string[], refreshIntervalMs = 20000) {
  const key = symbols.length > 0 ? `/api/quotes?symbols=${symbols.join(",")}` : null;

  const { data, error, isLoading } = useSWR<QuotesResponse>(key, fetcher, {
    refreshInterval: refreshIntervalMs,
    revalidateOnFocus: false,
  });

  return {
    quotes: data?.quotes ?? {},
    error: error as Error | undefined,
    isLoading,
  };
}
