import { z } from "zod";

/**
 * Contact form schema — the SINGLE source of truth for validation.
 * The same schema runs twice: in the Server Action (authoritative) and
 * available to the client form (instant feedback). That is the Zod
 * pattern: one contract, validated on both sides, zero drift.
 */

const emptyToUndefined = (v: unknown) =>
  typeof v === "string" && v.trim() === "" ? undefined : v;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Escribe al menos 2 caracteres")
    .max(80, "Máximo 80 caracteres"),
  email: z
    .string()
    .trim()
    .email("Correo electrónico no válido")
    .max(120, "Máximo 120 caracteres"),
  phone: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .regex(/^\+?[0-9\s()-]{7,20}$/, "Teléfono no válido")
      .optional(),
  ),
  company: z.preprocess(
    emptyToUndefined,
    z.string().trim().max(80, "Máximo 80 caracteres").optional(),
  ),
  preferred_date: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Selecciona una fecha válida")
      .optional(),
  ),
  message: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poco más (mínimo 10 caracteres)")
    .max(2000, "Máximo 2000 caracteres"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactField =
  | "name"
  | "email"
  | "phone"
  | "company"
  | "preferred_date"
  | "message";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
};
