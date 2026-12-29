"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";

import { submitContact } from "@/app/(public)/contacto/actions";
import type { ContactFormState } from "@/lib/validators/contact";

const INITIAL_STATE: ContactFormState = { status: "idle" };

type FieldProps = {
  label: string;
  name: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Labeled input with inline error (textarea when type="textarea"). */
function Field({ label, name, error, type = "text", ...rest }: FieldProps) {
  const base = `w-full rounded-xl border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 ${
    error ? "border-red-500/70" : "border-border"
  }`;

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea id={name} name={name} rows={5} className={base} {...rest} />
      ) : (
        <input id={name} name={name} type={type} className={base} {...rest} />
      )}
      {error && (
        <p className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Contact form: client component wired to the Server Action via
 * useActionState (React 19). Validation runs in the action (server);
 * errors come back per-field and render inline. `pending` disables
 * the submit button, which is also our double-submit guard.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    INITIAL_STATE,
  );
  // Local dismiss so the user can send another message after a success.
  const [dismissed, setDismissed] = useState(false);

  if (state.status === "success" && !dismissed) {
    return (
      <div className="rounded-2xl border border-accent/40 bg-accent/10 p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-accent" />
        <h2 className="mt-4 text-lg font-semibold">Mensaje enviado</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Gracias por escribirnos: te responderemos en menos de 24 horas a tu
          correo.
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="mt-6 text-sm font-medium text-accent hover:underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state.status === "error" && state.message && (
        <p
          className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          role="alert"
        >
          <TriangleAlert className="size-4 shrink-0" />
          {state.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Nombre *"
          name="name"
          placeholder="Tu nombre"
          autoComplete="name"
          required
          error={errors.name}
        />
        <Field
          label="Correo *"
          name="email"
          type="email"
          placeholder="tu@correo.com"
          autoComplete="email"
          required
          error={errors.email}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Teléfono"
          name="phone"
          type="tel"
          placeholder="+52 55 1234 5678"
          autoComplete="tel"
          error={errors.phone}
        />
        <Field
          label="Empresa"
          name="company"
          placeholder="Nombre de tu empresa"
          autoComplete="organization"
          error={errors.company}
        />
      </div>

      <Field
        label="Fecha preferida"
        name="preferred_date"
        type="date"
        error={errors.preferred_date}
      />

      <Field
        label="Cuéntanos tu proyecto *"
        name="message"
        type="textarea"
        placeholder="¿Qué necesitas? ¿Qué plazo tienes en mente?"
        required
        error={errors.message}
      />

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Enviando…
          </>
        ) : (
          <>
            <Send className="size-4" />
            Enviar mensaje
          </>
        )}
      </button>

      <p className="text-center text-xs text-muted/70">
        * Campos obligatorios. Nunca compartimos tus datos.
      </p>
    </form>
  );
}
