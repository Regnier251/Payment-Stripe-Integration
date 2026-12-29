import { NextResponse } from "next/server";
import { z } from "zod";

import { getSupabasePublic } from "@/lib/supabase/client";
import { getStripe } from "@/lib/stripe/client";

/**
 * POST /api/checkout — creates a Stripe Checkout Session (test mode).
 *
 * Pipeline (each step is a guard):
 *   1. Zod validation     -> 400  (the browser can never be trusted)
 *   2. Service lookup    -> 404  (anon key + RLS: only ACTIVE services,
 *                                 price comes from OUR database, not the client)
 *   3. Already-paid RPC  -> 409  (anti-double-charge pre-check)
 *   4. Stripe session    -> { url } (client redirects to Stripe-hosted page)
 *
 * The order row is NOT created here: that is the webhook's job (Phase 4b),
 * the single source of truth for "payment actually happened".
 */

const checkoutSchema = z.object({
  slug: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(120),
});

/** Absolute origin of the app (works on preview, localhost and Vercel). */
function getOrigin(req: Request): string {
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto =
    req.headers.get("x-forwarded-proto") ??
    (host?.includes("localhost") || host?.includes("127.0.0.1")
      ? "http"
      : "https");
  return host ? `${proto}://${host}` : new URL(req.url).origin;
}

export async function POST(req: Request) {
  // 1) Validate body
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo JSON inválido" }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
  }
  const { slug, email } = parsed.data;

  // 2) Service lookup (anon key: RLS returns only active services)
  const supabase = getSupabasePublic();
  const { data: service, error: svcError } = await supabase
    .from("services")
    .select("id, slug, title, description, price, currency, billing_type")
    .eq("slug", slug)
    .maybeSingle();

  if (svcError) {
    console.error("checkout: service lookup failed", svcError.message);
    return NextResponse.json(
      { error: "Error consultando el catálogo" },
      { status: 500 },
    );
  }
  if (!service) {
    return NextResponse.json(
      { error: "Servicio no encontrado o no disponible" },
      { status: 404 },
    );
  }

  // 3) Anti-double-charge pre-check (fails CLOSED on RPC errors)
  const { data: alreadyPaid, error: rpcError } = await supabase.rpc(
    "has_paid_service",
    { p_service_slug: slug, p_email: email },
  );
  if (rpcError) {
    console.error("checkout: has_paid_service RPC failed", rpcError.message);
    return NextResponse.json(
      { error: "Error de verificación de compra" },
      { status: 500 },
    );
  }
  if (alreadyPaid === true) {
    return NextResponse.json(
      {
        error: "already_purchased",
        message: "Este correo ya contrató este servicio.",
      },
      { status: 409 },
    );
  }

  // 4) Create the Stripe Checkout Session
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Stripe no configurado: falta STRIPE_SECRET_KEY en .env.local" },
      { status: 503 },
    );
  }
  const stripe = getStripe();
  const origin = getOrigin(req);
  const recurring = service.billing_type === "recurring";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: recurring ? "subscription" : "payment",
      locale: "es",
      customer_email: email,
      line_items: [
        {
          quantity: 1,
          // Inline price_data: no Products/Prices needed in the Stripe
          // dashboard for the test flow. The DB stays the price source.
          price_data: {
            currency: service.currency, // 'mxn'
            unit_amount: service.price, // DB already stores minor units
            ...(recurring && {
              recurring: { interval: "month" as const },
            }),
            product_data: {
              name: service.title,
              description: service.description,
            },
          },
        },
      ],
      // metadata travels with every webhook event for this session:
      // Phase 4b will use it to build the order row without re-querying.
      metadata: {
        service_id: service.id,
        service_slug: service.slug,
        billing_type: service.billing_type,
      },
      success_url: `${origin}/pago/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pago/cancelado?slug=${service.slug}`,
    });

    if (!session.url) {
      throw new Error("Stripe returned a session without URL");
    }
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("checkout: stripe session create failed", err);
    return NextResponse.json(
      { error: "No se pudo iniciar el pago" },
      { status: 502 },
    );
  }
}
