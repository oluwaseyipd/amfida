import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileEdit,
  ShieldCheck,
  ShieldOff,
  Undo2,
  XCircle,
} from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import type {
  AgentVerificationStatus,
  BookingStatus,
  ListingStatus,
} from "@/lib/types";

interface StatusConfig {
  label: string;
  variant: BadgeVariant;
  Icon: typeof CheckCircle2;
}

const bookingStatusMap: Record<BookingStatus, StatusConfig> = {
  requested: { label: "Requested", variant: "info", Icon: Clock },
  accepted: { label: "Accepted", variant: "primary", Icon: CheckCircle2 },
  declined: { label: "Declined", variant: "danger", Icon: XCircle },
  held: { label: "Held in escrow", variant: "warning", Icon: Clock },
  disputed: { label: "Disputed", variant: "danger", Icon: AlertTriangle },
  released: { label: "Released", variant: "success", Icon: CheckCircle2 },
  refunded: { label: "Refunded", variant: "neutral", Icon: Undo2 },
};

const agentStatusMap: Record<AgentVerificationStatus, StatusConfig> = {
  unverified: { label: "Unverified", variant: "neutral", Icon: ShieldOff },
  pending: { label: "Verification pending", variant: "warning", Icon: Clock },
  verified: { label: "Verified agent", variant: "success", Icon: ShieldCheck },
  rejected: { label: "Verification rejected", variant: "danger", Icon: XCircle },
};

const listingStatusMap: Record<ListingStatus, StatusConfig> = {
  draft: { label: "Draft", variant: "neutral", Icon: FileEdit },
  pending: { label: "Pending review", variant: "warning", Icon: Clock },
  approved: { label: "Approved", variant: "success", Icon: CheckCircle2 },
  rejected: { label: "Rejected", variant: "danger", Icon: XCircle },
};

export function BookingStatusBadge({
  status,
  className,
}: {
  status: BookingStatus;
  className?: string;
}) {
  const { label, variant, Icon } = bookingStatusMap[status];
  return (
    <Badge
      variant={variant}
      icon={<Icon className="h-3.5 w-3.5" />}
      className={className}
    >
      {label}
    </Badge>
  );
}

export function AgentStatusBadge({
  status,
  className,
}: {
  status: AgentVerificationStatus;
  className?: string;
}) {
  const { label, variant, Icon } = agentStatusMap[status];
  return (
    <Badge
      variant={variant}
      icon={<Icon className="h-3.5 w-3.5" />}
      className={className}
    >
      {label}
    </Badge>
  );
}

export function ListingStatusBadge({
  status,
  className,
}: {
  status: ListingStatus;
  className?: string;
}) {
  const { label, variant, Icon } = listingStatusMap[status];
  return (
    <Badge
      variant={variant}
      icon={<Icon className="h-3.5 w-3.5" />}
      className={className}
    >
      {label}
    </Badge>
  );
}
