"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "./supabase/client";
import { useUser } from "./useUser";

export type WatchlistEntry = { symbol: string; name: string };

export function useWatchlist() {
  const { user, isPaid, isLoading: userLoading } = useUser();
  const router = useRouter();
  const [items, setItems] = useState<WatchlistEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userLoading) return;

    if (!user) {
      setItems([]);
      setLoading(false);
      return;
    }

    const supabase = createClient();
    setLoading(true);
    supabase
      .from("watchlist_items")
      .select("symbol, name")
      .then(({ data }) => {
        setItems((data as WatchlistEntry[]) ?? []);
        setLoading(false);
      });
  }, [user, userLoading]);

  function isWatchlisted(symbol: string) {
    return items.some((i) => i.symbol === symbol);
  }

  async function toggleWatchlist(entry: WatchlistEntry) {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!isPaid) {
      router.push("/pricing");
      return;
    }

    const supabase = createClient();
    if (isWatchlisted(entry.symbol)) {
      setItems((prev) => prev.filter((i) => i.symbol !== entry.symbol));
      await supabase.from("watchlist_items").delete().eq("symbol", entry.symbol);
    } else {
      setItems((prev) => [...prev, entry]);
      await supabase.from("watchlist_items").insert({ symbol: entry.symbol, name: entry.name });
    }
  }

  return {
    watchlist: items,
    isWatchlisted,
    toggleWatchlist,
    loading: loading || userLoading,
    isLoggedIn: !!user,
    isPaid,
  };
}
