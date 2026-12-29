// HashDelivery · smoke test de conexión a Supabase.
// Ejecutar desde la raíz del proyecto:
//   node --env-file=.env.local scripts/check-supabase.mjs
// Lee SOLO por la vía pública (anon key + RLS), igual que hará la app.

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key || key.includes("REEMPLAZA")) {
  console.error("✗ Faltan variables de entorno (URL o publishable key).");
  process.exit(1);
}

const supabase = createClient(url, key);

const { data: services, error } = await supabase
  .from("services")
  .select("title, slug, price, billing_type")
  .order("created_at", { ascending: true })
  .limit(10);

if (error) {
  console.error(`✗ Error de Supabase: ${error.message}`);
  process.exit(1);
}

console.log(`✓ Conexión OK — ${services.length} servicios visibles vía anon key (RLS):`);
for (const s of services) {
  const mxn = (s.price / 100).toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
  });
  console.log(`  · ${s.title.padEnd(32)} ${mxn.padStart(12)}  ${s.billing_type}`);
}

// Nota sobre orders: un SELECT vacío vía anon NO demuestra que RLS bloquee
// (RLS deny-all devuelve array vacío sin error, igual que una tabla vacía).
// La prueba definitiva la hicimos aparte (1 vez): INSERT rechazado con
// 401/42501 "new row violates row-level security policy" — RLS funciona.
