"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  FileText,
  Undo2,
} from "lucide-react";
import type { BookingStatus, DisputeCase } from "@/lib/types";
import { formatDate, formatKoboToNaira } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/states";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { BookingStatusBadge } from "@/components/features/status-badge";

const disputeFilterOptions = [
  { value: "", label: "All disputes" },
  { value: "disputed", label: "Open disputes" },
  { value: "released", label: "Released" },
  { value: "refunded", label: "Refunded" },
] as const;

export function AdminDisputesView({
  initialDisputes,
}: {
  initialDisputes: readonly DisputeCase[];
}) {
  const { toast } = useToast();
  const [disputes, setDisputes] = useState<DisputeCase[]>([...initialDisputes]);
  const [filterStatus, setFilterStatus] = useState<"" | BookingStatus>("");

  const [releaseTarget, setReleaseTarget] = useState<DisputeCase | null>(null);
  const [refundTarget, setRefundTarget] = useState<DisputeCase | null>(null);
  const [resolutionNote, setResolutionNote] = useState("");

  const visibleDisputes = useMemo(() => {
    if (!filterStatus) return disputes;
    return disputes.filter((item) => item.booking.status === filterStatus);
  }, [disputes, filterStatus]);

  function handleConfirmRelease() {
    if (!releaseTarget) return;
    const note =
      resolutionNote.trim() ||
      "Admin reviewed the submitted evidence and released the fee to the verified agent.";
    setDisputes((prev) =>
      prev.map((item) =>
        item.id === releaseTarget.id
          ? {
              ...item,
              booking: {
                ...item.booking,
                status: "released",
                reason: note,
              },
              resolution_note: note,
            }
          : item
      )
    );
    toast({
      variant: "success",
      title: "Fee released to agent",
      description: `${formatKoboToNaira(releaseTarget.booking.inspection_fee_kobo)} released for ${releaseTarget.booking.id}.`,
    });
    setResolutionNote("");
    setReleaseTarget(null);
  }

  function handleConfirmRefund() {
    if (!refundTarget) return;
    const note =
      resolutionNote.trim() ||
      "Admin reviewed the submitted evidence and refunded the fee to the student.";
    setDisputes((prev) =>
      prev.map((item) =>
        item.id === refundTarget.id
          ? {
              ...item,
              booking: {
                ...item.booking,
                status: "refunded",
                reason: note,
              },
              resolution_note: note,
            }
          : item
      )
    );
    toast({
      variant: "info",
      title: "Fee refunded to student",
      description: `${formatKoboToNaira(refundTarget.booking.inspection_fee_kobo)} refunded for ${refundTarget.booking.id}.`,
    });
    setResolutionNote("");
    setRefundTarget(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-small font-medium text-foreground-muted" role="status">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {visibleDisputes.length}
          </span>{" "}
          {visibleDisputes.length === 1 ? "case" : "cases"}
        </p>

        <div className="w-full sm:w-64">
          <Select
            label="Filter by outcome"
            value={filterStatus}
            onChange={(event) =>
              setFilterStatus(event.target.value as "" | BookingStatus)
            }
            options={disputeFilterOptions}
          />
        </div>
      </div>

      {visibleDisputes.length === 0 ? (
        <EmptyState
          title="No disputes match this filter"
          description="Select another outcome filter to review other dispute cases."
          action={
            <Button variant="outline" onClick={() => setFilterStatus("")}>
              Show all disputes
            </Button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {visibleDisputes.map((item) => {
            const fee = formatKoboToNaira(item.booking.inspection_fee_kobo);
            return (
              <li key={item.id}>
                <Card>
                  <CardContent className="space-y-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <BookingStatusBadge status={item.booking.status} />
                          <span className="text-caption font-medium text-foreground-muted">
                            {item.id} · Booking {item.booking.id}
                          </span>
                        </div>
                        <h2 className="font-heading text-h3 font-semibold text-primary">
                          {item.booking.listing.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-foreground-muted">
                          <span>Student: {item.student_name}</span>
                          <span>
                            Agent: {item.booking.listing.agent.full_name}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar
                              className="h-4 w-4 shrink-0 text-secondary-strong"
                              aria-hidden="true"
                            />
                            Opened {formatDate(item.opened_at)}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-control border border-muted bg-muted px-3 py-2 text-left sm:text-right">
                        <p className="text-caption font-medium text-foreground-muted">
                          Inspection fee
                        </p>
                        <p className="text-small font-semibold text-foreground">
                          {fee}
                        </p>
                      </div>
                    </div>

                    {item.booking.reason ? (
                      <div className="rounded-control border border-muted bg-muted p-3 text-small">
                        <p className="text-caption font-semibold text-foreground-muted">
                          Student dispute report
                        </p>
                        <p className="mt-0.5 text-foreground">
                          {item.booking.reason}
                        </p>
                      </div>
                    ) : null}

                    <div className="space-y-1.5">
                      <p className="text-caption font-semibold text-foreground-muted">
                        Submitted evidence
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {item.evidence_items.map((evidence) => (
                          <li
                            key={evidence}
                            className="inline-flex items-center gap-1.5 rounded-control border border-muted bg-surface px-3 py-1.5 text-caption font-medium text-foreground"
                          >
                            <FileText
                              className="h-3.5 w-3.5 shrink-0 text-secondary-strong"
                              aria-hidden="true"
                            />
                            <span>{evidence}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {item.resolution_note ? (
                      <div className="rounded-control border border-border bg-surface p-3 text-small">
                        <p className="text-caption font-semibold text-foreground-muted">
                          Resolution note
                        </p>
                        <p className="mt-0.5 text-foreground">
                          {item.resolution_note}
                        </p>
                      </div>
                    ) : null}

                    {item.booking.status === "disputed" ? (
                      <div className="flex flex-wrap gap-2 border-t border-muted pt-4">
                        <Button
                          variant="primary"
                          onClick={() => {
                            setResolutionNote("");
                            setReleaseTarget(item);
                          }}
                        >
                          <CheckCircle2
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          Release fee to agent
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => {
                            setResolutionNote("");
                            setRefundTarget(item);
                          }}
                        >
                          <Undo2 className="h-4 w-4" aria-hidden="true" />
                          Refund fee to student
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
        open={releaseTarget !== null}
        onClose={() => setReleaseTarget(null)}
        title="Release inspection fee to agent?"
        description={
          releaseTarget
            ? `${formatKoboToNaira(releaseTarget.booking.inspection_fee_kobo)} will be released to ${releaseTarget.booking.listing.agent.full_name}.`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setReleaseTarget(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleConfirmRelease}>
              Confirm release
            </Button>
          </>
        }
      >
        <Textarea
          label="Resolution note (optional)"
          value={resolutionNote}
          onChange={(event) => setResolutionNote(event.target.value)}
          placeholder="Summarize why the fee was released after reviewing evidence."
        />
      </Dialog>

      <Dialog
        open={refundTarget !== null}
        onClose={() => setRefundTarget(null)}
        title="Refund inspection fee to student?"
        description={
          refundTarget
            ? `${formatKoboToNaira(refundTarget.booking.inspection_fee_kobo)} will be refunded to ${refundTarget.student_name}.`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setRefundTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmRefund}>
              Confirm refund
            </Button>
          </>
        }
      >
        <Textarea
          label="Resolution note (optional)"
          value={resolutionNote}
          onChange={(event) => setResolutionNote(event.target.value)}
          placeholder="Summarize why the fee was refunded after reviewing evidence."
        />
      </Dialog>
    </div>
  );
}
