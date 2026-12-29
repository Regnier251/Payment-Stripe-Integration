import type { Metadata } from "next";
import { Clock, Mail, MessageCircle } from "lucide-react";

import { ContactForm } from "@/components/contact/ContactForm";
import { getWhatsAppLink, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
};

export default function ContactoPage() {
  const whatsappLink = getWhatsAppLink();

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Contacto
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Cuéntanos tu idea y recibe una propuesta clara: alcance, precio y
          fecha de entrega. Sin compromiso.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        {/* Info panel */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border/80 bg-card p-6">
            <Clock className="size-5 text-accent" />
            <h2 className="mt-3 text-base font-semibold">Respuesta rápida</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Contestamos todo mensaje en {SITE.responseTime} hábiles a tu
              correo.
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6">
            <Mail className="size-5 text-accent" />
            <h2 className="mt-3 text-base font-semibold">Correo directo</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {SITE.contactEmail}
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6">
            <MessageCircle className="size-5 text-accent" />
            <h2 className="mt-3 text-base font-semibold">WhatsApp</h2>
            {whatsappLink ? (
              <>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  ¿Prefieres chatear? Escríbenos directo.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  <MessageCircle className="size-4" />
                  Abrir WhatsApp
                </a>
              </>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-muted/70">
                Próximamente disponible.
              </p>
            )}
          </div>
        </div>

        {/* Form panel */}
        <div className="rounded-2xl border border-border/80 bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Solicitud de proyecto</h2>
          <p className="mt-1 mb-6 text-sm text-muted">
            Completa el formulario y nos pondremos en contacto.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
