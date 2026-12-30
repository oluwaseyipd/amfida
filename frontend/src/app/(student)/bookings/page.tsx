import type { Metadata } from "next";
import { getStudentBookings } from "@/lib/api/bookings";
import { BookingsList } from "@/components/features/bookings-list";

export const metadata: Metadata = {
  title: "My bookings",
  description:
    "Track your hostel inspection requests, held fees, disputes, and outcomes.",
};

export default async function BookingsPage() {
  const bookings = await getStudentBookings();

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-1 border-b border-muted pb-5">
        <h1 className="font-heading text-h1 font-bold text-primary">
          My bookings
        </h1>
        <p className="text-body text-foreground-muted">
          Follow each inspection request from agent acceptance to held fee
          release or refund.
        </p>
      </header>

      <BookingsList bookings={bookings} />
    </div>
  );
}
