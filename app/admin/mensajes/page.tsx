import type { Metadata } from "next";
import { CheckCheck, Inbox, Mail, PhoneCall } from "lucide-react";
import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export const metadata: Metadata = {
  title: "Admin · Mensajes",
};

export default function AdminMensajesPage() {
  return (
    <PagePlaceholder
      phase="Fase 6"
      route="/admin/mensajes"
      title="Bandeja de mensajes"
      description="Los formularios de contacto llegan aquí desde la tabla messages: revisa la solicitud, márcala como contactado y llama o escribe al cliente."
      features={[
        { icon: Inbox, label: "Mensajes del formulario de contacto" },
        { icon: CheckCheck, label: "Marcar como contactado" },
        { icon: Mail, label: "Email y teléfono del lead" },
        { icon: PhoneCall, label: "Acciones rápidas de respuesta" },
      ]}
    />
  );
}
