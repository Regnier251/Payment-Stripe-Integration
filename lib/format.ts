/**
 * Display formatting helpers.
 * DB stores money in minor units (centavos) — never format by hand string
 * surgery; always divide by 100 and let Intl handle locale + currency rules.
 */
export function formatPrice(amount: number, currency = "mxn"): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: currency.toUpperCase(),
    // show decimals only when they exist: $12,000 instead of $12,000.00
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount / 100);
}

/** Suffix for recurring prices, e.g. "$3,500 / mes". */
export function billingSuffix(billingType: string): string {
  return billingType === "recurring" ? "/ mes" : "";
}

/** Short badge label for a billing type. */
export function billingLabel(billingType: string): string {
  return billingType === "recurring" ? "Suscripción" : "Pago único";
}
