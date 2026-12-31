"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, MapPin, XCircle } from "lucide-react";
import type { BookingStatus, BookingWithDetails } from "@/lib/types";
import { formatDate, formatKoboToNaira } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/states";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { BookingStatusBadge } from "@/components/features/status-badge";

const statusFilterOptions = [
  { value: "", label: "All requests" },
  { value: "requested", label: "Requested" },
  { value: "accepted", label: "Accepted" },
  { value: "held", label: "Held in escrow" },
  { value: "declined", label: "Declined" },
  { value: "disputed", label: "Disputed" },
  { value: "released", label: "Released" },
  { value: "refunded", label: "Refunded" },
] as const;

export function AgentBookingsView({
  initialBookings,
}: {
  initialBookings: readonly BookingWithDetails[];
}) {
  const { toast } = useToast();
  const [bookings, setBookings] = useState<BookingWithDetails[]>([
    ...initialBookings,
  ]);
  const [filterStatus, setFilterStatus] = useState<"" | BookingStatus>("");

  const [acceptTarget, setAcceptTarget] = useState<BookingWithDetails | null>(
    null
  );
  const [declineTarget, setDeclineTarget] = useState<BookingWithDetails | null>(
    null
  );
  const [declineReason, setDeclineReason] = useState("");
  const [declineError, setDeclineError] = useState<string | undefined>(
    undefined
  );

  const visibleBookings = useMemo(() => {
    if (!filterStatus) return bookings;
    return bookings.filter((item) => item.status === filterStatus);
  }, [bookings, filterStatus]);

  function handleConfirmAccept() {
    if (!acceptTarget) return;
    setBookings((prev) =>
      prev.map((item) =>
        item.id === acceptTarget.id ? { ...item, status: "accepted" } : item
      )
    );
    toast({
      variant: "success",
      title: "Inspection accepted",
      description:
        "The student can now pay the inspection fee into Amfida hold.",
    });
    setAcceptTarget(null);
  }

  function handleDeclineSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!declineTarget) return;

    const trimmed = declineReason.trim();
    if (trimmed.length < 10) {
      setDeclineError(
        "Write at least 10 characters explaining why this request is declined."
      );
      return;
    }

    setBookings((prev) =>
      prev.map((item) =>
        item.id === declineTarget.id
          ? { ...item, status: "declined", reason: trimmed }
          : item
      )
    );
    toast({
      variant: "info",
      title: "Inspection declined",
      description: "The student has been notified with your written reason.",
    });
    setDeclineReason("");
    setDeclineError(undefined);
    setDeclineTarget(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-small font-medium text-foreground-muted" role="status">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {visibleBookings.length}
          </span>{" "}
          {visibleBookings.length === 1 ? "request" : "requests"}
        </p>

        <div className="w-full sm:w-64">
          <Select
            label="Filter by status"
            value={filterStatus}
            onChange={(event) =>
              setFilterStatus(event.target.value as "" | BookingStatus)
            }
            options={statusFilterOptions}
          />
        </div>
      </div>

      {visibleBookings.length === 0 ? (
        <EmptyState
          title="No inspection requests match"
          description="Choose another status filter to view other booking requests."
          action={
            <Button variant="outline" onClick={() => setFilterStatus("")}>
              Show all requests
            </Button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {visibleBookings.map((booking) => (
            <li key={booking.id}>
              <Card>
                <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <BookingStatusBadge status={booking.status} />
                      <span className="text-caption font-medium text-foreground-muted">
                        {booking.id} · Student {booking.student_id}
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

                    {booking.note ? (
                      <p className="rounded-control border border-muted bg-muted p-3 text-small text-foreground">
                        <span className="font-semibold text-foreground-muted">
                          Student note:{" "}
                        </span>
                        {booking.note}
                      </p>
                    ) : null}

                    {booking.reason ? (
                      <p className="rounded-control border border-muted bg-muted p-3 text-small text-foreground">
                        <span className="font-semibold text-foreground-muted">
                          Reason:{" "}
                        </span>
                        {booking.reason}
                      </p>
                    ) : null}
                  </div>

                  {booking.status === "requested" ? (
                    <div className="flex flex-wrap gap-2 lg:shrink-0">
                      <Button
                        variant="primary"
                        onClick={() => setAcceptTarget(booking)}
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Accept
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => {
                          setDeclineReason("");
                          setDeclineError(undefined);
                          setDeclineTarget(booking);
                        }}
                      >
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        Decline
                      </Button>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={acceptTarget !== null}
        onClose={() => setAcceptTarget(null)}
        title="Accept inspection request?"
        description={
          acceptTarget
            ? `${acceptTarget.listing.title} · ${formatDate(acceptTarget.requested_date)}`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setAcceptTarget(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleConfirmAccept}>
              Confirm accept
            </Button>
          </>
        }
      >
        <p className="text-small text-foreground-muted">
          Once you accept, the student can pay{" "}
          {acceptTarget
            ? formatKoboToNaira(acceptTarget.inspection_fee_kobo)
            : ""}{" "}
          into Amfida hold before the visit.
        </p>
      </Dialog>

      <Dialog
        open={declineTarget !== null}
        onClose={() => setDeclineTarget(null)}
        title="Decline inspection request"
        description={
          declineTarget
            ? `${declineTarget.listing.title} · Provide a clear reason for the student.`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setDeclineTarget(null)}>
              Cancel
            </Button>
            <Button type="submit" form="decline-booking-form" variant="danger">
              Decline request
            </Button>
          </>
        }
      >
        <form
          id="decline-booking-form"
          onSubmit={handleDeclineSubmit}
          noValidate
        >
          <Textarea
            label="Reason for declining"
            value={declineReason}
            onChange={(event) => {
              setDeclineReason(event.target.value);
              if (declineError) setDeclineError(undefined);
            }}
            placeholder="e.g. Room has already been reserved or that date is unavailable."
            error={declineError}
            hint="At least 10 characters so the student knows what to do next."
            required
          />
        </form>
      </Dialog>
    </div>
  );
}
