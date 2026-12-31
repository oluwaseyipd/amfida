import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";

export default function BookingNotFound() {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <EmptyState
        title="Booking not found"
        description="We could not find an inspection booking with that ID."
        action={
          <Link
            href="/bookings"
            className={buttonClasses({ variant: "primary" })}
          >
            View my bookings
          </Link>
        }
      />
    </div>
  );
}
