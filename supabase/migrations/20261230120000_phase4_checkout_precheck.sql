-- =============================================================
-- Fase 4a · Pre-check anti doble contratación (checkout)
--
-- Función RPC que responde "¿este correo ya pagó este servicio?"
-- sin exponer la tabla orders al navegador (RLS la mantiene cerrada).
--
-- Por qué una función y no una policy:
--   * orders es ilegible para anon (correcto: son datos privados).
--   * Pero /api/checkout necesita UNA consulta antes de crear el pago.
--   * SECURITY DEFINER ejecuta con los permisos del owner (postgres),
--     devuelve únicamente un booleano: la superficie expuesta es mínima.
--   * search_path fijado = higiene estándar en funciones SECURITY DEFINER.
-- =============================================================

create or replace function public.has_paid_service(p_service_slug text, p_email text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.orders o
    join public.services s on s.id = o.service_id
    where lower(s.slug) = lower(p_service_slug)
      and lower(o.customer_email) = lower(p_email)
      and o.status = 'paid'
  );
$$;

-- Higiene de permisos: solo los roles de la API de Supabase pueden llamarla
revoke execute on function public.has_paid_service(text, text) from public;
grant execute on function public.has_paid_service(text, text)
  to anon, authenticated, service_role;
