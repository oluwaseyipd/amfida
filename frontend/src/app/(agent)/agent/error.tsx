"use client";

import { ErrorState } from "@/components/ui/states";

export default function AgentDashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 lg:px-8">
      <ErrorState
        title="Could not load agent dashboard"
        description="Something went wrong while fetching your agent profile and listings."
        onRetry={reset}
      />
    </div>
  );
}
