import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Clock,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Video,
  VideoOff,
} from "lucide-react";
import {
  getApprovedListingById,
  getApprovedListings,
} from "@/lib/api/listings";
import { formatDistance, formatKoboToNaira } from "@/lib/format";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AgentStatusBadge } from "@/components/features/status-badge";
import { ListingGallery } from "@/components/features/listing-gallery";
import { BookInspectionAction } from "@/components/features/book-inspection-action";

export async function generateStaticParams() {
  const listings = await getApprovedListings();
  return listings.map((listing) => ({ id: listing.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const listing = await getApprovedListingById(id);

  if (!listing) {
    return {
      title: "Listing not found",
    };
  }

  return {
    title: listing.title,
    description: `${listing.area} · ${formatDistance(listing.distance_minutes)} · Annual rent ${formatKoboToNaira(listing.rent_kobo)}.`,
  };
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await getApprovedListingById(id);

  if (!listing) {
    notFound();
  }

  const galleryImages =
    listing.gallery_urls.length > 0
      ? listing.gallery_urls
      : listing.cover_image_url
        ? [listing.cover_image_url]
        : [];

  const moveInTotalKobo =
    listing.rent_kobo + listing.caution_fee_kobo + listing.agency_fee_kobo;

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <Link
        href="/listings"
        className="inline-flex min-h-11 items-center gap-2 rounded-control text-small font-semibold text-primary transition-opacity hover:opacity-80"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to listings
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="min-w-0 space-y-6">
          <ListingGallery
            title={listing.title}
            images={galleryImages}
            coverAlt={listing.cover_image_alt}
          />

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <AgentStatusBadge status={listing.agent.verification_status} />
            </div>

            <h1 className="font-heading text-h1 font-bold text-primary">
              {listing.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-small text-foreground-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-secondary-strong"
                  aria-hidden="true"
                />
                {listing.address} ({listing.area})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap
                  className="h-4 w-4 shrink-0 text-secondary-strong"
                  aria-hidden="true"
                />
                {listing.university}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className="h-4 w-4 shrink-0 text-secondary-strong"
                  aria-hidden="true"
                />
                {formatDistance(listing.distance_minutes)}
              </span>
            </div>

            <p className="text-body text-foreground">{listing.description}</p>
          </div>

          <Card>
            <CardHeader>
              <h2 className="font-heading text-h3 font-semibold text-primary">
                Video walkthrough
              </h2>
            </CardHeader>
            <CardContent>
              {listing.video_url ? (
                <div className="flex flex-col items-center justify-center gap-2 rounded-control border border-muted bg-muted px-4 py-10 text-center">
                  <Video
                    className="h-8 w-8 text-secondary-strong"
                    aria-hidden="true"
                  />
                  <p className="text-small font-semibold text-foreground">
                    Walkthrough video available
                  </p>
                  <p className="max-w-md text-caption text-foreground-muted">
                    Video playback connects once the FastAPI media endpoint is
                    wired up.
                  </p>
                </div>
              ) : (
                <div className="flex items-start gap-3 rounded-control border border-muted bg-muted p-4 text-small text-foreground-muted">
                  <VideoOff
                    className="mt-0.5 h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <p>
                    The agent has not added a walkthrough video for this hostel
                    yet. Inspect the room in person before releasing your fee.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <h2 className="font-heading text-h3 font-semibold text-primary">
                  Amenities
                </h2>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {listing.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2 text-small text-foreground"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="font-heading text-h3 font-semibold text-primary">
                  House rules
                </h2>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-small text-foreground">
                  {listing.house_rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <Card>
            <CardHeader>
              <h2 className="font-heading text-h3 font-semibold text-primary">
                Rent &amp; fee breakdown
              </h2>
            </CardHeader>
            <CardContent className="space-y-5">
              <dl className="space-y-3 text-small">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-foreground-muted">Annual rent</dt>
                  <dd className="font-semibold text-foreground">
                    {formatKoboToNaira(listing.rent_kobo)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-foreground-muted">Caution fee</dt>
                  <dd className="font-semibold text-foreground">
                    {formatKoboToNaira(listing.caution_fee_kobo)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-foreground-muted">Agency fee</dt>
                  <dd className="font-semibold text-foreground">
                    {formatKoboToNaira(listing.agency_fee_kobo)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-muted pt-3">
                  <dt className="font-semibold text-foreground">
                    Estimated move-in total
                  </dt>
                  <dd className="font-semibold text-primary">
                    {formatKoboToNaira(moveInTotalKobo)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 rounded-control border border-muted bg-muted p-3">
                  <dt className="font-medium text-foreground">
                    Inspection fee (held)
                  </dt>
                  <dd className="font-semibold text-secondary-strong">
                    {formatKoboToNaira(listing.inspection_fee_kobo)}
                  </dd>
                </div>
              </dl>

              <BookInspectionAction
                listingTitle={listing.title}
                inspectionFeeKobo={listing.inspection_fee_kobo}
                agentName={listing.agent.full_name}
                agentVerificationStatus={listing.agent.verification_status}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-heading text-h3 font-semibold text-primary">
                Listed by
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-body font-semibold text-foreground">
                  {listing.agent.full_name}
                </p>
                {listing.agent.agency_name ? (
                  <p className="text-small text-foreground-muted">
                    {listing.agent.agency_name}
                  </p>
                ) : null}
              </div>

              <AgentStatusBadge status={listing.agent.verification_status} />

              <div className="flex items-start gap-2 border-t border-muted pt-3 text-caption text-foreground-muted">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-secondary-strong"
                  aria-hidden="true"
                />
                <p>
                  Covers: {listing.agent.areas_covered.join(", ")}.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
