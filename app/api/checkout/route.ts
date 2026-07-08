import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;

  if (!user) {
    return NextResponse.redirect(`${siteUrl}/login?next=/pricing`, { status: 303 });
  }

  const session = await getStripe().checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: process.env.STRIPE_PRICE_ID!, quantity: 1 }],
    success_url: `${siteUrl}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/pricing`,
    client_reference_id: user.id,
    customer_email: user.email,
    metadata: { supabase_user_id: user.id },
  });

  // 303 (not the default 307) so the browser issues a GET to Stripe's
  // checkout URL instead of re-POSTing this form submission.
  return NextResponse.redirect(session.url!, { status: 303 });
}
