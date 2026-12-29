import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Loader2, RotateCcw, TriangleAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Pago cancelado",
};

type SearchParams = Promise<{ slug?: string | string[] }>;

/**
 * Stripe redirects here when the customer abandons the checkout page.
 * The ?slug= param (set by /api/checkout) links straight back to the
 * service so retrying takes one click.
 */
async function CanceladoContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  // Sanitize: only allow known slugs through (they render into a link)
  const isSlug = typeof raw === "string" && /^[a-z0-9-]{1,80}$/.test(raw);
  const retryHref = isSlug ? `/servicios/${raw}` : "/servicios";

  return (
    <section className="mx-auto flex w-full max-w-xl flex-col items-center px-6 py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl border border-border bg-card text-muted">
        <TriangleAlert className="size-8" />
      </span>

      <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
        Pago cancelado
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        No se realizó ningún cargo. Puedes reintentar la contratación cuando
        quieras: la sesión de pago expira sola en 24 horas.
      </p>

      <p className="mt-6 flex items-center gap-2 text-xs text-muted/70">
        <Clock className="size-3.5" />
        Sin letra chica: cancelar no genera cargos ni suscripciones.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href={retryHref}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
        >
          <RotateCcw className="size-4" />
          Reintentar contratación
        </Link>
        <Link
          href="/contacto"
          className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/60"
        >
          Hablar con nosotros
        </Link>
      </div>
    </section>
  );
}

export default function PagoCanceladoPage({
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
      <CanceladoContent searchParams={searchParams} />
    </Suspense>
  );
}
