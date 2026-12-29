import type { Metadata } from "next";
import { CirclePlus, Pencil, Power, ListChecks } from "lucide-react";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Admin · Servicios",
};

export default function AdminServiciosPage() {
  return (
    <PagePlaceholder
      phase="Fase 6"
      route="/admin/servicios"
      title="CRUD de servicios"
      description="Gestión completa del catálogo: crear servicios, editar precio y descripción, y activar o desactivar su publicación sin tocar la base de datos a mano."
      features={[
        { icon: CirclePlus, label: "Crear servicio (pago único o suscripción)" },
        { icon: Pencil, label: "Editar datos y precios" },
        { icon: Power, label: "Activar / desactivar publicación" },
        { icon: ListChecks, label: "Tabla con estado y tipo de pago" },
      ]}
    />
  );
}
