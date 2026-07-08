// One-off, idempotent setup: creates the "MarketCap Paid Plan" Product and its
// $20/month recurring Price in Stripe (test mode, if STRIPE_SECRET_KEY is a
// sk_test_ key). Run once via:
//   node --env-file=.env.local scripts/setup-stripe.mjs
// Safe to re-run -- it detects the existing Price via its lookup_key and
// won't create a duplicate.

import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY;
if (!secretKey) {
  console.error("STRIPE_SECRET_KEY is not set. Add it to .env.local first.");
  process.exit(1);
}

const stripe = new Stripe(secretKey, { apiVersion: "2026-06-24.dahlia" });

const PRODUCT_NAME = "MarketCap Paid Plan";
const LOOKUP_KEY = "marketcap_paid_monthly";

async function main() {
  const existingPrices = await stripe.prices.list({ lookup_keys: [LOOKUP_KEY], limit: 1 });
  if (existingPrices.data.length > 0) {
    console.log("Price already exists:", existingPrices.data[0].id);
    console.log(`Set STRIPE_PRICE_ID=${existingPrices.data[0].id} in .env.local`);
    return;
  }

  const products = await stripe.products.search({ query: `name:"${PRODUCT_NAME}"` });
  const product = products.data[0] ?? (await stripe.products.create({ name: PRODUCT_NAME }));

  const price = await stripe.prices.create({
    product: product.id,
    unit_amount: 2000,
    currency: "usd",
    recurring: { interval: "month" },
    lookup_key: LOOKUP_KEY,
  });

  console.log("Created Price:", price.id);
  console.log(`Set STRIPE_PRICE_ID=${price.id} in .env.local`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
