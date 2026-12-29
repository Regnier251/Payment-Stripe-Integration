
<p align="center">
  <img src="https://jpzeelnlrwjeozvqblna.supabase.co/storage/v1/object/public/Resources/HashDelivery.jpeg" alt="HashDelivery+ Logo" width="500" />
</p>

# HashDelivery

Plataforma de servicios digitales con pagos en línea (**Stripe**) y catálogo gestionado en **Supabase**. Construida capa por capa para aprender cada pieza.

## Stack

- **Next.js 16** (App Router, TypeScript, Tailwind CSS v4)
- **Supabase** (PostgreSQL + RLS) — proyecto hosted
- **Stripe** (Checkout + webhooks, modo test)
- **Zod** · **lucide-react** · **framer-motion**


# Screenshots

<p align="center">
  <a href="https://youtu.be/tndMDuxVXcA">
    <img src="https://jpzeelnlrwjeozvqblna.supabase.co/storage/v1/object/public/Resources/Pasarela%20de%20pagos.png" alt="Watch the ICEdle Demo" width="600" />
  </a>
</p>

<p align="center">
  <a href="https://youtu.be/tndMDuxVXcA">
    <img src="https://jpzeelnlrwjeozvqblna.supabase.co/storage/v1/object/public/Resources/Cobro%20de%20pasarela%20de%20pagos.png" alt="Watch the ICEdle Demo" width="600" />
  </a>
</p>

## Puesta en marcha local

```bash
npm install
cp .env.example .env.local   # llena los secretos (ver tabla)
npm run dev                  # http://localhost:3000
