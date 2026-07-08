"use client";

import Link from "next/link";
import { ArrowDown, ArrowUp, Bookmark, Lock, X } from "lucide-react";
import { useWatchlist } from "@/lib/useWatchlist";
import { useQuotes } from "@/lib/useQuotes";
import { StockAvatar } from "@/components/StockAvatar";

function GatedState({
  title,
  message,
  ctaHref,
  ctaLabel,
}: {
  title: string;
  message: string;
  ctaHref: string;
  ctaLabel: string;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <Lock size={28} className="text-gray-300 dark:text-gray-600" />
      <h1 className="mt-3 text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h1>
      <p className="mt-1 max-w-sm text-sm text-gray-500 dark:text-gray-400">{message}</p>
      <Link
        href={ctaHref}
        className="mt-4 rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}

export default function WatchlistPage() {
  const { watchlist, toggleWatchlist, loading, isLoggedIn, isPaid } = useWatchlist();
  const { quotes } = useQuotes(watchlist.map((w) => w.symbol));

  if (loading) {
    return <div className="p-10 text-center text-sm text-gray-400 dark:text-gray-500">Loading…</div>;
  }

  if (!isLoggedIn) {
    return (
      <GatedState
        title="Log in to see your watchlist"
        message="Create a free account or log in to start tracking stocks."
        ctaHref="/login?next=/watchlist"
        ctaLabel="Log in"
      />
    );
  }

  if (!isPaid) {
    return (
      <GatedState
        title="Watchlist is a Paid feature"
        message="Upgrade to the Paid plan ($20/mo) to save stocks to your watchlist."
        ctaHref="/pricing"
        ctaLabel="Upgrade"
      />
    );
  }

  if (watchlist.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Bookmark size={28} className="text-gray-300 dark:text-gray-600" />
        <h1 className="mt-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
          Your watchlist is empty
        </h1>
        <p className="mt-1 max-w-sm text-sm text-gray-500 dark:text-gray-400">
          Search for a stock and hit &quot;Watchlist&quot; on its page to start tracking it here.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h1 className="text-base font-semibold text-gray-900 dark:text-gray-100">Watchlist</h1>

      <div className="mt-4 flex flex-col gap-1">
        {watchlist.map((entry) => {
          const quote = quotes[entry.symbol];
          const positive = (quote?.dp ?? 0) >= 0;
          return (
            <div
              key={entry.symbol}
              className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/60"
            >
              <Link href={`/stock/${entry.symbol}`} className="flex flex-1 items-center gap-3 min-w-0">
                <StockAvatar symbol={entry.symbol} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {entry.symbol}
                  </p>
                  <p className="truncate text-xs text-gray-400 dark:text-gray-500">{entry.name}</p>
                </div>
              </Link>

              {quote ? (
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    ${quote.c.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                  <p
                    className={`flex items-center justify-end gap-1 text-xs font-medium ${
                      positive ? "text-emerald-500" : "text-red-500"
                    }`}
                  >
                    {positive ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                    {Math.abs(quote.dp ?? 0).toFixed(2)}%
                  </p>
                </div>
              ) : (
                <p className="text-xs text-gray-400 dark:text-gray-500">Loading…</p>
              )}

              <button
                onClick={() => toggleWatchlist(entry)}
                className="ml-2 text-gray-300 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400"
                title="Remove from watchlist"
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
