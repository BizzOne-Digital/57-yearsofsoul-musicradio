import type { Metadata } from "next";
import Link from "next/link";
import { XCircle } from "lucide-react";
import { StatusPage } from "@/components/ui/StatusPage";

export const metadata: Metadata = { title: "Payment Cancelled", robots: { index: false, follow: false } };

export default function PaymentCancelPage() {
  return (
    <StatusPage
      icon={<XCircle className="h-8 w-8" />}
      title="Payment cancelled"
      actions={
        <>
          <Link href="/contact?inquiry=payment" className="btn-primary">Ask a Question</Link>
          <Link href="/" className="btn-outline">Back to Home</Link>
        </>
      }
    >
      <p>Your checkout was cancelled and no payment was taken. If you need help or a new payment link, get in touch.</p>
    </StatusPage>
  );
}
