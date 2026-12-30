import { Suspense } from "react";
import type { Metadata } from "next";
import { getApprovedAreas, getApprovedListings } from "@/lib/api/listings";
import { LoadingState } from "@/components/ui/states";
import { ListingsBrowser } from "@/components/features/listings-browser";

export const metadata: Metadata = {
  title: "Browse listings",
  description:
    "Filter approved off-campus student hostels by area, annual rent, and walking distance to campus.",
};

export default async function ListingsPage() {
  const [listings, areas] = await Promise.all([
    getApprovedListings(),
    getApprovedAreas(),
  ]);

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-1 border-b border-muted pb-5">
        <h1 className="font-heading text-h1 font-bold text-primary">
          Approved hostels
        </h1>
        <p className="text-body text-foreground-muted">
          Only listings from verified agents that passed review are shown here.
        </p>
      </header>

      <Suspense
        fallback={<LoadingState label="Loading hostel listings…" rows={5} />}
      >
        <ListingsBrowser listings={listings} areas={areas} />
      </Suspense>
    </div>
  );
}
