import { NextResponse } from "next/server";
import { z } from "zod";
import { approvedProducts } from "@/config/payment";
import { getStripe } from "@/lib/payments";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Creates a Stripe Checkout Session for an APPROVED product key only.
 * The amount always comes from server config — never from the request body.
 * Disabled (503) until NEXT_PUBLIC_PAYMENTS_ENABLED=true and STRIPE_SECRET_KEY are set.
 */
const bodySchema = z.object({ product: z.string().trim().min(1).max(64), email: z.string().email().max(200).optional() });

export async function POST(req: Request) {
  const noStore = { "Cache-Control": "no-store" };
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Online payments are not available yet. Please contact us." }, { status: 503, headers: noStore });
  }

  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400, headers: noStore });

  const product = approvedProducts[parsed.data.product];
  if (!product || product.unitAmount <= 0) {
    return NextResponse.json({ error: "Unknown or unapproved service." }, { status: 404, headers: noStore });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: { currency: product.currency, unit_amount: product.unitAmount, product_data: { name: product.name } },
        },
      ],
      customer_email: parsed.data.email,
      metadata: { product: product.name },
      success_url: `${siteConfig.url}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteConfig.url}/payment/cancel`,
    });
    return NextResponse.json({ url: session.url }, { headers: noStore });
  } catch (err) {
    console.error("[checkout] failed:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json({ error: "Could not start checkout. Please try again later." }, { status: 502, headers: noStore });
  }
}
