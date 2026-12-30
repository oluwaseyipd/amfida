import { mockBookings, mockListings } from "@/lib/mock-data";
import type { BookingWithDetails } from "@/lib/types";

function attachListing(bookingId: string): BookingWithDetails | null {
  const booking = mockBookings.find((item) => item.id === bookingId);
  if (!booking) return null;

  const listing = mockListings.find((item) => item.id === booking.listing_id);
  if (!listing) return null;

  return {
    ...booking,
    listing,
  };
}

export async function getStudentBookings(): Promise<BookingWithDetails[]> {
  const items: BookingWithDetails[] = [];
  for (const booking of mockBookings) {
    const listing = mockListings.find((item) => item.id === booking.listing_id);
    if (listing) {
      items.push({ ...booking, listing });
    }
  }
  return items;
}

export async function getStudentBookingById(
  id: string
): Promise<BookingWithDetails | null> {
  return attachListing(id);
}
