"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  Home,
  BarChart2,
  LineChart,
  Globe,
  User,
  Plus,
  Folder,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "Overview", href: "/overview", icon: Home },
  { label: "Watchlist", href: "/watchlist", icon: Bookmark },
  { label: "Portfolio", href: "/portfolio", icon: BarChart2 },
  { label: "Analytic", href: "/analytic", icon: LineChart },
  { label: "Community", href: "/community", icon: Globe },
  { label: "Account", href: "/account", icon: User },
];

const FILES = ["Communication", "Affiliates", "Marketing"];

export function Sidebar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-gray-100 bg-white px-4 py-6 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center gap-2 px-2">
        <span className="grid h-8 w-8 grid-cols-2 gap-0.5 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 p-1.5">
          <span className="rounded-full bg-white/90" />
          <span className="rounded-full bg-white/90" />
          <span className="rounded-full bg-white/90" />
          <span className="rounded-full bg-white/90" />
        </span>
        <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">MarketCap</span>
      </div>

      <nav className="mt-8 flex flex-col gap-1">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-50"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/60 dark:hover:text-gray-100"
              }`}
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 border-t border-gray-100 pt-6 dark:border-gray-800">
        <div className="flex items-center justify-between px-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
            Files
          </span>
          <button className="text-gray-400 hover:text-gray-700 dark:text-gray-500 dark:hover:text-gray-200">
            <Plus size={16} />
          </button>
        </div>
        <div className="mt-3 flex flex-col gap-1">
          {FILES.map((file) => (
            <button
              key={file}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/60 dark:hover:text-gray-100"
            >
              <Folder size={18} strokeWidth={2} />
              {file}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center gap-1 rounded-full bg-gray-100 p-1 dark:bg-gray-800">
        <button
          onClick={() => setTheme("light")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-medium transition-colors ${
            theme === "light"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 dark:text-gray-400"
          }`}
        >
          <Sun size={14} /> Light
        </button>
        <button
          onClick={() => setTheme("dark")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-medium transition-colors ${
            theme === "dark"
              ? "bg-gray-900 text-white shadow-sm"
              : "text-gray-500 dark:text-gray-400"
          }`}
        >
          <Moon size={14} /> Dark
        </button>
      </div>
    </aside>
  );
}
