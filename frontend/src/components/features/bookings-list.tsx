"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Calendar, MapPin } from "lucide-react";
import type { BookingStatus, BookingWithDetails } from "@/lib/types";
import { cn, formatDate, formatKoboToNaira } from "@/lib/format";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/states";
import { BookingStatusBadge } from "@/components/features/status-badge";

const statusFilterOptions: ReadonlyArray<{
  value: "" | BookingStatus;
  label: string;
}> = [
  { value: "", label: "All statuses" },
  { value: "requested", label: "Requested" },
  { value: "accepted", label: "Accepted" },
  { value: "held", label: "Held in escrow" },
  { value: "disputed", label: "Disputed" },
  { value: "released", label: "Released" },
  { value: "refunded", label: "Refunded" },
  { value: "declined", label: "Declined" },
];

export function BookingsList({
  bookings,
}: {
  bookings: readonly BookingWithDetails[];
}) {
  const [selectedStatus, setSelectedStatus] = useState<"" | BookingStatus>("");

  const filtered = useMemo(() => {
    if (!selectedStatus) return bookings;
    return bookings.filter((booking) => booking.status === selectedStatus);
  }, [bookings, selectedStatus]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-small font-medium text-foreground-muted" role="status">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {filtered.length}
          </span>{" "}
          {filtered.length === 1 ? "booking" : "bookings"}
        </p>

        <div className="w-full sm:w-64">
          <Select
            label="Filter by status"
            value={selectedStatus}
            onChange={(event) =>
              setSelectedStatus(event.target.value as "" | BookingStatus)
            }
            options={statusFilterOptions}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No bookings with this status"
          description={
            bookings.length === 0
              ? "You have not requested an inspection yet. Browse approved hostels to get started."
              : "Choose another status filter to view your other inspection requests."
          }
          action={
            bookings.length === 0 ? (
              <Link
                href="/listings"
                className={buttonClasses({ variant: "primary" })}
              >
                Browse listings
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setSelectedStatus("")}
                className={buttonClasses({ variant: "outline" })}
              >
                Show all bookings
              </button>
            )
          }
        />
      ) : (
        <ul className="space-y-4">
          {filtered.map((booking) => (
            <li key={booking.id}>
              <Card className="overflow-hidden">
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-control border border-muted bg-muted sm:w-36">
                    {booking.listing.cover_image_url ? (
                      <Image
                        src={booking.listing.cover_image_url}
                        alt={booking.listing.cover_image_alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 144px"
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
                      <BookingStatusBadge status={booking.status} />
                      <span className="text-caption font-medium text-foreground-muted">
                        ID: {booking.id}
                      </span>
                    </div>

                    <h2 className="font-heading text-h3 font-semibold text-primary">
                      {booking.listing.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-foreground-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="h-4 w-4 shrink-0 text-secondary-strong"
                          aria-hidden="true"
                        />
                        {booking.listing.area}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar
                          className="h-4 w-4 shrink-0 text-secondary-strong"
                          aria-hidden="true"
                        />
                        {formatDate(booking.requested_date)}
                      </span>
                      <span className="font-semibold text-foreground">
                        Fee: {formatKoboToNaira(booking.inspection_fee_kobo)}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <Link
                      href={`/bookings/${booking.id}`}
                      className={cn(
                        buttonClasses({ variant: "outline" }),
                        "w-full sm:w-auto"
                      )}
                    >
                      View details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
