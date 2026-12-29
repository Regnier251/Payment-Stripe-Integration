import { Quote, Star } from "lucide-react";

/**
 * Portfolio-piece testimonials (fictional clients for the demo brand).
 */
const TESTIMONIALS = [
  {
    quote:
      "Lanzamos la tienda en tres semanas y las ventas en línea ya superan las del mostrador. El proceso fue transparente de principio a fin.",
    name: "Lucía G.",
    role: "Boutique deportiva",
  },
  {
    quote:
      "Teníamos miedo de cobros duplicados con pagos en línea; nos mostraron cómo cada capa lo previene. Cero incidencias en un año.",
    name: "Miguel A.",
    role: "Consultoría financiera",
  },
  {
    quote:
      "El sistema interno que nos construyeron nos quitó horas de trabajo manual. Se nota que entienden el negocio, no solo el código.",
    name: "Daniela R.",
    role: "Clínica dental",
  },
] as const;

export function Testimonials() {
  return (
    <section className="border-t border-border/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Lo que dicen nuestros clientes
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6"
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                <Quote className="mb-2 size-4 text-accent/60" />
                {t.quote}
              </blockquote>
              <figcaption className="mt-4 border-t border-border/80 pt-4">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
