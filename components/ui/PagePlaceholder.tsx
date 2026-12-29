import type { LucideIcon } from "lucide-react";
import { Hammer } from "lucide-react";

export type PlaceholderFeature = { icon: LucideIcon; label: string };

type PagePlaceholderProps = {
  /** Which roadmap phase will implement this route, e.g. "Fase 2" */
  phase: string;
  /** The URL pattern this page serves, shown as a code chip */
  route: string;
  title: string;
  description: string;
  features: PlaceholderFeature[];
};

/**
 * Shared "coming soon" block used while the skeleton phase is in progress.
 * Every route from the development plan renders one of these, so the whole
 * app is navigable from day one and each page documents what it will do.
 */
export function PagePlaceholder({
  phase,
  route,
  title,
  description,
  features,
}: PagePlaceholderProps) {
  return (
    <section className="hero-glow flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center">
      <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
        {phase} · en construcción
      </span>

      <code className="mb-5 rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted">
        {route}
      </code>

      <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
        {description}
      </p>

      <ul className="mt-10 grid w-full max-w-xl gap-3 sm:grid-cols-2">
        {features.map((feature) => (
          <li
            key={feature.label}
            className="flex items-center gap-3 rounded-xl border border-border/80 bg-card px-4 py-3 text-left text-sm text-muted"
          >
            <feature.icon className="size-4 shrink-0 text-accent" />
            {feature.label}
          </li>
        ))}
      </ul>

      <p className="mt-10 flex items-center gap-2 text-xs text-muted/70">
        <Hammer className="size-3.5" />
        Esta ruta se implementa en su fase correspondiente del plan de desarrollo.
      </p>
    </section>
  );
}
