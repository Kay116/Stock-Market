"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { statistics } from "@/lib/mockData";
import { useTheme } from "./ThemeProvider";

const HIGHLIGHT_DATE = "Dec 7";

function HighlightLabel({ cx, cy }: { cx?: number; cy?: number }) {
  if (cx == null || cy == null) return null;
  return (
    <g>
      <rect x={cx - 22} y={cy - 34} width={44} height={22} rx={11} fill="#312e81" />
      <text x={cx} y={cy - 19} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff">
        25.5k
      </text>
    </g>
  );
}

export function StatisticsChart() {
  const { theme } = useTheme();
  const gridStroke = theme === "dark" ? "#27272a" : "#eef0f4";
  const tickFill = theme === "dark" ? "#71717a" : "#9ca3af";

  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">Statistics</h3>
      <div className="mt-2 h-64 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={statistics} margin={{ top: 24, right: 8, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="statFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e879f9" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#e879f9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={gridStroke} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{ fill: tickFill, fontSize: 12 }}
              dy={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: tickFill, fontSize: 12 }}
              tickFormatter={(v) => `${v / 1000}k`}
              ticks={[0, 20000, 40000, 60000, 80000]}
              domain={[0, 80000]}
              width={36}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: `1px solid ${gridStroke}`,
                fontSize: 12,
                background: theme === "dark" ? "#18181b" : "#fff",
                color: theme === "dark" ? "#e4e4e7" : "#111827",
              }}
              formatter={(value) => [`$${Number(value).toLocaleString()}`, "Value"]}
            />
            <ReferenceLine
              x={HIGHLIGHT_DATE}
              stroke="#c4b5fd"
              strokeDasharray="4 4"
              ifOverflow="extendDomain"
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#c026d3"
              strokeWidth={2}
              fill="url(#statFill)"
            />
            <ReferenceDot
              x={HIGHLIGHT_DATE}
              y={statistics.find((s) => s.date === HIGHLIGHT_DATE)?.value}
              r={4}
              fill="#c026d3"
              stroke="#fff"
              strokeWidth={2}
              label={<HighlightLabel />}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
