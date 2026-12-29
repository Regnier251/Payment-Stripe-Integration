import type { Metadata } from "next";
import { CreditCard, Repeat, ReceiptText, Search } from "lucide-react";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Admin · Órdenes",
};

export default function AdminOrdenesPage() {
  return (
    <PagePlaceholder
      phase="Fase 6"
      route="/admin/ordenes"
      title="Órdenes y suscripciones"
      description="Todas las compras generadas por Stripe Checkout: pagos únicos y suscripciones activas, con su session ID, cliente, importe y estado del pago."
      features={[
        { icon: ReceiptText, label: "Tabla de pedidos pagados" },
        { icon: CreditCard, label: "Pagos únicos con session ID" },
        { icon: Repeat, label: "Suscripciones y su estado" },
        { icon: Search, label: "Búsqueda por cliente o email" },
      ]}
    />
  );
}
