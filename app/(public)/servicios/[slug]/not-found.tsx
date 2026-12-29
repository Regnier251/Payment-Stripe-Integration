import Link from "next/link";
import { PackageSearch } from "lucide-react";

/**
 * Custom 404 for the service detail route: notFound() (or an unknown slug
 * filtered out by RLS) renders this instead of the generic Next error page.
 */
export default function ServicioNoEncontrado() {
  return (
    <section className="mx-auto flex w-full max-w-xl flex-col items-center px-6 py-24 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl border border-border bg-card">
        <PackageSearch className="size-6 text-muted" />
      </span>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">
        Servicio no encontrado
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Este servicio no existe o ya no está publicado. Revisa el catálogo
        completo para ver lo que hay disponible ahora.
      </p>
      <Link
        href="/servicios"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
      >
        Ver catálogo de servicios
      </Link>
    </section>
  );
}
