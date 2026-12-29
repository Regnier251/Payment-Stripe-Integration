"use server";

import { getSupabasePublic } from "@/lib/supabase/client";
import {
  contactSchema,
  type ContactField,
  type ContactFormState,
} from "@/lib/validators/contact";

/**
 * Contact form Server Action.
 *
 * Security model: the browser can NEVER be trusted — anyone can craft a
 * POST bypassing the client form. Zod re-validates HERE (server side) as the
 * authoritative gate, then the insert runs with the anon key under RLS
 * (policy "messages_public_insert" allows exactly this insert, nothing else).
 *
 * useActionState signature: (previousState, formData) => nextState.
 */
export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    company: formData.get("company"),
    preferred_date: formData.get("preferred_date"),
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    // Map Zod issues into per-field errors for the form (first error per field)
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Revisa los campos marcados e inténtalo de nuevo.",
      fieldErrors,
    };
  }

  const supabase = getSupabasePublic();
  const { error } = await supabase.from("bookings_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone ?? null,
    company: parsed.data.company ?? null,
    preferred_date: parsed.data.preferred_date ?? null,
    message: parsed.data.message,
  });

  if (error) {
    // 42501 (RLS) or a Supabase outage — same safe message either way.
    return {
      status: "error",
      message:
        "No pudimos guardar tu mensaje. Inténtalo de nuevo en unos minutos.",
    };
  }

  return { status: "success" };
}
