import { mockListings } from "@/lib/mock-data";
import type { Listing } from "@/lib/types";

export async function getListings(): Promise<Listing[]> {
  return [...mockListings];
}

export async function getApprovedListings(): Promise<Listing[]> {
  return mockListings.filter((listing) => listing.status === "approved");
}

export async function getApprovedListingById(
  id: string
): Promise<Listing | null> {
  return (
    mockListings.find(
      (listing) => listing.id === id && listing.status === "approved"
    ) ?? null
  );
}

export async function getListingById(id: string): Promise<Listing | null> {
  return mockListings.find((listing) => listing.id === id) ?? null;
}

export async function getApprovedAreas(): Promise<string[]> {
  const areas = new Set<string>();
  for (const listing of mockListings) {
    if (listing.status === "approved") {
      areas.add(listing.area);
    }
  }
  return Array.from(areas).sort((a, b) => a.localeCompare(b));
}
