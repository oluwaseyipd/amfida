"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Undo2,
  XCircle,
} from "lucide-react";
import type { BookingStatus, BookingWithDetails } from "@/lib/types";
import { cn, formatDate, formatDistance, formatKoboToNaira } from "@/lib/format";
import { MOTION_TRANSITION } from "@/lib/motion";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import {
  AgentStatusBadge,
  BookingStatusBadge,
} from "@/components/features/status-badge";

interface TimelineStep {
  key: string;
  label: string;
  description: string;
  state: "complete" | "current" | "upcoming" | "stopped";
}

function buildTimeline(status: BookingStatus): TimelineStep[] {
  if (status === "declined") {
    return [
      {
        key: "requested",
        label: "Requested",
        description: "You sent an inspection request to the verified agent.",
        state: "complete",
      },
      {
        key: "declined",
        label: "Declined",
        description: "The agent declined this request. No fee was charged.",
        state: "stopped",
      },
    ];
  }

  const order: BookingStatus[] = ["requested", "accepted", "held"];
  const activeIndex = order.indexOf(status);

  const steps: TimelineStep[] = [
    {
      key: "requested",
      label: "Requested",
      description: "Waiting for the agent to review your preferred date.",
      state:
        status === "requested"
          ? "current"
          : "complete",
    },
    {
      key: "accepted",
      label: "Accepted",
      description: "Agent confirmed availability. Ready for held payment.",
      state:
        status === "accepted"
          ? "current"
          : status === "requested"
            ? "upcoming"
            : "complete",
    },
    {
      key: "held",
      label: "Held in escrow",
      description: "Inspection fee is held safely while you visit the hostel.",
      state:
        status === "held"
          ? "current"
          : activeIndex === -1
            ? "complete"
            : "upcoming",
    },
  ];

  if (status === "disputed") {
    steps.push({
      key: "disputed",
      label: "Disputed",
      description: "Admin team is reviewing your dispute and evidence.",
      state: "stopped",
    });
  } else if (status === "released") {
    steps.push({
      key: "released",
      label: "Released",
      description: "You confirmed the listing was honest and the fee was released.",
      state: "complete",
    });
  } else if (status === "refunded") {
    steps.push({
      key: "refunded",
      label: "Refunded",
      description: "Dispute resolved in your favor and the inspection fee was refunded.",
      state: "complete",
    });
  } else {
    steps.push({
      key: "outcome",
      label: "Confirmed or refunded",
      description: "After inspecting, confirm to release or open a dispute.",
      state: "upcoming",
    });
  }

  return steps;
}

const allStatuses: readonly BookingStatus[] = [
  "requested",
  "accepted",
  "declined",
  "held",
  "disputed",
  "released",
  "refunded",
];

export function BookingDetailView({
  initialBooking,
}: {
  initialBooking: BookingWithDetails;
}) {
  const { toast } = useToast();
  const [status, setStatus] = useState<BookingStatus>(initialBooking.status);
  const [reason, setReason] = useState<string | null>(initialBooking.reason);

  const [payDialogOpen, setPayDialogOpen] = useState(false);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [disputeDialogOpen, setDisputeDialogOpen] = useState(false);
  const [disputeText, setDisputeText] = useState("");
  const [disputeError, setDisputeError] = useState<string | undefined>(undefined);

  const feeFormatted = formatKoboToNaira(initialBooking.inspection_fee_kobo);
  const timeline = buildTimeline(status);

  function handlePay() {
    setPayDialogOpen(false);
    setStatus("held");
    toast({
      variant: "success",
      title: "Inspection fee held",
      description: `${feeFormatted} is now held in escrow until you confirm after visiting.`,
    });
  }

  function handleConfirmRelease() {
    setConfirmDialogOpen(false);
    setStatus("released");
    toast({
      variant: "success",
      title: "Fee released",
      description: `You confirmed the listing was honest. ${feeFormatted} has been released.`,
    });
  }

  function handleDisputeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = disputeText.trim();
    if (trimmed.length < 10) {
      setDisputeError(
        "Write at least 10 characters explaining how the hostel differed from the listing."
      );
      return;
    }

    setDisputeError(undefined);
    setReason(trimmed);
    setDisputeDialogOpen(false);
    setStatus("disputed");
    toast({
      variant: "warning",
      title: "Dispute opened",
      description: "The Amfida admin team will review your report.",
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="min-w-0 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-caption font-medium text-foreground-muted">
                    Booking {initialBooking.id}
                  </p>
                  <h1 className="mt-1 font-heading text-h1 font-bold text-primary">
                    {initialBooking.listing.title}
                  </h1>
                </div>
                <BookingStatusBadge status={status} />
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-small text-foreground-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar
                    className="h-4 w-4 shrink-0 text-secondary-strong"
                    aria-hidden="true"
                  />
                  Inspection date: {formatDate(initialBooking.requested_date)}
                </span>
                <span className="font-semibold text-foreground">
                  Inspection fee: {feeFormatted}
                </span>
              </div>

              {initialBooking.note ? (
                <div className="rounded-control border border-muted bg-muted p-3 text-small">
                  <p className="text-caption font-semibold text-foreground-muted">
                    Your note to agent
                  </p>
                  <p className="mt-0.5 text-foreground">{initialBooking.note}</p>
                </div>
              ) : null}
            </CardContent>
          </Card>

          <AnimatePresence mode="wait">
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={MOTION_TRANSITION.base}
            >
              {status === "requested" ? (
                <Card>
                  <CardContent className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-secondary-strong"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h2 className="font-heading text-h3 font-semibold text-primary">
                        Waiting for agent response
                      </h2>
                      <p className="text-small text-foreground-muted">
                        {initialBooking.listing.agent.full_name} has not
                        accepted your inspection request yet. You will not be
                        asked to pay until the request is accepted.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {status === "accepted" ? (
                <Card className="border-primary">
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <ShieldCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h2 className="font-heading text-h3 font-semibold text-primary">
                          Pay inspection fee to hold your visit
                        </h2>
                        <p className="text-small text-foreground-muted">
                          The agent accepted your request. Pay {feeFormatted}{" "}
                          into Amfida hold — it will only be released after you
                          inspect the hostel and confirm it matches the listing.
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="accent"
                      size="lg"
                      onClick={() => setPayDialogOpen(true)}
                    >
                      Pay inspection fee ({feeFormatted})
                    </Button>
                  </CardContent>
                </Card>
              ) : null}

              {status === "held" ? (
                <Card className="border-warning">
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-5 w-5 shrink-0 text-warning"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h2 className="font-heading text-h3 font-semibold text-warning">
                          Fee held until you confirm
                        </h2>
                        <p className="text-small text-foreground-muted">
                          After visiting the hostel in person, confirm that the
                          listing was honest to release {feeFormatted} to the
                          agent, or open a dispute if something did not match.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button
                        variant="primary"
                        onClick={() => setConfirmDialogOpen(true)}
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Confirm listing was honest
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => {
                          setDisputeError(undefined);
                          setDisputeDialogOpen(true);
                        }}
                      >
                        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                        Dispute inspection
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {status === "disputed" ? (
                <Card className="border-danger">
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="mt-0.5 h-5 w-5 shrink-0 text-danger"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h2 className="font-heading text-h3 font-semibold text-danger">
                          Dispute under review
                        </h2>
                        <p className="text-small text-foreground-muted">
                          Your inspection fee ({feeFormatted}) remains held
                          while the Amfida admin team reviews the evidence and
                          decides whether to release or refund it.
                        </p>
                      </div>
                    </div>
                    {reason ? (
                      <div className="rounded-control border border-muted bg-muted p-3 text-small">
                        <p className="text-caption font-semibold text-foreground-muted">
                          Reason submitted
                        </p>
                        <p className="mt-0.5 text-foreground">{reason}</p>
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              ) : null}

              {status === "released" ? (
                <Card className="border-success">
                  <CardContent className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h2 className="font-heading text-h3 font-semibold text-success">
                        Inspection fee released
                      </h2>
                      <p className="text-small text-foreground-muted">
                        This booking is complete. {feeFormatted} was released to{" "}
                        {initialBooking.listing.agent.full_name} after you
                        confirmed the listing matched.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {status === "refunded" ? (
                <Card>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Undo2
                        className="mt-0.5 h-5 w-5 shrink-0 text-secondary-strong"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h2 className="font-heading text-h3 font-semibold text-primary">
                          Inspection fee refunded
                        </h2>
                        <p className="text-small text-foreground-muted">
                          {feeFormatted} was refunded to you after dispute
                          review.
                        </p>
                      </div>
                    </div>
                    {reason ? (
                      <div className="rounded-control border border-muted bg-muted p-3 text-small">
                        <p className="text-caption font-semibold text-foreground-muted">
                          Resolution note
                        </p>
                        <p className="mt-0.5 text-foreground">{reason}</p>
                      </div>
                    ) : null}
                    <Link
                      href="/listings"
                      className={buttonClasses({ variant: "outline" })}
                    >
                      Browse other listings
                    </Link>
                  </CardContent>
                </Card>
              ) : null}

              {status === "declined" ? (
                <Card className="border-danger">
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <XCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-danger"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h2 className="font-heading text-h3 font-semibold text-danger">
                          Request declined
                        </h2>
                        <p className="text-small text-foreground-muted">
                          No payment was taken for this request. You can pick
                          another approved hostel nearby.
                        </p>
                      </div>
                    </div>
                    {reason ? (
                      <div className="rounded-control border border-muted bg-muted p-3 text-small">
                        <p className="text-caption font-semibold text-foreground-muted">
                          Reason from agent
                        </p>
                        <p className="mt-0.5 text-foreground">{reason}</p>
                      </div>
                    ) : null}
                    <Link
                      href="/listings"
                      className={buttonClasses({ variant: "primary" })}
                    >
                      Browse other listings
                    </Link>
                  </CardContent>
                </Card>
              ) : null}
            </motion.div>
          </AnimatePresence>

          <Card>
            <CardHeader>
              <h2 className="font-heading text-h3 font-semibold text-primary">
                Status timeline
              </h2>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {timeline.map((step, index) => (
                  <li key={step.key} className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border text-caption font-semibold",
                        step.state === "complete" &&
                          "border-success bg-surface text-success",
                        step.state === "current" &&
                          "border-primary bg-primary text-on-primary",
                        step.state === "stopped" &&
                          "border-danger bg-surface text-danger",
                        step.state === "upcoming" &&
                          "border-border bg-muted text-foreground-muted"
                      )}
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "text-small font-semibold",
                          step.state === "upcoming"
                            ? "text-foreground-muted"
                            : "text-foreground"
                        )}
                      >
                        {step.label}
                        {step.state === "current" ? (
                          <span className="ml-2 text-caption font-semibold text-primary">
                            (Current)
                          </span>
                        ) : null}
                      </p>
                      <p className="mt-0.5 text-caption text-foreground-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {process.env.NODE_ENV === "development" ? (
            <Card className="border-border bg-muted">
              <CardContent className="space-y-3">
                <p className="text-caption font-semibold text-foreground">
                  Development preview: switch booking status
                </p>
                <div className="flex flex-wrap gap-2">
                  {allStatuses.map((item) => (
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
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <Card className="overflow-hidden">
            <div className="relative aspect-[16/10] w-full border-b border-muted bg-muted">
              {initialBooking.listing.cover_image_url ? (
                <Image
                  src={initialBooking.listing.cover_image_url}
                  alt={initialBooking.listing.cover_image_alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-foreground-muted">
                  <Building2 className="h-8 w-8" aria-hidden="true" />
                </div>
              )}
            </div>
            <CardContent className="space-y-3">
              <AgentStatusBadge
                status={initialBooking.listing.agent.verification_status}
              />
              <h2 className="font-heading text-h3 font-semibold text-primary">
                {initialBooking.listing.title}
              </h2>
              <p className="flex items-center gap-1.5 text-small text-foreground-muted">
                <MapPin
                  className="h-4 w-4 shrink-0 text-secondary-strong"
                  aria-hidden="true"
                />
                {initialBooking.listing.address} ({initialBooking.listing.area})
              </p>
              <p className="text-caption text-foreground-muted">
                {formatDistance(initialBooking.listing.distance_minutes)} ·
                Agent: {initialBooking.listing.agent.full_name}
              </p>
              <Link
                href={`/listings/${initialBooking.listing.id}`}
                className={buttonClasses({ variant: "outline", fullWidth: true })}
              >
                View listing
              </Link>
            </CardContent>
          </Card>
        </aside>
      </div>

      <Dialog
        open={payDialogOpen}
        onClose={() => setPayDialogOpen(false)}
        title="Confirm inspection fee payment"
        description="Preview checkout — no real payment is processed."
        footer={
          <>
            <Button variant="outline" onClick={() => setPayDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handlePay}>
              Hold {feeFormatted}
            </Button>
          </>
        }
      >
        <p className="text-small text-foreground-muted">
          Your {feeFormatted} inspection fee will be marked as{" "}
          <strong className="text-foreground">held in escrow</strong> until you
          visit the hostel and confirm it matched the listing.
        </p>
      </Dialog>

      <Dialog
        open={confirmDialogOpen}
        onClose={() => setConfirmDialogOpen(false)}
        title="Confirm listing was honest?"
        description="This releases the inspection fee to the verified agent."
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setConfirmDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="primary" onClick={handleConfirmRelease}>
              Yes, release {feeFormatted}
            </Button>
          </>
        }
      >
        <p className="text-small text-foreground-muted">
          Only confirm after you have inspected the room in person. Once
          released, {feeFormatted} cannot be automatically refunded.
        </p>
      </Dialog>

      <Dialog
        open={disputeDialogOpen}
        onClose={() => setDisputeDialogOpen(false)}
        title="Dispute this inspection"
        description="Explain clearly how the hostel differed from the listing."
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setDisputeDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" form="dispute-form" variant="danger">
              Submit dispute
            </Button>
          </>
        }
      >
        <form id="dispute-form" onSubmit={handleDisputeSubmit} noValidate>
          <Textarea
            label="Reason for dispute"
            value={disputeText}
            onChange={(event) => {
              setDisputeText(event.target.value);
              if (disputeError) setDisputeError(undefined);
            }}
            placeholder="Describe what did not match (for example: room condition, missing water supply, or incorrect address)."
            error={disputeError}
            hint="Our admin team will review your written reason before deciding whether to refund or release."
            required
          />
        </form>
      </Dialog>
    </div>
  );
}
