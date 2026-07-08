"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";
import { useUser } from "@/lib/useUser";
import { logout } from "@/app/actions/auth";
import { ComingSoon } from "@/components/ComingSoon";

export default function AccountPage() {
  const { user, profile, isLoading, isPaid } = useUser();

  if (isLoading) {
    return <div className="p-10 text-center text-sm text-gray-400 dark:text-gray-500">Loading…</div>;
  }

  if (!user) {
    return <ComingSoon title="Log in to view your account" />;
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Account</h1>

      <div className="mt-4 rounded-xl border border-gray-100 p-4 dark:border-gray-800">
        <p className="text-xs text-gray-400 dark:text-gray-500">Email</p>
        <p className="mt-1 text-sm font-medium text-gray-900 dark:text-gray-100">{user.email}</p>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl border border-gray-100 p-4 dark:border-gray-800">
        <div>
          <p className="text-xs text-gray-400 dark:text-gray-500">Plan</p>
          <p className="mt-1 text-sm font-medium text-gray-900 dark:text-gray-100">
            {isPaid ? "Paid ($20/mo)" : "Free"}
          </p>
        </div>
        <Link
          href="/pricing"
          className="rounded-full bg-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-violet-700"
        >
          {isPaid ? "View Plans" : "Upgrade"}
        </Link>
      </div>

      <form action={logout} className="mt-6">
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          <LogOut size={16} />
          Log out
        </button>
      </form>

      {!profile && (
        <p className="mt-3 text-xs text-red-500">
          Couldn&apos;t load your profile row -- did the SQL migration run?
        </p>
      )}
    </div>
  );
}
