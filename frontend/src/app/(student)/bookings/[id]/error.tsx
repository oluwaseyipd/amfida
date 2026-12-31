"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/states";

export default function BookingDetailError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 lg:px-8">
      <ErrorState
        title="Could not load this booking"
        description="Something went wrong while fetching booking details. Check your connection and try again."
        onRetry={reset}
        action={
          <Link
            href="/bookings"
            className={buttonClasses({ variant: "primary" })}
          >
            Back to bookings
          </Link>
        }
      />
    </div>
  );
}
