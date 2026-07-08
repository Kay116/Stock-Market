"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { useQuotes } from "@/lib/useQuotes";
import { useUser } from "@/lib/useUser";
import { StockAvatar } from "./StockAvatar";

type SearchResult = {
  description: string;
  displaySymbol: string;
  symbol: string;
  type: string;
};

export function TopBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        const body = await res.json();
        if (!res.ok) throw new Error(body.error ?? "Search failed");
        setResults(body.results ?? []);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Search failed");
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const previewSymbols = results.slice(0, 5).map((r) => r.symbol);
  const { quotes } = useQuotes(previewSymbols, 30000);
  const { user, isLoading: userLoading } = useUser();

  return (
    <div className="flex items-center gap-4 border-b border-gray-100 bg-white px-8 py-4 dark:border-gray-800 dark:bg-gray-900">
      <div ref={containerRef} className="relative w-full max-w-sm">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          placeholder="Search stocks..."
          className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-violet-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
        />

        {open && query.trim() && (
          <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-gray-100 bg-white p-2 shadow-lg dark:border-gray-800 dark:bg-gray-900">
            {loading && (
              <p className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500">Searching…</p>
            )}
            {!loading && error && <p className="px-3 py-2 text-xs text-red-500">{error}</p>}
            {!loading && !error && results.length === 0 && (
              <p className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500">
                No matching stocks found.
              </p>
            )}
            {!loading &&
              results.map((r) => {
                const quote = quotes[r.symbol];
                const positive = (quote?.dp ?? 0) >= 0;
                return (
                  <Link
                    key={r.symbol}
                    href={`/stock/${r.symbol}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <StockAvatar symbol={r.symbol} size={32} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {r.symbol}
                      </span>
                      <span className="block truncate text-xs text-gray-400 dark:text-gray-500">
                        {r.description}
                      </span>
                    </span>
                    {quote && (
                      <span className="shrink-0 text-right">
                        <span className="block text-sm font-semibold text-gray-900 dark:text-gray-100">
                          ${quote.c.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                        <span
                          className={`block text-xs font-medium ${
                            positive ? "text-emerald-500" : "text-red-500"
                          }`}
                        >
                          {positive ? "↑" : "↓"} {Math.abs(quote.dp ?? 0).toFixed(2)}%
                        </span>
                      </span>
                    )}
                  </Link>
                );
              })}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button className="relative text-gray-400 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-200">
          <Bell size={20} />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        {!userLoading && !user && (
          <Link
            href="/login"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            Log in
          </Link>
        )}
        {user && (
          <Link
            href="/account"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-semibold text-white"
            title={user.email}
          >
            {user.email?.[0]?.toUpperCase() ?? "?"}
          </Link>
        )}
      </div>
    </div>
  );
}
