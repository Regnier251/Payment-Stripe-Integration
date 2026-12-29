import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  Loader2,
  Repeat2,
} from "lucide-react";

import { ContratarBox } from "@/components/services/ContratarBox";
import { getServiceBySlug } from "@/lib/services";
import { billingLabel, billingSuffix, formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Detalle del servicio",
};

type Params = Promise<{ slug: string }>;

/**
 * Async subtree (request data: params + cached DB read) inside <Suspense>,
 * exactly the pattern established for this route. RLS guarantees a slug that
 * is inactive or unknown resolves to null -> notFound().
 */
async function ServicioDetalle({ params }: { params: Params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) notFound();

  const recurring = service.billing_type === "recurring";

  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-16">
      <Link
        href="/servicios"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Todos los servicios
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
        {/* Left column: content */}
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
              recurring
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-border bg-card text-muted"
            }`}
          >
            {recurring ? (
              <Repeat2 className="size-3" />
            ) : (
              <CalendarCheck className="size-3" />
            )}
            {billingLabel(service.billing_type)}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {service.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            {service.description}
          </p>

          {service.features.length > 0 && (
            <div className="mt-10">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted/70">
                Qué incluye
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-border/80 bg-card px-4 py-3 text-sm"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right column: pricing card */}
        <aside className="rounded-2xl border border-border/80 bg-card p-6 lg:sticky lg:top-24">
          <p className="text-3xl font-bold tracking-tight">
            {formatPrice(service.price, service.currency)}
            {billingSuffix(service.billing_type) && (
              <span className="text-sm font-medium text-muted">
                {" "}
                {billingSuffix(service.billing_type)}
              </span>
            )}
          </p>
          <p className="mt-2 text-sm text-muted">
            {recurring
              ? "Suscripción con cobro recurrente vía Stripe."
              : "Pago único por el proyecto completo."}
          </p>

          {/* Fase 4a: real checkout trigger (email + Stripe session) */}
          <ContratarBox
            slug={service.slug}
            billingType={service.billing_type}
          />

          <p className="mt-6 border-t border-border/80 pt-4 text-xs leading-relaxed text-muted/70">
            ¿Dudas antes de pagar? Escríbenos desde{" "}
            <Link href="/contacto" className="text-accent hover:underline">
              contacto
            </Link>{" "}
            y te respondemos en menos de 24 h.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default function ServicioDetallePage({ params }: { params: Params }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="size-6 animate-spin text-accent" />
        </div>
      }
    >
      <ServicioDetalle params={params} />
    </Suspense>
  );
}
