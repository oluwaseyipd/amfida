import { LoadingState } from "@/components/ui/states";

export default function NewListingLoading() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <LoadingState label="Loading listing form…" rows={6} />
    </div>
  );
}
