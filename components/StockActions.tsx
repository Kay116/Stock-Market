"use client";

import { Bookmark, BookmarkCheck, Plus, Check } from "lucide-react";
import { useAppData } from "@/lib/store";
import { useWatchlist } from "@/lib/useWatchlist";

export function StockActions({ symbol, name }: { symbol: string; name: string }) {
  const { isInPortfolio, toggleInPortfolio } = useAppData();
  const { isWatchlisted, toggleWatchlist, isLoggedIn, isPaid } = useWatchlist();
  const watchlisted = isWatchlisted(symbol);
  const inPortfolio = isInPortfolio(symbol);

  const watchlistLabel = !isLoggedIn ? "Watchlist" : !isPaid ? "Watchlist" : watchlisted ? "Watchlisted" : "Watchlist";

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => toggleWatchlist({ symbol, name })}
        title={
          !isLoggedIn
            ? "Log in to save stocks to your watchlist"
            : !isPaid
              ? "Upgrade to save stocks to your watchlist"
              : undefined
        }
        className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
          watchlisted
            ? "border-violet-200 bg-violet-50 text-violet-600 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-400"
            : "border-gray-200 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        }`}
      >
        {watchlisted ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
        {watchlistLabel}
      </button>

      <button
        onClick={() =>
          toggleInPortfolio({
            symbol,
            name,
            investDate: new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
          })
        }
        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          inPortfolio
            ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
            : "bg-violet-600 text-white hover:bg-violet-700"
        }`}
      >
        {inPortfolio ? <Check size={16} /> : <Plus size={16} />}
        {inPortfolio ? "In Portfolio" : "Add to Portfolio"}
      </button>
    </div>
  );
}
