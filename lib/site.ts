/**
 * Site-wide constants and small config accessors.
 * Keep user-facing contact info here so it lives in exactly one place.
 */

export const SITE = {
  name: "HashDelivery",
  tagline: "Desarrollo web y soluciones digitales",
  /** Placeholder until the real domain exists; used only as display text. */
  contactEmail: "contacto@hashdelivery.com",
  responseTime: "menos de 24 horas",
} as const;

/**
 * WhatsApp deep link from NEXT_PUBLIC_WHATSAPP_NUMBER (digits only,
 * with country code, e.g. 5215512345678).
 * Returns null when unset — the contact page then hides the button
 * and shows a hint instead, so we never render a broken wa.me link.
 */
export function getWhatsAppLink(): string | null {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
  if (!number) return null;
  const text = encodeURIComponent(
    "Hola HashDelivery, quiero información sobre sus servicios",
  );
  return `https://wa.me/${number}?text=${text}`;
}
