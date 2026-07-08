import Link from "next/link";
import { Check } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const FREE_FEATURES = [
  "Live stock prices & search",
  "Stock detail pages with real-time news",
  "Local portfolio tracking",
];

const PAID_FEATURES = [
  "Everything in Free",
  "Save stocks to your Watchlist",
  "Watchlist synced to your account",
];

export default async function PricingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let subscriptionStatus: string | null = null;
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("subscription_status")
      .eq("id", user.id)
      .single();
    subscriptionStatus = profile?.subscription_status ?? "free";
  }
  const isPaid = subscriptionStatus === "active";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <header className="flex items-center justify-between px-8 py-6">
        <Link href="/portfolio" className="flex items-center gap-2">
          <span className="grid h-8 w-8 grid-cols-2 gap-0.5 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 p-1.5">
            <span className="rounded-full bg-white/90" />
            <span className="rounded-full bg-white/90" />
            <span className="rounded-full bg-white/90" />
            <span className="rounded-full bg-white/90" />
          </span>
          <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">MarketCap</span>
        </Link>
        {!user && (
          <Link
            href="/login"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            Log in
          </Link>
        )}
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Simple, transparent pricing</h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Start free. Upgrade any time to unlock your Watchlist.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Free</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-50">
              $0<span className="text-base font-medium text-gray-400">/mo</span>
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-full border border-gray-200 px-4 py-2 text-center text-sm font-medium text-gray-500 dark:border-gray-700 dark:text-gray-400">
              {user && !isPaid ? "Current Plan" : "Included for everyone"}
            </div>
          </div>

          <div className="rounded-2xl border border-violet-200 bg-white p-6 shadow-sm dark:border-violet-500/30 dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Paid</h2>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-50">
              $20<span className="text-base font-medium text-gray-400">/mo</span>
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {PAID_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                  {f}
                </li>
              ))}
            </ul>
            {isPaid ? (
              <div className="mt-6 rounded-full bg-emerald-50 px-4 py-2 text-center text-sm font-medium text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                Current Plan
              </div>
            ) : (
              <form action="/api/checkout" method="POST" className="mt-6">
                <button
                  type="submit"
                  className="w-full rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <p className="mt-8 text-xs text-gray-400 dark:text-gray-500">
          Test mode -- use card 4242 4242 4242 4242, any future expiry, any CVC.
        </p>
      </main>
    </div>
  );
}
