import "server-only";
import Stripe from "stripe";
import { paymentsEnabled } from "@/config/payment";

/** Returns a Stripe client only when payments are explicitly enabled and a key exists. */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!paymentsEnabled || !key) return null;
  return new Stripe(key, { timeout: 15_000, maxNetworkRetries: 1 });
}

export type VerifiedPayment =
  | { status: "paid"; amount: number | null; currency: string | null; description: string | null }
  | { status: "unpaid" | "invalid" | "unavailable" };

/** Verifies a Checkout Session server-side — the success URL alone proves nothing. */
export async function verifyCheckoutSession(sessionId: string | undefined): Promise<VerifiedPayment> {
  const stripe = getStripe();
  if (!stripe) return { status: "unavailable" };
  if (!sessionId || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return { status: "invalid" };
  try {
    const s = await stripe.checkout.sessions.retrieve(sessionId);
    if (s.payment_status === "paid" || s.payment_status === "no_payment_required") {
      return {
        status: "paid",
        amount: s.amount_total,
        currency: s.currency,
        description: (s.metadata?.product as string | undefined) ?? null,
      };
    }
    return { status: "unpaid" };
  } catch {
    return { status: "invalid" };
  }
}
