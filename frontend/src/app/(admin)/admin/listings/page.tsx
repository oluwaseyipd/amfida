import type { Metadata } from "next";
import { getAdminListings } from "@/lib/api/admin";
import { AdminListingsView } from "@/components/features/admin-listings-view";

export const metadata: Metadata = {
  title: "Review listings",
  description: "Approve or reject hostel listings before they become public.",
};

export default async function AdminListingsPage() {
  const listings = await getAdminListings();

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-1 border-b border-muted pb-5">
        <h1 className="font-heading text-h1 font-bold text-primary">
          Listing review queue
        </h1>
        <p className="text-body text-foreground-muted">
          Only approved listings from verified agents become visible publicly.
        </p>
      </header>

      <AdminListingsView initialListings={listings} />
    </div>
  );
}
