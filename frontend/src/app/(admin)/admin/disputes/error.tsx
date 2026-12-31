"use client";

import { ErrorState } from "@/components/ui/states";

export default function AdminDisputesError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 lg:px-8">
      <ErrorState
        title="Could not load disputes"
        description="Something went wrong while fetching dispute cases."
        onRetry={reset}
      />
    </div>
  );
}
