import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null = null;

/**
 * Public (anon-key) Supabase client.
 *
 * Used from server components / route handlers for public data reads.
 * RLS applies: the DB itself — not the app — decides what the `anon`
 * role can see (only active services, per the Phase 1 policies).
 *
 * User sessions (Supabase Auth + @supabase/ssr) arrive in Phase 5;
 * server-only privileged access (webhook, service_role) in Phase 4.
 */
export function getSupabasePublic(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing Supabase env vars: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local",
    );
  }

  cached ??= createClient(url, anonKey, {
    auth: { persistSession: false },
  });

  return cached;
}
