-- =============================================================
-- Review de Fase 1 (mejoras del code review).
-- Estado: PENDIENTE — aún NO aplicada al proyecto hosted.
-- Se aplicará con el OK del usuario (SQL Editor o db push).
-- Qué cambia, en cristiano:
--   1. orders gana stripe_customer_id / stripe_subscription_id /
--      currency: el webhook de Stripe (Fase 4) los necesita.
--   2. bookings_messages.preferred_date pasa de text a date:
--      Postgres valida y permite comparar/ordenar fechas reales.
--   3. Políticas de admin (to authenticated) para las Fases 5/6.
--   4. Índice único parcial ANTI-DOBLE-COBRO: a nivel de base de datos es
--      físicamente imposible registrar dos órdenes pagadas del mismo
--      servicio para el mismo cliente (email). Red de seguridad final.
-- No toca datos: la BD no tiene órdenes ni mensajes todavía.
-- =============================================================

-- 1) Columnas que la Fase 4 (Stripe) requerirá
alter table public.orders
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists currency text default 'mxn' not null;

-- 4) ANTI-DOBLE-COBRO: un (servicio, email) solo puede tener UNA orden pagada.
--    lower() para emails case-insensitive; WHERE partial para ignorar
--    pending/canceled. Suspensions de suscripción (status manejado aparte).
create unique index if not exists orders_service_email_paid_uq
  on public.orders (service_id, lower(customer_email))
  where status = 'paid';

-- 2) preferred_date como date real
alter table public.bookings_messages
  alter column preferred_date type date using (preferred_date)::date;

-- 3) Políticas para el panel admin (usuarios autenticados, Fase 5/6)
create policy "services_admin_select" on public.services
  for select to authenticated using (true);
create policy "services_admin_insert" on public.services
  for insert to authenticated with check (true);
create policy "services_admin_update" on public.services
  for update to authenticated using (true) with check (true);
create policy "services_admin_delete" on public.services
  for delete to authenticated using (true);

create policy "orders_admin_select" on public.orders
  for select to authenticated using (true);

create policy "messages_admin_select" on public.bookings_messages
  for select to authenticated using (true);
create policy "messages_admin_update" on public.bookings_messages
  for update to authenticated using (true) with check (true);
