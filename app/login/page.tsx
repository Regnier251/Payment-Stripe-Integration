import type { Metadata } from "next";
import { Hash, KeyRound, LinkIcon, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Acceso administradores",
};

/**
 * Standalone login page: it lives OUTSIDE the (public) route group on purpose,
 * so it renders without navbar/footer — the classic pattern for auth screens.
 */
export default function LoginPage() {
  return (
    <section className="hero-glow flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
        Fase 5 · en construcción
      </span>

      <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <Hash className="size-6" strokeWidth={2.5} />
      </span>

      <p className="mt-4 text-sm font-medium text-muted">
        HashDelivery · Panel interno
      </p>

      <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
        Acceso administradores
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        Inicio de sesión del panel interno. Supabase Auth gestionará las
        credenciales y un middleware protegerá todas las rutas
        <code className="mx-1 rounded border border-border bg-card px-1.5 py-0.5 font-mono text-xs">
          /admin/*
        </code>
        .
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:w-96">
        <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-card px-4 py-3 text-sm text-muted">
          <KeyRound className="size-4 shrink-0 text-accent" />
          Email + contraseña (Supabase Auth)
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-card px-4 py-3 text-sm text-muted">
          <ShieldCheck className="size-4 shrink-0 text-accent" />
          Middleware: redirección a /login sin sesión
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-card px-4 py-3 text-sm text-muted">
          <LinkIcon className="size-4 shrink-0 text-accent" />
          Protege órdenes, servicios y mensajes
        </div>
      </div>

      <p className="mt-8 text-xs text-muted/70">
        Aún no hay sesión activa: la autenticación llega en la Fase 5.
      </p>
    </section>
  );
}
