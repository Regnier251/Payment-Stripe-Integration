import Link from "next/link";
import {
  ArrowLeft,
  LayoutDashboard,
  MessagesSquare,
  Receipt,
  Wrench,
} from "lucide-react";

// Internal sidebar for the admin panel (auth guard arrives in Phase 5)
const ADMIN_LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/servicios", label: "Servicios", icon: Wrench },
  { href: "/admin/ordenes", label: "Órdenes", icon: Receipt },
  { href: "/admin/mensajes", label: "Mensajes", icon: MessagesSquare },
] as const;

/**
 * Admin shell: its own layout (no public navbar/footer) with an
 * edge sidebar. In Phase 5 this layout also checks the Supabase session.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="border-b border-border/80 bg-card md:w-64 md:border-b-0 md:border-r">
        <div className="flex h-full flex-col gap-1 px-4 py-6">
          <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-widest text-muted/70">
            HashDelivery · Panel
          </p>
          {ADMIN_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-background hover:text-foreground"
            >
              <link.icon className="size-4" />
              {link.label}
            </Link>
          ))}
          <Link
            href="/"
            className="mt-auto flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted/70 transition-colors hover:bg-background hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Volver al sitio
          </Link>
        </div>
      </aside>
      <main className="flex-1 px-6 py-8 md:px-10">{children}</main>
    </div>
  );
}
