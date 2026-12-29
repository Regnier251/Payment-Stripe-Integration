-- =============================================================
-- ⚠️ SUPERSEDED: la fuente de verdad del esquema ahora es
-- supabase/migrations/ (CLI de Supabase). Este archivo se conserva
-- como referencia del review de Fase 1. No lo ejecutes de nuevo.
-- =============================================================

-- -------------------------------------------------------------
-- services: catálogo público
-- -------------------------------------------------------------
create table public.services (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  description text not null,
  price integer not null,                     -- centavos: 1200000 = $12,000.00 MXN (mismo formato que Stripe)
  currency text default 'mxn' not null,
  billing_type text check (billing_type in ('one_time', 'recurring')) not null,
  features text[] default '{}',
  stripe_price_id text,
  is_active boolean default true,
  created_at timestamptz default now() not null
);

-- -------------------------------------------------------------
-- orders: pedidos generados por Stripe Checkout.
-- Nadie las escribe desde el navegador: las crea/actualiza el
-- webhook (Fase 4, con la clave service_role del servidor).
-- -------------------------------------------------------------
create table public.orders (
  id uuid default gen_random_uuid() primary key,
  customer_name text,
  customer_email text not null,
  service_id uuid references public.services(id) on delete set null,
  stripe_session_id text unique not null,
  stripe_customer_id text,                    -- lo llena el webhook (Fase 4): identifica al comprador
  stripe_subscription_id text,               -- solo cuando billing_type = 'recurring' (Fase 4)
  status text check (status in ('pending', 'paid', 'canceled')) default 'pending',
  amount integer not null,                   -- snapshot del importe pagado (centavos)
  currency text default 'mxn' not null,      -- snapshot de la moneda junto al importe
  billing_type text check (billing_type in ('one_time', 'recurring')) not null,
  created_at timestamptz default now() not null
);

-- -------------------------------------------------------------
-- bookings_messages: formulario de contacto / citas
-- -------------------------------------------------------------
create table public.bookings_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text,
  company text,
  message text not null,
  preferred_date date,                        -- tipo date (no text): Postgres valida el formato real
  status text check (status in ('new', 'contacted')) default 'new',
  created_at timestamptz default now() not null
);

-- =============================================================
-- RLS (Row Level Security)
-- Modelo mental: hay 3 "sombreros" de acceso a la misma BD:
--   * anon           -> clave anónima del navegador (pública, va en el cliente)
--   * authenticated  -> usuario con sesión iniciada (Fase 5: admins)
--   * service_role   -> clave SECRETA solo del servidor; BYPASSA RLS
-- Regla de oro: RLS activada SIN políticas = nadie entra (deny all).
-- Varias políticas permisivas se combinan con OR.
-- =============================================================

alter table public.services enable row level security;
alter table public.orders enable row level security;
alter table public.bookings_messages enable row level security;

-- services: el público (anon) solo ve servicios activos
create policy "services_public_select"
  on public.services for select
  using (is_active = true);

-- services: un admin autenticado ve y gestiona todo (Fase 6)
create policy "services_admin_select"
  on public.services for select
  to authenticated using (true);
create policy "services_admin_insert"
  on public.services for insert
  to authenticated with check (true);
create policy "services_admin_update"
  on public.services for update
  to authenticated using (true) with check (true);
create policy "services_admin_delete"
  on public.services for delete
  to authenticated using (true);

-- orders: SIN política para anon = nadie las ve desde el navegador
-- (el webhook escribe con service_role, que no pasa por RLS).
create policy "orders_admin_select"
  on public.orders for select
  to authenticated using (true);

-- bookings_messages: el público puede enviar mensajes...
create policy "messages_public_insert"
  on public.bookings_messages for insert
  with check (true);
-- ...y el admin autenticado lee y marca como contactado (Fase 6)
create policy "messages_admin_select"
  on public.bookings_messages for select
  to authenticated using (true);
create policy "messages_admin_update"
  on public.bookings_messages for update
  to authenticated using (true) with check (true);

-- =============================================================
-- Catálogo inicial (seed): 6 servicios, mezcla de pago único
-- y suscripción. Precios en centavos MXN.
-- =============================================================
insert into public.services (title, slug, description, price, billing_type, features) values
(
  'Landing Page Profesional', 'landing-page',
  'Sitio de una página diseñado para convertir visitantes en clientes: velocidad, SEO y una propuesta de valor clara.',
  1200000, 'one_time',
  array['Diseño responsive mobile-first','Copywriting orientado a conversión','SEO técnico y metadatos','Formulario de contacto integrado','Entrega en 2 semanas']
),
(
  'Tienda Online', 'tienda-online',
  'Catálogo de productos, carrito y pagos con Stripe: tu negocio vendiendo las 24 horas del día.',
  4500000, 'one_time',
  array['Catálogo y fichas de producto','Carrito y checkout con Stripe','Panel de administración de pedidos','Pasarela de pagos configurada','Capacitación de uso incluida']
),
(
  'Aplicación Web a Medida', 'app-web',
  'Sistemas internos, dashboards y plataformas construidos exactamente para las necesidades de tu operación.',
  8000000, 'one_time',
  array['Análisis de requerimientos','Arquitectura y base de datos','Desarrollo iterativo con entregas','Documentación técnica','Soporte de lanzamiento 30 días']
),
(
  'Mantenimiento y Soporte', 'mantenimiento-mensual',
  'Tu sitio siempre actualizado, seguro y funcionando, con soporte técnico cuando lo necesites.',
  350000, 'recurring',
  array['Actualizaciones y respaldos','Monitoreo de uptime','1 hora de cambios al mes','Soporte por correo','Reporte mensual de estado']
),
(
  'Hosting y Monitoreo Gestionado', 'hosting-gestionado',
  'Infraestructura administrada de punta a punta: velocidad, certificados SSL y monitoreo proactivo sin que toques nada.',
  120000, 'recurring',
  array['Hosting administrado','Certificado SSL con renovación automática','Monitoreo 24/7','CDN y caché','Alertas por correo']
),
(
  'Crecimiento y SEO Continuo', 'crecimiento-seo',
  'Mejora continua de posicionamiento y contenido para que nuevos clientes te encuentren cada mes.',
  650000, 'recurring',
  array['Auditoría SEO inicial','Investigación de palabras clave','Optimización técnica mensual','Reporte de métricas','Reunión mensual de estrategia']
);
