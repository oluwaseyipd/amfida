"use client";

import { ErrorState } from "@/components/ui/states";

export default function AdminListingsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 lg:px-8">
      <ErrorState
        title="Could not load listings"
        description="Something went wrong while fetching listings for admin review."
        onRetry={reset}
      />
    </div>
  );
}
