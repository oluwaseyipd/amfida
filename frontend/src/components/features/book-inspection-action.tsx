"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CalendarCheck, ShieldCheck } from "lucide-react";
import { formatKoboToNaira } from "@/lib/format";
import type { AgentVerificationStatus } from "@/lib/types";
import { Button, buttonClasses } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { SuccessState } from "@/components/ui/states";

export interface BookInspectionActionProps {
  listingTitle: string;
  inspectionFeeKobo: number;
  agentName: string;
  agentVerificationStatus: AgentVerificationStatus;
}

export function BookInspectionAction({
  listingTitle,
  inspectionFeeKobo,
  agentName,
  agentVerificationStatus,
}: BookInspectionActionProps) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [note, setNote] = useState("");
  const [dateError, setDateError] = useState<string | undefined>(undefined);
  const [submitted, setSubmitted] = useState(false);

  const canBook = agentVerificationStatus === "verified";

  function handleOpen() {
    setSubmitted(false);
    setDateError(undefined);
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!preferredDate.trim()) {
      setDateError("Choose your preferred inspection date before sending the request.");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    if (preferredDate < today) {
      setDateError("Pick today or a future date for your inspection.");
      return;
    }

    setDateError(undefined);
    setSubmitted(true);
    toast({
      variant: "success",
      title: "Inspection requested",
      description: `Waiting for ${agentName} to accept your request.`,
    });
  }

  if (!canBook) {
    return (
      <div className="space-y-2">
        <Button variant="accent" fullWidth disabled>
          Book inspection
        </Button>
        <p className="text-caption text-foreground-muted">
          Booking is unavailable until this agent completes verification.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Button variant="accent" size="lg" fullWidth onClick={handleOpen}>
        <CalendarCheck className="h-5 w-5" aria-hidden="true" />
        Book inspection
      </Button>

      <p className="flex items-start gap-2 text-caption text-foreground-muted">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-secondary-strong"
          aria-hidden="true"
        />
        <span>
          You only pay the {formatKoboToNaira(inspectionFeeKobo)} fee after the
          agent accepts. It stays held until you confirm the listing is honest.
        </span>
      </p>

      <Dialog
        open={open}
        onClose={handleClose}
        title={submitted ? "Request sent" : "Request an inspection"}
        description={
          submitted
            ? undefined
            : `${listingTitle} · Inspection fee: ${formatKoboToNaira(inspectionFeeKobo)}`
        }
        footer={
          submitted ? (
            <>
              <Button variant="outline" onClick={handleClose}>
                Back to listing
              </Button>
              <Link
                href="/bookings"
                onClick={handleClose}
                className={buttonClasses({ variant: "primary" })}
              >
                View bookings
              </Link>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                form="book-inspection-form"
                variant="primary"
              >
                Send request
              </Button>
            </>
          )
        }
      >
        {submitted ? (
          <SuccessState
            title="Inspection requested"
            description={`Your preview request for ${preferredDate} is now waiting for ${agentName} to accept. No payment has been charged yet.`}
          />
        ) : (
          <form
            id="book-inspection-form"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            <div className="rounded-control border border-muted bg-muted p-3 text-small text-foreground">
              <p className="font-semibold">No payment today</p>
              <p className="mt-0.5 text-caption text-foreground-muted">
                Once {agentName} accepts your request, you can pay{" "}
                {formatKoboToNaira(inspectionFeeKobo)} into escrow.
              </p>
            </div>

            <Input
              label="Preferred inspection date"
              type="date"
              value={preferredDate}
              onChange={(event) => {
                setPreferredDate(event.target.value);
                if (dateError) setDateError(undefined);
              }}
              error={dateError}
              hint="Choose a day you can visit the hostel in person."
              required
            />

            <Textarea
              label="Note for agent (optional)"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="e.g. Available after 2:00 PM on weekdays."
              hint="Share preferred times or questions about the room."
            />
          </form>
        )}
      </Dialog>
    </div>
  );
}
