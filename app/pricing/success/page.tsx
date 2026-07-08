import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";

function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gray-50 px-4 text-center dark:bg-gray-950">
      <XCircle size={40} className="text-red-500" />
      <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        Couldn&apos;t confirm your subscription
      </h1>
      <p className="max-w-sm text-sm text-gray-500 dark:text-gray-400">{message}</p>
      <Link href="/pricing" className="mt-2 text-sm font-medium text-violet-600 hover:underline">
        Back to pricing
      </Link>
    </div>
  );
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  if (!session_id) {
    return <ErrorState message="Missing checkout session." />;
  }

  const checkoutSession = await getStripe().checkout.sessions.retrieve(session_id);

  if (checkoutSession.payment_status !== "paid") {
    return <ErrorState message="This checkout session was not completed." />;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.id !== checkoutSession.client_reference_id) {
    return <ErrorState message="This checkout session doesn't belong to your account." />;
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      subscription_status: "active",
      stripe_customer_id: checkoutSession.customer as string,
      stripe_subscription_id: checkoutSession.subscription as string,
    })
    .eq("id", user.id);

  if (error) {
    return <ErrorState message={error.message} />;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gray-50 px-4 text-center dark:bg-gray-950">
      <CheckCircle2 size={40} className="text-emerald-500" />
      <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">You&apos;re on the Paid plan</h1>
      <p className="max-w-sm text-sm text-gray-500 dark:text-gray-400">
        Your subscription is active. You can now save stocks to your Watchlist.
      </p>
      <Link
        href="/watchlist"
        className="mt-2 rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
      >
        Go to Watchlist
      </Link>
    </div>
  );
}
