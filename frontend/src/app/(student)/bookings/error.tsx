"use client";

import { ErrorState } from "@/components/ui/states";

export default function BookingsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 lg:px-8">
      <ErrorState
        title="Could not load your bookings"
        description="Something went wrong while fetching your inspection bookings. Check your connection and try again."
        onRetry={reset}
      />
    </div>
  );
}
