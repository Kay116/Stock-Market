"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { tickerCards } from "@/lib/mockData";
import { useQuotes } from "@/lib/useQuotes";
import { BrandIcon } from "./BrandIcon";

export function TickerCards() {
  const symbols = tickerCards.map((t) => t.symbol);
  const { quotes, error } = useQuotes(symbols);

  return (
    <div className="flex gap-3 overflow-x-auto pb-1">
      {tickerCards.map((t) => {
        const live = quotes[t.symbol];
        const price = live ? live.c : t.price;
        const changePct = live ? live.dp ?? 0 : t.changePct;
        const positive = changePct >= 0;

        return (
          <div
            key={t.symbol}
            className="flex min-w-[160px] flex-1 flex-col gap-2.5 rounded-xl border border-gray-100 bg-white p-3.5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <div className="flex items-center gap-2">
              <BrandIcon icon={t.icon} size={26} />
              <div>
                <p className="text-xs font-semibold text-gray-900 dark:text-gray-100">{t.symbol}</p>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">{t.name}</p>
              </div>
              {live && (
                <span
                  title="Live price from Finnhub"
                  className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                />
              )}
            </div>
            <div>
              <p className="text-base font-semibold text-gray-900 dark:text-gray-100">
                ${price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
              <p
                className={`mt-0.5 flex items-center gap-1 text-[11px] font-medium ${
                  positive ? "text-emerald-500" : "text-red-500"
                }`}
              >
                {positive ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                {Math.abs(changePct).toFixed(2)}% {live ? "today" : "vs last month"}
              </p>
            </div>
          </div>
        );
      })}
      {error && (
        <p className="self-center text-xs text-red-500">
          Live prices unavailable: {error.message}
        </p>
      )}
    </div>
  );
}
