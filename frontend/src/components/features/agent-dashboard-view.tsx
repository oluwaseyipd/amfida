"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Building2, Clock, MapPin, Plus } from "lucide-react";
import type {
  AgentProfile,
  AgentVerificationStatus,
  Listing,
} from "@/lib/types";
import { formatDistance, formatKoboToNaira } from "@/lib/format";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { ListingStatusBadge } from "@/components/features/status-badge";
import { AgentVerificationBanner } from "@/components/features/agent-verification-banner";

const verificationStatuses: readonly AgentVerificationStatus[] = [
  "unverified",
  "pending",
  "verified",
  "rejected",
];

export function AgentDashboardView({
  profile,
  listings,
}: {
  profile: AgentProfile;
  listings: readonly Listing[];
}) {
  const [status, setStatus] = useState<AgentVerificationStatus>(
    profile.verification_status
  );

  const canSubmitListings = status === "verified";
  const rejectionReason =
    status === "rejected"
      ? (profile.verification_rejection_reason ??
        "Submitted ID photo was blurry. Upload a clear, uncropped scan.")
      : null;

  return (
    <div className="space-y-6">
      <AgentVerificationBanner
        status={status}
        rejectionReason={rejectionReason}
      />

      {process.env.NODE_ENV === "development" ? (
        <Card className="border-border bg-muted">
          <CardContent className="space-y-3">
            <p className="text-caption font-semibold text-foreground">
              Development preview: switch agent verification status
            </p>
            <div className="flex flex-wrap gap-2">
              {verificationStatuses.map((item) => (
                <Button
                  key={item}
                  variant={status === item ? "primary" : "outline"}
                  onClick={() => setStatus(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}

      <section aria-labelledby="agent-listings-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2
              id="agent-listings-heading"
              className="font-heading text-h2 font-semibold text-primary"
            >
              Your listings
            </h2>
            <p className="mt-1 text-small text-foreground-muted">
              Only approved listings from verified agents are visible to
              students.
            </p>
          </div>

          {canSubmitListings ? (
            <Link
              href="/agent/listings/new"
              className={buttonClasses({ variant: "primary" })}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              New listing
            </Link>
          ) : (
            <Button variant="primary" disabled>
              <Plus className="h-4 w-4" aria-hidden="true" />
              New listing
            </Button>
          )}
        </div>

        {listings.length === 0 ? (
          <EmptyState
            title="No listings yet"
            description={
              canSubmitListings
                ? "Create your first hostel listing to submit it for admin review."
                : "Complete verification before creating and submitting hostel listings."
            }
            action={
              canSubmitListings ? (
                <Link
                  href="/agent/listings/new"
                  className={buttonClasses({ variant: "primary" })}
                >
                  Create listing
                </Link>
              ) : (
                <Link
                  href="/agent/verification"
                  className={buttonClasses({ variant: "primary" })}
                >
                  Complete verification
                </Link>
              )
            }
          />
        ) : (
          <ul className="space-y-4">
            {listings.map((listing) => (
              <li key={listing.id}>
                <Card className="overflow-hidden">
                  <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:p-5">
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-control border border-muted bg-muted sm:w-40">
                      {listing.cover_image_url ? (
                        <Image
                          src={listing.cover_image_url}
                          alt={listing.cover_image_alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 160px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-foreground-muted">
                          <Building2 className="h-6 w-6" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <ListingStatusBadge status={listing.status} />
                        <span className="text-caption font-medium text-foreground-muted">
                          {listing.id}
                        </span>
                      </div>

                      <h3 className="font-heading text-h3 font-semibold text-primary">
                        {listing.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-foreground-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="h-4 w-4 shrink-0 text-secondary-strong"
                            aria-hidden="true"
                          />
                          {listing.area}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock
                            className="h-4 w-4 shrink-0 text-secondary-strong"
                            aria-hidden="true"
                          />
                          {formatDistance(listing.distance_minutes)}
                        </span>
                        <span className="font-semibold text-foreground">
                          Rent: {formatKoboToNaira(listing.rent_kobo)}
                        </span>
                        <span className="font-semibold text-secondary-strong">
                          Inspection:{" "}
                          {formatKoboToNaira(listing.inspection_fee_kobo)}
                        </span>
                      </div>

                      {listing.status === "rejected" &&
                      listing.rejection_reason ? (
                        <div className="rounded-control border border-danger bg-surface p-3 text-small">
                          <p className="text-caption font-semibold text-danger">
                            Admin feedback
                          </p>
                          <p className="mt-0.5 text-foreground">
                            {listing.rejection_reason}
                          </p>
                        </div>
                      ) : null}
                    </div>

                    <div className="shrink-0">
                      {listing.status === "approved" ? (
                        <Link
                          href={`/listings/${listing.id}`}
                          className={buttonClasses({ variant: "outline" })}
                        >
                          View public page
                        </Link>
                      ) : (
                        <Link
                          href="/agent/listings/new"
                          className={buttonClasses({ variant: "outline" })}
                        >
                          {listing.status === "rejected"
                            ? "Resubmit"
                            : "Update"}
                        </Link>
                      )}
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
