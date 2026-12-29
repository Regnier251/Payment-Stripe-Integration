"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

type ContratarBoxProps = {
  slug: string;
  billingType: "one_time" | "recurring";
};

/**
 * Checkout trigger (client component).
 *
 * Flow: user types the receipt email -> POST /api/checkout ->
 * the server does every guard (validation, service, already-paid, Stripe)
 * -> returns { url } -> we redirect to Stripe's hosted page.
 *
 * The email is collected up-front on purpose: it feeds the
 * anti-double-charge pre-check BEFORE any payment session exists.
 */
export function ContratarBox({ slug, billingType }: ContratarBoxProps) {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [alreadyPurchased, setAlreadyPurchased] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setAlreadyPurchased(false);

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Escribe tu correo para continuar.");
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, email: trimmed }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        url?: string;
        message?: string;
        error?: string;
      };

      if (res.ok && data.url) {
        // Redirect to the Stripe-hosted checkout page
        window.location.href = data.url;
        return; // keep pending=true while the browser navigates away
      }

      if (res.status === 409) {
        setAlreadyPurchased(true);
        return;
      }

      setError(data.message ?? data.error ?? "No se pudo iniciar el pago.");
    } catch {
      setError("Sin conexión con el servidor. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  if (alreadyPurchased) {
    return (
      <div
        className="mt-6 rounded-xl border border-accent/40 bg-accent/10 p-4"
        role="status"
      >
        <p className="flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 className="size-4 shrink-0 text-accent" />
          Ya contrataste este servicio
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Ese correo ya tiene este servicio pagado, así que bloqueamos un
          segundo cobro. ¿Necesitas algo distinto?{" "}
          <Link href="/contacto" className="text-accent hover:underline">
            Escríbenos
          </Link>{" "}
          y lo resolvemos.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3" noValidate>
      <div>
        <label
          htmlFor="checkout-email"
          className="mb-1.5 block text-sm font-medium"
        >
          Correo para tu recibo
        </label>
        <input
          id="checkout-email"
          type="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={pending}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 disabled:opacity-60"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Redirigiendo a Stripe…
          </>
        ) : (
          <>
            <CreditCard className="size-4" />
            Contratar ahora
          </>
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-xs text-muted/70">
        <Lock className="size-3" />
        Pago seguro vía Stripe ·{" "}
        {billingType === "recurring" ? "cobro mensual" : "cobro único"}
      </p>

      {error && (
        <p
          className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300"
          role="alert"
        >
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0" />
          {error}
        </p>
      )}

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted/60">
        <ShieldCheck className="size-3" />
        Si ya pagaste este servicio con ese correo, no se volverá a cobrar.
      </p>
    </form>
  );
}
