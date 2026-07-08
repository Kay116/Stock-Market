"use client";

import { ArrowUpDown, X } from "lucide-react";
import { useAppData } from "@/lib/store";
import { useQuotes } from "@/lib/useQuotes";
import { StockAvatar } from "./StockAvatar";

const COLUMNS = ["Name Stock", "Invest Date", "Volume", "Change", "Price/stock"];

export function StockTable() {
  const { portfolio, toggleInPortfolio } = useAppData();
  const { quotes } = useQuotes(portfolio.map((p) => p.symbol));

  if (portfolio.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">My Stock</h3>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Nothing in your portfolio yet. Find a stock and hit &quot;Add to Portfolio&quot; on its page.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">My Stock</h3>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800">
              {COLUMNS.map((col) => (
                <th
                  key={col}
                  className="whitespace-nowrap px-3 py-3 text-left text-xs font-medium text-gray-400 dark:text-gray-500"
                >
                  <span className="inline-flex items-center gap-1">
                    {col}
                    <ArrowUpDown size={12} />
                  </span>
                </th>
              ))}
              <th className="w-8" />
            </tr>
          </thead>
          <tbody>
            {portfolio.map((row) => {
              const quote = quotes[row.symbol];
              const positive = (quote?.dp ?? 0) >= 0;
              return (
                <tr key={row.symbol} className="border-b border-gray-50 last:border-0 dark:border-gray-800/60">
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <StockAvatar symbol={row.symbol} />
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{row.symbol}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{row.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-sm text-gray-600 dark:text-gray-400">{row.investDate}</td>
                  <td className="px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {row.volume ?? "—"}
                  </td>
                  <td className="px-3 py-4">
                    {quote ? (
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                          positive
                            ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400"
                        }`}
                      >
                        {positive ? "↑" : "↓"} {Math.abs(quote.dp ?? 0).toFixed(2)}%
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400 dark:text-gray-500">—</span>
                    )}
                  </td>
                  <td className="px-3 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                    {quote ? `$${quote.c.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "—"}
                  </td>
                  <td className="px-3 py-4">
                    <button
                      onClick={() => toggleInPortfolio(row)}
                      className="text-gray-300 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400"
                      title="Remove from portfolio"
                    >
                      <X size={16} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
