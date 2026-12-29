import Link from "next/link";
import { Hash } from "lucide-react";

const FOOTER_LINKS = [
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
  { href: "/login", label: "Acceso admin" },
] as const;

/*
 * NOTE(Next 16 + cacheComponents): `new Date()` is an *unstable value* during
 * prerendering (the output would differ per build). Static server components
 * must not read the clock, so the year is pinned as a constant. It's the
 * standard trade-off for prerendered footers.
 */
const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-border/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <Hash className="size-3.5" strokeWidth={2.5} />
          </span>
          <p className="text-sm text-muted">
            © {CURRENT_YEAR} HashDelivery — Desarrollo web y
            soluciones digitales
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
