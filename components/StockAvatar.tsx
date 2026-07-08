import { BrandIcon } from "./BrandIcon";

const KNOWN_BRANDS: Record<string, "apple" | "google" | "spotify" | "microsoft"> = {
  AAPL: "apple",
  GOOGL: "google",
  SPOT: "spotify",
  MSFT: "microsoft",
};

export function StockAvatar({ symbol, size = 36 }: { symbol: string; size?: number }) {
  const known = KNOWN_BRANDS[symbol.toUpperCase()];
  if (known) return <BrandIcon icon={known} size={size} />;

  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-600 ring-1 ring-black/5 dark:bg-violet-500/10 dark:text-violet-400"
      style={{ width: size, height: size }}
    >
      {symbol.slice(0, 2).toUpperCase()}
    </span>
  );
}
