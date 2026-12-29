// HashDelivery · smoke test of the contact pipeline (Fase 3).
// Runs the REAL zod schema + the REAL anon insert (same code path as the
// Server Action). Usage:
//   node --env-file=.env.local scripts/test-contact.ts
//
// NOTE: inserts one row marked SMOKE TEST into bookings_messages (anon
// policy allows it) — delete it later from the SQL Editor if you want.

import { createClient } from "@supabase/supabase-js";
import { contactSchema } from "../lib/validators/contact.ts";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !key) {
  console.error("✗ Missing env vars");
  process.exit(1);
}

// 1) Valid payload must pass validation
const valid = contactSchema.safeParse({
  name: "  SMOKE TEST — borrar  ",
  email: "smoke-test@hashdelivery.dev",
  phone: "  ", // empty-ish phone -> preprocessed to undefined (valid)
  company: "",
  preferred_date: "2027-01-15",
  message: "Prueba de extremo a extremo del formulario de contacto.",
});
console.log(
  valid.success
    ? "✓ Zod: payload válido aceptado (trim aplicado, vacíos → null)"
    : `✗ Zod rechazó un payload válido: ${JSON.stringify(valid.error.issues)}`,
);

// 2) Invalid payloads must fail (client can't be trusted — server gate)
const bad = contactSchema.safeParse({
  name: "x", // too short
  email: "no-es-un-correo",
  message: "corto",
});
const badFields = bad.success ? [] : bad.error.issues.map((i) => i.path[0]);
console.log(
  !bad.success && badFields.includes("name") && badFields.includes("email")
    ? `✓ Zod: payload inválido rechazado (campos: ${badFields.join(", ")})`
    : `✗ Zod debería haber rechazado: ${JSON.stringify(badFields)}`,
);

// 3) Real insert through the anon key + public policy (like the action)
const supabase = createClient(url, key);
const { error } = await supabase.from("bookings_messages").insert({
  name: valid.success ? valid.data.name : "SMOKE TEST",
  email: "smoke-test@hashdelivery.dev",
  message: "Prueba de extremo a extremo del formulario de contacto.",
  preferred_date: "2027-01-15",
});
console.log(
  error
    ? `✗ Insert vía anon falló: ${error.message}`
    : "✓ Insert vía anon OK (RLS messages_public_insert funciona)",
);
