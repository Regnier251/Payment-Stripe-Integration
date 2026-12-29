-- =============================================================
-- BASELINE: refleja EXACTAMENTE el proyecto hosted el 2026-12-23
-- (tablas + políticas originales + catálogo, aplicados a mano vía
-- SQL Editor por el usuario). Se registra como historial inicial;
-- NO se vuelve a ejecutar contra el proyecto remoto.
-- =============================================================

create table public.services (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  description text not null,
  price integer not null,                     -- centavos (formato Stripe)
  currency text default 'mxn' not null,
  billing_type text check (billing_type in ('one_time', 'recurring')) not null,
  features text[] default '{}',
  stripe_price_id text,
  is_active boolean default true,
  created_at timestamptz default now() not null
);

create table public.orders (
  id uuid default gen_random_uuid() primary key,
  customer_name text,
  customer_email text not null,
  service_id uuid references public.services(id) on delete set null,
  stripe_session_id text unique not null,
  status text check (status in ('pending', 'paid', 'canceled')) default 'pending',
  amount integer not null,
  billing_type text check (billing_type in ('one_time', 'recurring')) not null,
  created_at timestamptz default now() not null
);

create table public.bookings_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text,
  company text,
  message text not null,
  preferred_date text,
  status text check (status in ('new', 'contacted')) default 'new',
  created_at timestamptz default now() not null
);

-- RLS
alter table public.services enable row level security;
alter table public.orders enable row level security;
alter table public.bookings_messages enable row level security;

create policy "Servicios públicos visibles" on public.services
  for select using (is_active = true);

create policy "Insertar mensajes público" on public.bookings_messages
  for insert with check (true);

-- Catálogo inicial
insert into public.services (title, slug, description, price, billing_type, features) values
('Landing Page Profesional', 'landing-page', 'Sitio de una página diseñado para convertir visitantes en clientes: velocidad, SEO y una propuesta de valor clara.', 1200000, 'one_time', array['Diseño responsive mobile-first','Copywriting orientado a conversión','SEO técnico y metadatos','Formulario de contacto integrado','Entrega en 2 semanas']),
('Tienda Online', 'tienda-online', 'Catálogo de productos, carrito y pagos con Stripe: tu negocio vendiendo las 24 horas del día.', 4500000, 'one_time', array['Catálogo y fichas de producto','Carrito y checkout con Stripe','Panel de administración de pedidos','Pasarela de pagos configurada','Capacitación de uso incluida']),
('Aplicación Web a Medida', 'app-web', 'Sistemas internos, dashboards y plataformas construidos exactamente para las necesidades de tu operación.', 8000000, 'one_time', array['Análisis de requerimientos','Arquitectura y base de datos','Desarrollo iterativo con entregas','Documentación técnica','Soporte de lanzamiento 30 días']),
('Mantenimiento y Soporte', 'mantenimiento-mensual', 'Tu sitio siempre actualizado, seguro y funcionando, con soporte técnico cuando lo necesites.', 350000, 'recurring', array['Actualizaciones y respaldos','Monitoreo de uptime','1 hora de cambios al mes','Soporte por correo','Reporte mensual de estado']),
('Hosting y Monitoreo Gestionado', 'hosting-gestionado', 'Infraestructura administrada de punta a punta: velocidad, certificados SSL y monitoreo proactivo sin que toques nada.', 120000, 'recurring', array['Hosting administrado','Certificado SSL con renovación automática','Monitoreo 24/7','CDN y caché','Alertas por correo']),
('Crecimiento y SEO Continuo', 'crecimiento-seo', 'Mejora continua de posicionamiento y contenido para que nuevos clientes te encuentren cada mes.', 650000, 'recurring', array['Auditoría SEO inicial','Investigación de palabras clave','Optimización técnica mensual','Reporte de métricas','Reunión mensual de estrategia']);
