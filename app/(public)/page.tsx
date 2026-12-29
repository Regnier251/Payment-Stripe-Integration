import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

import { CtaBand } from "@/components/landing/CtaBand";
import { Hero } from "@/components/landing/Hero";
import { ProcessSteps } from "@/components/landing/ProcessSteps";
import { Testimonials } from "@/components/landing/Testimonials";
import { ValueProps } from "@/components/landing/ValueProps";
import { ServiceCard } from "@/components/services/ServiceCard";
import { getServices } from "@/lib/services";

export const metadata: Metadata = {
  title: "Inicio",
};

/**
 * Catalog preview: async subtree reading cached data ("use cache" is
 * prerender-safe), still kept inside <Suspense> — the same streaming
 * pattern used across the app. The rest of the landing is a static shell.
 */
async function CatalogSection() {
  const services = await getServices();

  return (
    <section className="border-t border-border/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Servicios
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
              Proyectos y planes pensados para crecer: elige lo que tu
              negocio necesita hoy.
            </p>
          </div>
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            Ver catálogo completo
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Suspense
        fallback={
          <div className="flex justify-center border-t border-border/60 py-16">
            <Loader2 className="size-6 animate-spin text-accent" />
          </div>
        }
      >
        <CatalogSection />
      </Suspense>
      <ValueProps />
      <ProcessSteps />
      <Testimonials />
      <CtaBand />
    </>
  );
}
