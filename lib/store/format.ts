// Client-safe formatting + shipping rules shared by server and client code.
// Keep this file free of database imports.

export function formatPrice(cents: number): string {
  const dollars = cents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: dollars % 1 === 0 ? 0 : 2,
  }).format(dollars);
}

/** Free shipping at or above this subtotal. */
export const FREE_SHIPPING_THRESHOLD_CENTS = 12000;

/** Flat-rate shipping below the free threshold. */
export const FLAT_SHIPPING_CENTS = 800;

export function shippingForSubtotal(subtotalCents: number): number {
  if (subtotalCents <= 0) return 0;
  return subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;
}
