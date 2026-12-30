import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";

export default function ListingNotFound() {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <EmptyState
        title="Listing not available"
        description="This hostel may have been removed or is still awaiting approval before becoming public."
        action={
          <Link
            href="/listings"
            className={buttonClasses({ variant: "primary" })}
          >
            Browse approved listings
          </Link>
        }
      />
    </div>
  );
}
