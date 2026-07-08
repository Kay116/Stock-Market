import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUp, ArrowDown, Newspaper } from "lucide-react";
import { getQuote, getProfile, getBasicFinancials, getCompanyNews } from "@/lib/finnhub";
import { formatMarketCap, formatRelativeTime } from "@/lib/format";
import { StockActions } from "@/components/StockActions";
import { StockAvatar } from "@/components/StockAvatar";

export default async function StockDetailPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  const upperSymbol = symbol.toUpperCase();

  const [quoteResult, profile, financials, news] = await Promise.all([
    getQuote(upperSymbol).catch((error: unknown) => ({
      error: error instanceof Error ? error.message : "Failed to load quote",
    })),
    getProfile(upperSymbol).catch(() => null),
    getBasicFinancials(upperSymbol).catch(() => null),
    getCompanyNews(upperSymbol).catch(() => []),
  ]);

  const quote = "error" in quoteResult ? null : quoteResult;
  const errorMessage = "error" in quoteResult ? quoteResult.error : null;
  const displayName = profile?.name || upperSymbol;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/portfolio"
        className="flex w-fit items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
      >
        <ArrowLeft size={16} />
        Back to Portfolio
      </Link>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {profile?.logo ? (
              <Image
                src={profile.logo}
                alt={displayName}
                width={40}
                height={40}
                className="rounded-full ring-1 ring-black/5"
                unoptimized
              />
            ) : (
              <StockAvatar symbol={upperSymbol} size={40} />
            )}
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">{upperSymbol}</h1>
              <p className="text-sm text-gray-400 dark:text-gray-500">{displayName}</p>
            </div>
          </div>

          <StockActions symbol={upperSymbol} name={displayName} />
        </div>

        {errorMessage || !quote ? (
          <p className="mt-6 text-sm text-red-500">
            Couldn&apos;t load a live quote for {upperSymbol}: {errorMessage}
          </p>
        ) : (
          <>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
                ${quote.c.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
              <span
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-semibold ${
                  (quote.dp ?? 0) >= 0
                    ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                    : "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400"
                }`}
              >
                {(quote.dp ?? 0) >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                {Math.abs(quote.dp ?? 0).toFixed(2)}%
              </span>
              <span
                className={`text-sm font-medium ${
                  (quote.d ?? 0) >= 0 ? "text-emerald-500" : "text-red-500"
                }`}
              >
                {(quote.d ?? 0) >= 0 ? "+" : ""}
                {(quote.d ?? 0).toFixed(2)} today
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Open", value: `$${quote.o.toLocaleString(undefined, { minimumFractionDigits: 2 })}` },
                { label: "Prev Close", value: `$${quote.pc.toLocaleString(undefined, { minimumFractionDigits: 2 })}` },
                { label: "Day High", value: `$${quote.h.toLocaleString(undefined, { minimumFractionDigits: 2 })}` },
                { label: "Day Low", value: `$${quote.l.toLocaleString(undefined, { minimumFractionDigits: 2 })}` },
                { label: "Market Cap", value: formatMarketCap(profile?.marketCapitalization) },
                {
                  label: "P/E Ratio",
                  value: financials?.peBasicExclExtraTTM
                    ? financials.peBasicExclExtraTTM.toFixed(2)
                    : "—",
                },
                {
                  label: "52W High",
                  value: financials?.["52WeekHigh"]
                    ? `$${financials["52WeekHigh"].toLocaleString(undefined, { minimumFractionDigits: 2 })}`
                    : "—",
                },
                { label: "Exchange", value: profile?.exchange || "—" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-gray-100 p-3 dark:border-gray-800"
                >
                  <p className="text-xs text-gray-400 dark:text-gray-500">{stat.label}</p>
                  <p className="mt-1 truncate text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="flex items-center gap-2 text-base font-semibold text-gray-900 dark:text-gray-100">
          <Newspaper size={18} />
          Latest News
        </h2>

        {news.length === 0 ? (
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            No recent news found for {upperSymbol}.
          </p>
        ) : (
          <div className="mt-4 flex flex-col divide-y divide-gray-50 dark:divide-gray-800/60">
            {news.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 hover:bg-gray-50 dark:hover:bg-gray-800/40"
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-800">
                    <Newspaper size={20} className="text-gray-300 dark:text-gray-600" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                    {item.headline}
                  </p>
                  <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                    {item.source} · {formatRelativeTime(item.datetime)}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
