"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { myStock as seedPortfolio } from "./mockData";

export type PortfolioEntry = { symbol: string; name: string; investDate: string; volume?: string };

const PORTFOLIO_KEY = "marketcap:portfolio";

const seedPortfolioEntries: PortfolioEntry[] = seedPortfolio.map((s) => ({
  symbol: s.symbol,
  name: s.name,
  investDate: s.investDate,
  volume: s.volume,
}));

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

type AppDataContextValue = {
  portfolio: PortfolioEntry[];
  isInPortfolio: (symbol: string) => boolean;
  toggleInPortfolio: (entry: PortfolioEntry) => void;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [portfolio, setPortfolio] = useState<PortfolioEntry[]>(seedPortfolioEntries);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPortfolio(readStorage(PORTFOLIO_KEY, seedPortfolioEntries));
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(portfolio));
  }, [portfolio, hydrated]);

  const isInPortfolio = (symbol: string) => portfolio.some((p) => p.symbol === symbol);
  const toggleInPortfolio = (entry: PortfolioEntry) => {
    setPortfolio((prev) =>
      prev.some((p) => p.symbol === entry.symbol)
        ? prev.filter((p) => p.symbol !== entry.symbol)
        : [...prev, entry]
    );
  };

  return (
    <AppDataContext.Provider value={{ portfolio, isInPortfolio, toggleInPortfolio }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
}
