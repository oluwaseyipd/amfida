"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CheckCircle2, FileText, Mail, Phone, XCircle } from "lucide-react";
import type { AgentProfile, AgentVerificationStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/states";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { AgentStatusBadge } from "@/components/features/status-badge";

const statusOptions = [
  { value: "", label: "All agents" },
  { value: "pending", label: "Verification pending" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Rejected" },
  { value: "unverified", label: "Unverified" },
] as const;

export function AdminAgentsView({
  initialAgents,
}: {
  initialAgents: readonly AgentProfile[];
}) {
  const { toast } = useToast();
  const [agents, setAgents] = useState<AgentProfile[]>([...initialAgents]);
  const [filterStatus, setFilterStatus] = useState<"" | AgentVerificationStatus>("");

  const [approveTarget, setApproveTarget] = useState<AgentProfile | null>(null);
  const [rejectTarget, setRejectTarget] = useState<AgentProfile | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectError, setRejectError] = useState<string | undefined>(undefined);

  const visibleAgents = useMemo(() => {
    if (!filterStatus) return agents;
    return agents.filter((agent) => agent.verification_status === filterStatus);
  }, [agents, filterStatus]);

  function handleConfirmApprove() {
    if (!approveTarget) return;
    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === approveTarget.id
          ? {
              ...agent,
              verification_status: "verified",
              verification_rejection_reason: null,
            }
          : agent
      )
    );
    toast({
      variant: "success",
      title: "Agent verified",
      description: `${approveTarget.full_name} can now submit listings and receive inspection fees.`,
    });
    setApproveTarget(null);
  }

  function handleRejectSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rejectTarget) return;

    const trimmed = rejectReason.trim();
    if (trimmed.length < 10) {
      setRejectError(
        "Write at least 10 characters explaining what the agent must fix."
      );
      return;
    }

    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === rejectTarget.id
          ? {
              ...agent,
              verification_status: "rejected",
              verification_rejection_reason: trimmed,
            }
          : agent
      )
    );
    toast({
      variant: "warning",
      title: "Agent verification rejected",
      description: `${rejectTarget.full_name} will see your written feedback.`,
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
            {visibleAgents.length}
          </span>{" "}
          {visibleAgents.length === 1 ? "agent" : "agents"}
        </p>

        <div className="w-full sm:w-64">
          <Select
            label="Filter by verification status"
            value={filterStatus}
            onChange={(event) =>
              setFilterStatus(
                event.target.value as "" | AgentVerificationStatus
              )
            }
            options={statusOptions}
          />
        </div>
      </div>

      {visibleAgents.length === 0 ? (
        <EmptyState
          title="No agents match this status"
          description="Select another verification filter to review other agents."
          action={
            <Button variant="outline" onClick={() => setFilterStatus("")}>
              Show all agents
            </Button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {visibleAgents.map((agent) => (
            <li key={agent.id}>
              <Card>
                <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <AgentStatusBadge status={agent.verification_status} />
                      <span className="text-caption font-medium text-foreground-muted">
                        {agent.id}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-heading text-h3 font-semibold text-primary">
                        {agent.full_name}
                      </h2>
                      {agent.agency_name ? (
                        <p className="text-small text-foreground-muted">
                          {agent.agency_name}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-small text-foreground-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {agent.email}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {agent.phone}
                      </span>
                    </div>

                    <p className="text-small text-foreground">
                      <span className="font-semibold text-foreground-muted">
                        Areas covered:{" "}
                      </span>
                      {agent.areas_covered.join(", ")}
                    </p>

                    <div className="space-y-1">
                      <p className="text-caption font-semibold text-foreground-muted">
                        Submitted documents
                      </p>
                      {agent.submitted_documents.length === 0 ? (
                        <p className="text-small text-foreground-muted">
                          No documents uploaded.
                        </p>
                      ) : (
                        <ul className="flex flex-wrap gap-2">
                          {agent.submitted_documents.map((doc) => (
                            <li
                              key={doc}
                              className="inline-flex items-center gap-1.5 rounded-control border border-muted bg-muted px-3 py-1.5 text-caption font-medium text-foreground"
                            >
                              <FileText
                                className="h-3.5 w-3.5 shrink-0 text-secondary-strong"
                                aria-hidden="true"
                              />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {agent.verification_status === "rejected" &&
                    agent.verification_rejection_reason ? (
                      <div className="rounded-control border border-danger bg-surface p-3 text-small">
                        <p className="text-caption font-semibold text-danger">
                          Rejection reason
                        </p>
                        <p className="mt-0.5 text-foreground">
                          {agent.verification_rejection_reason}
                        </p>
                      </div>
                    ) : null}
                  </div>

                  {agent.verification_status === "pending" ? (
                    <div className="flex flex-wrap gap-2 lg:shrink-0">
                      <Button
                        variant="primary"
                        onClick={() => setApproveTarget(agent)}
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Approve
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => {
                          setRejectReason("");
                          setRejectError(undefined);
                          setRejectTarget(agent);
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
          ))}
        </ul>
      )}

      <Dialog
        open={approveTarget !== null}
        onClose={() => setApproveTarget(null)}
        title="Approve agent verification?"
        description={
          approveTarget ? `${approveTarget.full_name} (${approveTarget.id})` : undefined
        }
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
          Approving marks this agent as verified, allowing them to submit hostel
          listings for review and receive inspection fees.
        </p>
      </Dialog>

      <Dialog
        open={rejectTarget !== null}
        onClose={() => setRejectTarget(null)}
        title="Reject agent verification"
        description={
          rejectTarget
            ? `Explain why ${rejectTarget.full_name}'s documents were rejected.`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setRejectTarget(null)}>
              Cancel
            </Button>
            <Button type="submit" form="reject-agent-form" variant="danger">
              Confirm reject
            </Button>
          </>
        }
      >
        <form
          id="reject-agent-form"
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
            placeholder="e.g. Government ID is blurry or cropped around the expiry date."
            error={rejectError}
            hint="At least 10 characters so the agent knows what to re-upload."
            required
          />
        </form>
      </Dialog>
    </div>
  );
}
