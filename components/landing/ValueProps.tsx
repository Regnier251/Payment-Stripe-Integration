import { Code2, Headset, Rocket, ShieldCheck } from "lucide-react";

const VALUE_PROPS = [
  {
    icon: Code2,
    title: "Código a medida",
    description:
      "Nada de plantillas genéricas: cada proyecto se construye para tus necesidades reales.",
  },
  {
    icon: Rocket,
    title: "Entrega ágil",
    description:
      "Iteraciones cortas y demostrables: ves avance desde la primera semana.",
  },
  {
    icon: ShieldCheck,
    title: "Pagos protegidos",
    description:
      "Checkout con Stripe y salvaguardas contra cobros duplicados en cada capa.",
  },
  {
    icon: Headset,
    title: "Soporte humano",
    description:
      "Personas reales respondiendo tu correo, no tickets que se pierden.",
  },
] as const;

export function ValueProps() {
  return (
    <section className="border-t border-border/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Por qué elegirnos
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((prop) => (
            <div
              key={prop.title}
              className="rounded-2xl border border-border/80 bg-card p-6"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <prop.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{prop.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
