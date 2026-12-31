import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAgentProfile } from "@/lib/api/agent";
import { NewListingForm } from "@/components/features/new-listing-form";

export const metadata: Metadata = {
  title: "New listing",
  description:
    "Submit a new hostel listing with photos, video, rent, fees, location, amenities, and house rules.",
};

export default async function NewListingPage() {
  const profile = await getAgentProfile();

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="space-y-2 border-b border-muted pb-5">
        <Link
          href="/agent"
          className="inline-flex min-h-11 items-center gap-2 rounded-control text-small font-semibold text-primary transition-opacity hover:opacity-80"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to dashboard
        </Link>
        <h1 className="font-heading text-h1 font-bold text-primary">
          Create a listing
        </h1>
        <p className="text-body text-foreground-muted">
          Submitted listings stay private until an Amfida admin reviews and
          approves them.
        </p>
      </div>

      <NewListingForm profile={profile} />
    </div>
  );
}
