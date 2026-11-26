/**
 * Payment configuration — Stripe Checkout proposed, pending client approval.
 *
 * No prices are invented. Recommended flow: the station confirms a quote, then
 * sends the customer a Stripe Payment Link created in the Stripe Dashboard.
 * The optional /api/checkout route only accepts product keys listed below with
 * server-defined amounts — a client-submitted amount is never trusted.
 */
export const paymentsEnabled = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";

export type ApprovedProduct = {
  name: string;
  /** Amount in the smallest currency unit (e.g. cents). */
  unitAmount: number;
  currency: string;
};

/** Add entries ONLY after the client approves the service, price and currency. */
export const approvedProducts: Record<string, ApprovedProduct> = {
  // "artist-spotlight": { name: "Artist Spotlight", unitAmount: 0, currency: "usd" },
};
