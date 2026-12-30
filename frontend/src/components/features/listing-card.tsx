import Image from "next/image";
import Link from "next/link";
import { Building2, Clock, MapPin } from "lucide-react";
import { cn, formatDistance, formatKoboToNaira } from "@/lib/format";
import type { Listing } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { buttonClasses } from "@/components/ui/button";
import {
  AgentStatusBadge,
  ListingStatusBadge,
} from "@/components/features/status-badge";

export interface ListingCardProps {
  listing: Listing;
  href?: string;
  showListingStatus?: boolean;
  className?: string;
}

export function ListingCard({
  listing,
  href,
  showListingStatus = false,
  className,
}: ListingCardProps) {
  const targetHref = href ?? `/listings/${listing.id}`;

  return (
    <Card className={cn("flex h-full flex-col overflow-hidden", className)}>
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-muted bg-muted">
        {listing.cover_image_url ? (
          <Image
            src={listing.cover_image_url}
            alt={listing.cover_image_alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-foreground-muted">
            <Building2 className="h-8 w-8" aria-hidden="true" />
            <span className="text-caption font-medium">No photo added</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-2">
          {showListingStatus ? (
            <ListingStatusBadge status={listing.status} />
          ) : (
            <AgentStatusBadge status={listing.agent.verification_status} />
          )}
        </div>

        <h3 className="mt-3 font-heading text-h3 font-semibold text-primary">
          {listing.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-foreground-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 shrink-0 text-secondary-strong" aria-hidden="true" />
            {listing.area}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 shrink-0 text-secondary-strong" aria-hidden="true" />
            {formatDistance(listing.distance_minutes)}
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-muted pt-3">
          <div>
            <dt className="text-caption font-medium text-foreground-muted">
              Annual rent
            </dt>
            <dd className="text-small font-semibold text-foreground">
              {formatKoboToNaira(listing.rent_kobo)}
            </dd>
          </div>
          <div>
            <dt className="text-caption font-medium text-foreground-muted">
              Inspection fee
            </dt>
            <dd className="text-small font-semibold text-secondary-strong">
              {formatKoboToNaira(listing.inspection_fee_kobo)}
            </dd>
          </div>
        </dl>

        <div className="mt-4 pt-1">
          <Link
            href={targetHref}
            className={buttonClasses({
              variant: "outline",
              fullWidth: true,
            })}
          >
            View listing
          </Link>
        </div>
      </div>
    </Card>
  );
}
