import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getStudentBookingById,
  getStudentBookings,
} from "@/lib/api/bookings";
import { BookingDetailView } from "@/components/features/booking-detail-view";

export async function generateStaticParams() {
  const bookings = await getStudentBookings();
  return bookings.map((booking) => ({ id: booking.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const booking = await getStudentBookingById(id);

  if (!booking) {
    return { title: "Booking not found" };
  }

  return {
    title: `Booking ${booking.id}`,
    description: `Inspection booking status for ${booking.listing.title}.`,
  };
}

export default async function BookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const booking = await getStudentBookingById(id);

  if (!booking) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <Link
        href="/bookings"
        className="inline-flex min-h-11 items-center gap-2 rounded-control text-small font-semibold text-primary transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to bookings
      </Link>

      <BookingDetailView initialBooking={booking} />
    </div>
  );
}
