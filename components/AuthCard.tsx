import Link from "next/link";

export function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-gray-950">
      <div className="w-full max-w-sm rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <Link href="/portfolio" className="flex items-center gap-2">
          <span className="grid h-8 w-8 grid-cols-2 gap-0.5 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 p-1.5">
            <span className="rounded-full bg-white/90" />
            <span className="rounded-full bg-white/90" />
            <span className="rounded-full bg-white/90" />
            <span className="rounded-full bg-white/90" />
          </span>
          <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">MarketCap</span>
        </Link>

        <h1 className="mt-6 text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>

        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
