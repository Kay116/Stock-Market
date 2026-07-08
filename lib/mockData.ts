export type TickerCard = {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
  icon: "apple" | "google" | "spotify" | "microsoft";
};

// Fallback/display data. Symbols are real, live-quotable tickers so the
// cards can be upgraded to live Finnhub prices (see useQuotes / TickerCards).
export const tickerCards: TickerCard[] = [
  { symbol: "AAPL", name: "Apple Inc", price: 15238.0, changePct: 5.9, icon: "apple" },
  { symbol: "GOOGL", name: "Alphabet Inc", price: 6842.0, changePct: 5.9, icon: "google" },
  { symbol: "SPOT", name: "Spotify Technology SA", price: 12238.0, changePct: -5.9, icon: "spotify" },
  { symbol: "MSFT", name: "Microsoft Corp", price: 9420.0, changePct: 3.4, icon: "microsoft" },
];

export const portfolio = {
  value: 17580.0,
  changePct: 5.9,
  profit: 4790.0,
};

export type StatPoint = { date: string; value: number };

export const statistics: StatPoint[] = [
  { date: "Dec 2", value: 24000 },
  { date: "Dec 3", value: 27500 },
  { date: "Dec 4", value: 23000 },
  { date: "Dec 5", value: 29000 },
  { date: "Dec 6", value: 25500 },
  { date: "Dec 7", value: 34000 },
  { date: "Dec 8", value: 30500 },
];

export type StockRow = {
  symbol: string;
  name: string;
  icon: "apple" | "google" | "spotify" | "microsoft";
  investDate: string;
  volume: string;
  changePct: number;
  price: number;
};

export const myStock: StockRow[] = [
  { symbol: "AAPL", name: "Apple Inc", icon: "apple", investDate: "Feb 22, 2024", volume: "7.10B", changePct: 5.9, price: 19.3 },
  { symbol: "MSFT", name: "Microsoft Corp", icon: "microsoft", investDate: "Feb 17, 2024", volume: "2.10B", changePct: -2.9, price: 23.3 },
  { symbol: "GOOGL", name: "Alphabet Inc", icon: "google", investDate: "Jan 30, 2024", volume: "5.40B", changePct: 4.2, price: 14.6 },
  { symbol: "SPOT", name: "Spotify Technology SA", icon: "spotify", investDate: "Jan 12, 2024", volume: "1.80B", changePct: -1.3, price: 31.9 },
];
