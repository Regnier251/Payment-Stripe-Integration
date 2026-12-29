import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Pago exitoso",
};

type SearchParams = Promise<{ session_id?: string | string[] }>;

/**
 * Stripe redirects here after a successful payment with
 * ?session_id={CHECKOUT_SESSION_ID}. Landing here already means the
 * payment succeeded (Stripe only redirects on success).
 *
 * The DB order row is created by the webhook (Phase 4b) — this page
 * shows the reference the customer can quote in any support request.
 */
async function ExitoContent({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const raw = Array.isArray(params.session_id)
    ? params.session_id[0]
    : params.session_id;

  return (
    <section className="hero-glow mx-auto flex w-full max-w-xl flex-col items-center px-6 py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">
        <CheckCircle2 className="size-8" />
      </span>

      <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
        ¡Gracias por tu contratación!
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        Tu pago fue procesado correctamente. Recibirás la confirmación y los
        siguientes pasos en tu correo.
      </p>

      {raw ? (
        <div className="mt-8 w-full rounded-xl border border-border/80 bg-card p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted/70">
            Referencia de la transacción
          </p>
          <code className="mt-2 block break-all font-mono text-sm text-accent">
            {raw}
          </code>
        </div>
      ) : null}

      <p className="mt-6 flex items-center gap-2 text-xs text-muted/70">
        <Mail className="size-3.5" />
        Guarda tu referencia para cualquier aclaración.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href="/servicios"
          className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
        >
          Ver más servicios
        </Link>
        <Link
          href="/contacto"
          className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/60"
        >
          ¿Dudas? Contáctanos
        </Link>
      </div>
    </section>
  );
}

export default function PagoExitoPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-6 animate-spin text-accent" />
        </div>
      }
    >
      <ExitoContent searchParams={searchParams} />
    </Suspense>
  );
}
