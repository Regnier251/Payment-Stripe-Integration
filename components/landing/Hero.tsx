import Link from "next/link";
import { ArrowRight, Check, Lock, Sparkles } from "lucide-react";

/**
 * Landing hero: value proposition + primary CTAs + a static checkout
 * mock card that foreshadows the Stripe flow (no client JS needed).
 */
export function Hero() {
  return (
    <section className="hero-glow">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-24">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
            <Sparkles className="size-3.5" />
            Agencia de desarrollo web
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Tu negocio en internet,{" "}
            <span className="text-accent">vendiendo las 24 horas</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            Diseñamos y construimos tu sitio, tienda o plataforma a medida —
            con pagos en línea seguros, sin letra chica y sin cobros
            duplicados. Tú te encargas de tu negocio; nosotros del código.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Explorar servicios
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/60"
            >
              Solicitar proyecto
            </Link>
          </div>

          <p className="mt-8 flex items-center gap-2 text-xs text-muted/70">
            <Check className="size-3.5 text-accent" />
            Contratación 100 % en línea · Respuesta en menos de 24 horas
          </p>
        </div>

        {/* Static checkout mock — foreshadows the real Stripe flow */}
        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-2xl shadow-accent/5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Resumen de compra</p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted">
              <Lock className="size-3" />
              Pago seguro
            </span>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-border/80 bg-background px-4 py-3 text-sm">
              <span className="text-muted">Servicio</span>
              <span className="font-medium">Tienda Online</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border/80 bg-background px-4 py-3 text-sm">
              <span className="text-muted">Total</span>
              <span className="font-semibold text-accent">$45,000 MXN</span>
            </div>
          </div>

          <div className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground">
            <Lock className="size-4" />
            Pagar con Stripe
          </div>
          <p className="mt-3 text-center text-xs text-muted/70">
            Cobro único · Sin cargos duplicados
          </p>
        </div>
      </div>
    </section>
  );
}
