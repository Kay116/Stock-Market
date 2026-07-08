import "server-only";
import Stripe from "stripe";

let stripeSingleton: Stripe | null = null;

// Lazily constructed so `next build`'s eager route-module evaluation doesn't
// crash the whole build when STRIPE_SECRET_KEY isn't set yet -- the error
// only surfaces when a request actually needs Stripe (checkout/success).
export function getStripe(): Stripe {
  if (stripeSingleton) return stripeSingleton;

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not set. Add it to .env.local (see .env.example).");
  }

  stripeSingleton = new Stripe(key, { apiVersion: "2026-06-24.dahlia" });
  return stripeSingleton;
}
