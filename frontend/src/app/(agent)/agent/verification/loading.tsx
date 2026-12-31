import { LoadingState } from "@/components/ui/states";

export default function AgentVerificationLoading() {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <LoadingState label="Loading verification status…" rows={4} />
    </div>
  );
}
