import Stripe from "stripe";

let cached: Stripe | null = null;

/**
 * Server-only Stripe client factory.
 *
 * STRIPE_SECRET_KEY is a SECRET: it must only ever exist on the server
 * (this file is imported exclusively by route handlers / server actions).
 * Never import from a client component, never prefix it with NEXT_PUBLIC_.
 *
 * Routes check process.env.STRIPE_SECRET_KEY first to return a clean 503
 * message; this throw is the last line of defense.
 */
export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;

  if (!key) {
    throw new Error("Missing STRIPE_SECRET_KEY in .env.local");
  }

  cached ??= new Stripe(key);

  return cached;
}
