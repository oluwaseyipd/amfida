import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export type BadgeVariant =
  | "neutral"
  | "primary"
  | "info"
  | "success"
  | "warning"
  | "danger";

const badgeStyles: Record<BadgeVariant, string> = {
  neutral: "border-border bg-muted text-foreground",
  primary: "border-primary bg-surface text-primary",
  info: "border-secondary-strong bg-surface text-secondary-strong",
  success: "border-success bg-surface text-success",
  warning: "border-warning bg-surface text-warning",
  danger: "border-danger bg-surface text-danger",
};

export interface BadgeProps {
  variant?: BadgeVariant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Badge({
  variant = "neutral",
  icon,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-caption font-semibold whitespace-nowrap",
        badgeStyles[variant],
        className
      )}
    >
      {icon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
