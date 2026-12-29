import { CreditCard, MessageSquare, Rocket } from "lucide-react";

const STEPS = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Cuéntanos qué necesitas",
    description:
      "Elige un servicio o escríbenos: definimos alcance, plazos y precio sin costo.",
  },
  {
    icon: CreditCard,
    step: "02",
    title: "Contrata y paga en línea",
    description:
      "Checkout seguro con Stripe: pago único o suscripción mensual, tú decides.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Nosotros construimos",
    description:
      "Entregamos por iteraciones, te acompañamos al lanzar y quedamos a un correo.",
  },
] as const;

export function ProcessSteps() {
  return (
    <section className="border-t border-border/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Cómo trabajamos
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.step}
              className="relative rounded-2xl border border-border/80 bg-card p-6"
            >
              <span className="absolute right-5 top-5 font-mono text-sm text-muted/50">
                {step.step}
              </span>
              <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <step.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
