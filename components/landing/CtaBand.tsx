import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaBand() {
  return (
    <section className="hero-glow border-t border-border/60">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-20 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          ¿Listo para poner tu negocio en línea?
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          Cuéntanos tu idea y recibe una propuesta clara: alcance, precio y
          fecha de entrega. Sin compromiso.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Solicitar propuesta
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/60"
          >
            Ver servicios
          </Link>
        </div>
      </div>
    </section>
  );
}
