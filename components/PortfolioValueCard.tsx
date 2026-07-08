import { ArrowUp, MoreVertical, Sparkles, ChevronRight } from "lucide-react";
import { portfolio } from "@/lib/mockData";

export function PortfolioValueCard() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Portfolio Values</h3>
        <button className="text-gray-400 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-200">
          <MoreVertical size={16} />
        </button>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          ${portfolio.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </span>
        <span className="flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
          <ArrowUp size={10} />
          {portfolio.changePct}%
        </span>
      </div>

      <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
        {`You profits is $${portfolio.profit.toLocaleString(undefined, {
          minimumFractionDigits: 2,
        })} in this months. that's the best result in the last three months.`}
      </p>

      <div className="mt-3 flex gap-2">
        <button className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
          Worst Performance
        </button>
        <button className="rounded-full bg-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-violet-700">
          Top Performance
        </button>
      </div>

      <button className="mt-3 flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-50 to-fuchsia-50 p-3 text-left dark:from-violet-500/10 dark:to-fuchsia-500/10">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-violet-500 shadow-sm dark:bg-gray-800">
          <Sparkles size={13} />
        </span>
        <span className="flex-1 text-xs font-medium text-gray-700 dark:text-gray-300">
          Here&apos;s to improve your portfolio and understanding how investing works.
        </span>
        <ChevronRight size={16} className="shrink-0 text-violet-400" />
      </button>
    </div>
  );
}
