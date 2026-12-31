"use client";

import { ErrorState } from "@/components/ui/states";

export default function AdminAgentsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 lg:px-8">
      <ErrorState
        title="Could not load agents"
        description="Something went wrong while fetching agent verification submissions."
        onRetry={reset}
      />
    </div>
  );
}
