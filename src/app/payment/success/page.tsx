import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { StatusPage } from "@/components/ui/StatusPage";
import { verifyCheckoutSession } from "@/lib/payments";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Payment Status", robots: { index: false, follow: false } };

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  const result = await verifyCheckoutSession(session_id);

  if (result.status === "paid") {
    const amount =
      result.amount != null && result.currency
        ? new Intl.NumberFormat("en", { style: "currency", currency: result.currency.toUpperCase() }).format(result.amount / 100)
        : null;
    return (
      <StatusPage icon={<CheckCircle2 className="h-8 w-8" />} title="Payment confirmed">
        <p>
          Thank you. Your payment{amount ? ` of ${amount}` : ""}
          {result.description ? ` for ${result.description}` : ""} was received. A receipt has been sent by our payment
          provider. We&apos;ll be in touch about next steps.
        </p>
      </StatusPage>
    );
  }

  if (result.status === "unpaid") {
    return (
      <StatusPage icon={<Clock className="h-8 w-8" />} title="Payment not completed">
        <p>We couldn&apos;t confirm a completed payment for this checkout. If you were charged, please contact us.</p>
      </StatusPage>
    );
  }

  return (
    <StatusPage
      icon={<AlertTriangle className="h-8 w-8" />}
      title="We can't verify this payment"
      actions={
        <>
          <Link href="/contact?inquiry=payment" className="btn-primary">Contact Us</Link>
          <Link href="/" className="btn-outline">Back to Home</Link>
        </>
      }
    >
      <p>
        This page could not confirm a payment. If you believe you completed a payment, please contact us at{" "}
        <a className="text-gold underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </StatusPage>
  );
}
