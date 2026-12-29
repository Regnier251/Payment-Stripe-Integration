import type { Metadata } from "next";
import { Banknote, Inbox, ShoppingBag, Wrench } from "lucide-react";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Dashboard admin",
};

export default function AdminDashboardPage() {
  return (
    <PagePlaceholder
      phase="Fase 5 + 6"
      route="/admin"
      title="Dashboard del panel"
      description="Resumen del negocio: ingresos del mes, número de órdenes pagadas, suscripciones activas y últimos mensajes recibidos, todo servido desde Supabase."
      features={[
        { icon: Banknote, label: "Métricas de ingresos y suscripciones" },
        { icon: ShoppingBag, label: "Últimas órdenes de Stripe" },
        { icon: Inbox, label: "Mensajes recientes" },
        { icon: Wrench, label: "Accesos rápidos al CRUD" },
      ]}
    />
  );
}
