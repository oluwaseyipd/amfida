"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/states";

export default function ListingDetailError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 lg:px-8">
      <ErrorState
        title="Could not load this hostel"
        description="Something went wrong while fetching listing details. Check your connection and try again."
        onRetry={reset}
        action={
          <Link
            href="/listings"
            className={buttonClasses({ variant: "primary" })}
          >
            Back to listings
          </Link>
        }
      />
    </div>
  );
}
