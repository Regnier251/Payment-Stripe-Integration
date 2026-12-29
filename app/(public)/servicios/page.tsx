import { Suspense } from "react";
import type { Metadata } from "next";

import { Loader2 } from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { getServices } from "@/lib/services";
import type { BillingType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Servicios",
};

/**
 * URL-driven filters: state lives in the query string (?f=…), not in useState.
 * Consequences: filter changes are Links (no JS), the result is shareable,
 * bookmarkable, and server-rendered per request.
 */
const FILTERS = [
  { value: "todos", label: "Todos" },
  { value: "one_time", label: "Pago único" },
  { value: "recurring", label: "Suscripción" },
] as const;

type FilterValue = (typeof FILTERS)[number]["value"];

type SearchParams = Promise<{ f?: string | string[] }>;

function isFilterValue(value: string): value is FilterValue {
  return FILTERS.some((f) => f.value === value);
}

/**
 * The async subtree: reads searchParams (request data) and the cached
 * catalog, so Next requires it inside a <Suspense> boundary — same pattern
 * as the [slug] route. The static shell above prerenders instantly.
 */
async function ServiceGrid({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const raw = Array.isArray(params.f) ? params.f[0] : params.f;
  const filter: FilterValue =
    raw !== undefined && isFilterValue(raw) ? raw : "todos";

  const services = await getServices();
  const filtered =
    filter === "todos"
      ? services
      : services.filter((s) => s.billing_type === (filter as BillingType));

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = f.value === filter;
          return (
            <a
              key={f.value}
              href={f.value === "todos" ? "/servicios" : `/servicios?f=${f.value}`}
              aria-current={active ? "true" : undefined}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-card text-muted hover:border-accent/50 hover:text-foreground"
              }`}
            >
              {f.label}
            </a>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-sm text-muted">
          No hay servicios en esta categoría por ahora.
        </p>
      )}
    </>
  );
}

function GridFallback() {
  return (
    <div className="flex justify-center py-16">
      <Loader2 className="size-6 animate-spin text-accent" />
    </div>
  );
}

export default function ServiciosPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <section className="hero-glow mx-auto w-full max-w-6xl px-6 py-16">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Servicios
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Diseño, desarrollo y crecimiento para tu negocio: elige pago único o
          suscripción mensual y contrata en línea.
        </p>
      </header>

      <div className="mt-10">
        <Suspense fallback={<GridFallback />}>
          <ServiceGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
