"use client";

import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import { StatusPage } from "@/components/ui/StatusPage";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <StatusPage
      icon={<AlertTriangle className="h-8 w-8" />}
      title="Something went wrong"
      actions={
        <>
          <button type="button" onClick={reset} className="btn-primary">Try Again</button>
          <Link href="/" className="btn-outline">Back to Home</Link>
        </>
      }
    >
      <p>An unexpected error occurred while loading this page. Please try again.</p>
    </StatusPage>
  );
}
