"use client";

import { ErrorState } from "@/components/ui/states";

export default function NewListingError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <ErrorState
        title="Could not load listing form"
        description="Something went wrong while preparing the new listing form."
        onRetry={reset}
      />
    </div>
  );
}
