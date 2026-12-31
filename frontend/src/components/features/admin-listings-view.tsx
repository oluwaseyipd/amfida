"use client";

import { useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  XCircle,
} from "lucide-react";
import type { Listing, ListingStatus } from "@/lib/types";
import { formatDistance, formatKoboToNaira } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/states";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import {
  AgentStatusBadge,
  ListingStatusBadge,
} from "@/components/features/status-badge";

const listingFilterOptions = [
  { value: "", label: "All listings" },
  { value: "pending", label: "Pending review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "draft", label: "Draft" },
] as const;

export function AdminListingsView({
  initialListings,
}: {
  initialListings: readonly Listing[];
}) {
  const { toast } = useToast();
  const [listings, setListings] = useState<Listing[]>([...initialListings]);
  const [filterStatus, setFilterStatus] = useState<"" | ListingStatus>("");

  const [approveTarget, setApproveTarget] = useState<Listing | null>(null);
  const [rejectTarget, setRejectTarget] = useState<Listing | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectError, setRejectError] = useState<string | undefined>(undefined);

  const visibleListings = useMemo(() => {
    if (!filterStatus) return listings;
    return listings.filter((listing) => listing.status === filterStatus);
  }, [listings, filterStatus]);

  function handleConfirmApprove() {
    if (!approveTarget) return;
    setListings((prev) =>
      prev.map((listing) =>
        listing.id === approveTarget.id
          ? { ...listing, status: "approved", rejection_reason: null }
          : listing
      )
    );
    toast({
      variant: "success",
      title: "Listing approved",
      description: `${approveTarget.title} is now public in preview state.`,
    });
    setApproveTarget(null);
  }

  function handleRejectSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rejectTarget) return;

    const trimmed = rejectReason.trim();
    if (trimmed.length < 10) {
      setRejectError(
        "Write at least 10 characters explaining what the agent should update."
      );
      return;
    }

    setListings((prev) =>
      prev.map((listing) =>
        listing.id === rejectTarget.id
          ? { ...listing, status: "rejected", rejection_reason: trimmed }
          : listing
      )
    );
    toast({
      variant: "warning",
      title: "Listing rejected",
      description: "The agent will see your feedback on their dashboard.",
    });
    setRejectReason("");
    setRejectError(undefined);
    setRejectTarget(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-small font-medium text-foreground-muted" role="status">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {visibleListings.length}
          </span>{" "}
          {visibleListings.length === 1 ? "listing" : "listings"}
        </p>

        <div className="w-full sm:w-64">
          <Select
            label="Filter by listing status"
            value={filterStatus}
            onChange={(event) =>
              setFilterStatus(event.target.value as "" | ListingStatus)
            }
            options={listingFilterOptions}
          />
        </div>
      </div>

      {visibleListings.length === 0 ? (
        <EmptyState
          title="No listings match this status"
          description="Select another listing status filter to continue reviewing."
          action={
            <Button variant="outline" onClick={() => setFilterStatus("")}>
              Show all listings
            </Button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {visibleListings.map((listing) => {
            const agentIsVerified =
              listing.agent.verification_status === "verified";
            return (
              <li key={listing.id}>
                <Card className="overflow-hidden">
                  <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-start">
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-control border border-muted bg-muted lg:w-44">
                      {listing.cover_image_url ? (
                        <Image
                          src={listing.cover_image_url}
                          alt={listing.cover_image_alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 176px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-foreground-muted">
                          <Building2 className="h-6 w-6" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <ListingStatusBadge status={listing.status} />
                        <AgentStatusBadge
                          status={listing.agent.verification_status}
                        />
                        <span className="text-caption font-medium text-foreground-muted">
                          {listing.id}
                        </span>
                      </div>

                      <h2 className="font-heading text-h3 font-semibold text-primary">
                        {listing.title}
                      </h2>

                      <p className="text-small text-foreground-muted">
                        {listing.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-foreground-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="h-4 w-4 shrink-0 text-secondary-strong"
                            aria-hidden="true"
                          />
                          {listing.address} ({listing.area})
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

                      <p className="text-caption text-foreground-muted">
                        Agent: {listing.agent.full_name}
                        {listing.agent.agency_name
                          ? ` (${listing.agent.agency_name})`
                          : ""}
                      </p>

                      {!agentIsVerified && listing.status === "pending" ? (
                        <p className="rounded-control border border-warning bg-muted p-2.5 text-caption font-medium text-warning">
                          Verify this agent before approving their listing to
                          make it public.
                        </p>
                      ) : null}

                      {listing.status === "rejected" &&
                      listing.rejection_reason ? (
                        <div className="rounded-control border border-danger bg-surface p-3 text-small">
                          <p className="text-caption font-semibold text-danger">
                            Rejection reason
                          </p>
                          <p className="mt-0.5 text-foreground">
                            {listing.rejection_reason}
                          </p>
                        </div>
                      ) : null}
                    </div>

                    {listing.status === "pending" ? (
                      <div className="flex flex-wrap gap-2 lg:shrink-0">
                        <Button
                          variant="primary"
                          disabled={!agentIsVerified}
                          onClick={() => setApproveTarget(listing)}
                        >
                          <CheckCircle2
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          Approve
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => {
                            setRejectReason("");
                            setRejectError(undefined);
                            setRejectTarget(listing);
                          }}
                        >
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          Reject
                        </Button>
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog
        open={approveTarget !== null}
        onClose={() => setApproveTarget(null)}
        title="Approve listing?"
        description={approveTarget ? approveTarget.title : undefined}
        footer={
          <>
            <Button variant="outline" onClick={() => setApproveTarget(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleConfirmApprove}>
              Confirm approve
            </Button>
          </>
        }
      >
        <p className="text-small text-foreground-muted">
          Once approved, this listing becomes publicly visible to students on
          Amfida.
        </p>
      </Dialog>

      <Dialog
        open={rejectTarget !== null}
        onClose={() => setRejectTarget(null)}
        title="Reject listing"
        description={
          rejectTarget
            ? `Provide feedback for ${rejectTarget.title}.`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setRejectTarget(null)}>
              Cancel
            </Button>
            <Button type="submit" form="reject-listing-form" variant="danger">
              Confirm reject
            </Button>
          </>
        }
      >
        <form
          id="reject-listing-form"
          onSubmit={handleRejectSubmit}
          noValidate
        >
          <Textarea
            label="Reason for rejection"
            value={rejectReason}
            onChange={(event) => {
              setRejectReason(event.target.value);
              if (rejectError) setRejectError(undefined);
            }}
            placeholder="e.g. Add clear bathroom photos and verify the caution fee amount."
            error={rejectError}
            hint="At least 10 characters explaining what the agent should fix."
            required
          />
        </form>
      </Dialog>
    </div>
  );
}
