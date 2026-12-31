import Link from "next/link";
import { AlertTriangle, Clock, ShieldCheck, ShieldOff } from "lucide-react";
import type { AgentVerificationStatus } from "@/lib/types";
import { cn } from "@/lib/format";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AgentStatusBadge } from "@/components/features/status-badge";

export interface AgentVerificationBannerProps {
  status: AgentVerificationStatus;
  rejectionReason?: string | null;
  showAction?: boolean;
}

const bannerCopy: Record<
  AgentVerificationStatus,
  {
    border: string;
    heading: string;
    message: string;
    ctaLabel: string;
    Icon: typeof ShieldCheck;
    iconColor: string;
  }
> = {
  unverified: {
    border: "border-border",
    heading: "Complete verification to publish listings",
    message:
      "Only verified agents can submit hostels for review or receive inspection fee payments. Upload your ID and proof of address to start.",
    ctaLabel: "Verify account",
    Icon: ShieldOff,
    iconColor: "text-foreground-muted",
  },
  pending: {
    border: "border-warning",
    heading: "Verification under review",
    message:
      "Your documents have been submitted. Submitting new listings and receiving inspection payments stay disabled until an admin approves your account.",
    ctaLabel: "View submission",
    Icon: Clock,
    iconColor: "text-warning",
  },
  verified: {
    border: "border-success",
    heading: "Your agent account is verified",
    message:
      "You can submit hostels for admin approval and receive inspection fees once students confirm their visits.",
    ctaLabel: "View verification details",
    Icon: ShieldCheck,
    iconColor: "text-success",
  },
  rejected: {
    border: "border-danger",
    heading: "Verification needs changes",
    message:
      "An admin could not approve your previous submission. Review the reason below and upload updated documents.",
    ctaLabel: "Update documents",
    Icon: AlertTriangle,
    iconColor: "text-danger",
  },
};

export function AgentVerificationBanner({
  status,
  rejectionReason,
  showAction = true,
}: AgentVerificationBannerProps) {
  const copy = bannerCopy[status];
  const Icon = copy.Icon;

  return (
    <Card className={copy.border}>
      <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <Icon
            className={cn("mt-0.5 h-5 w-5 shrink-0", copy.iconColor)}
            aria-hidden="true"
          />
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <AgentStatusBadge status={status} />
            </div>
            <h2 className="font-heading text-h3 font-semibold text-primary">
              {copy.heading}
            </h2>
            <p className="max-w-2xl text-small text-foreground-muted">
              {copy.message}
            </p>
            {status === "rejected" && rejectionReason ? (
              <div className="rounded-control border border-muted bg-muted p-3 text-small text-foreground">
                <p className="text-caption font-semibold text-foreground-muted">
                  Reason from admin
                </p>
                <p className="mt-0.5">{rejectionReason}</p>
              </div>
            ) : null}
          </div>
        </div>

        {showAction ? (
          <div className="shrink-0">
            <Link
              href="/agent/verification"
              className={buttonClasses({
                variant: status === "verified" ? "outline" : "primary",
              })}
            >
              {copy.ctaLabel}
            </Link>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
