import { mockAgentProfile, mockBookings, mockListings } from "@/lib/mock-data";
import type { AgentProfile, BookingWithDetails, Listing } from "@/lib/types";

export async function getAgentProfile(): Promise<AgentProfile> {
  return { ...mockAgentProfile };
}

export async function getAgentListings(): Promise<Listing[]> {
  return mockListings.filter(
    (listing) => listing.agent_id === mockAgentProfile.id
  );
}

export async function getAgentBookings(): Promise<BookingWithDetails[]> {
  const results: BookingWithDetails[] = [];
  for (const booking of mockBookings) {
    if (booking.agent_id !== mockAgentProfile.id) continue;
    const listing = mockListings.find((item) => item.id === booking.listing_id);
    if (listing) {
      results.push({ ...booking, listing });
    }
  }
  return results;
}
