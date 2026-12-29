import { cacheLife, cacheTag } from "next/cache";

import { getSupabasePublic } from "@/lib/supabase/client";
import type { Service } from "@/lib/types";

/**
 * Data access layer for the public catalog.
 *
 * Why "use cache": this is the Next 16 (cacheComponents) caching primitive.
 * The first request pays the Supabase round-trip; later requests get the
 * cached array instantly. Tag "services" is the future invalidation hook:
 * in Phase 6, the admin CRUD will call revalidateTag("services") so edits
 * appear immediately.
 *
 * IMPORTANT: these cached functions hold the ANON (public, RLS-filtered)
 * view — active services only. Admin-only queries (including inactive
 * rows) must NOT share this cache; they will use their own client
 * (authenticated, Phase 6).
 */

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  const supabase = getSupabasePublic();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(`services query failed: ${error.message}`);
  }
  return data ?? [];
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  const supabase = getSupabasePublic();
  // maybeSingle(): 0 rows -> (data: null, error: null) -> caller calls notFound()
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw new Error(`service by slug "${slug}" failed: ${error.message}`);
  }
  return data ?? null;
}
