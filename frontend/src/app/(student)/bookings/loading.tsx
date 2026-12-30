import { LoadingState } from "@/components/ui/states";

export default function BookingsLoading() {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <LoadingState label="Loading your bookings…" rows={5} />
    </div>
  );
}
