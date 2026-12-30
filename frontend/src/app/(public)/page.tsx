import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, ShieldCheck } from "lucide-react";
import { getApprovedAreas, getApprovedListings } from "@/lib/api/listings";
import { buttonClasses } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HomeSearchForm } from "@/components/features/home-search-form";
import { ListingCard } from "@/components/features/listing-card";

export const metadata: Metadata = {
  title: "Amfida — Find. Trust. Move in.",
  description:
    "Find off-campus student hostels from verified agents and pay inspection fees held until you confirm the listing is honest.",
};

const steps = [
  {
    number: "01",
    title: "Find an approved hostel",
    description:
      "Search listings by area, annual rent, and walking distance from campus. Every public listing comes from a verified agent and passes review.",
    Icon: Search,
  },
  {
    number: "02",
    title: "Pay inspection fee into hold",
    description:
      "Request a viewing date. Once the agent accepts, pay the inspection fee. Amfida holds the fee instead of paying it out immediately.",
    Icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Inspect, then confirm or dispute",
    description:
      "Visit the hostel in person. Confirm the listing matches to release the fee, or open a dispute with evidence if it does not.",
    Icon: CheckCircle2,
  },
] as const;

export default async function HomePage() {
  const [approvedListings, areas] = await Promise.all([
    getApprovedListings(),
    getApprovedAreas(),
  ]);

  const featuredListings = approvedListings.slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-page space-y-16 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <section aria-labelledby="hero-heading" className="space-y-6">
        <div className="max-w-2xl space-y-4">
          <p className="inline-flex items-center gap-2 rounded-pill border border-secondary-strong bg-surface px-3 py-1 text-caption font-semibold text-secondary-strong">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Verified agents only
          </p>
          <h1
            id="hero-heading"
            className="font-heading text-display font-bold text-primary"
          >
            Find. Trust. Move in.
          </h1>
          <p className="text-body text-foreground-muted">
            Discover off-campus student hostels listed by verified agents. Your
            inspection fee is held until you visit and confirm the listing was
            honest.
          </p>
        </div>

        <HomeSearchForm areas={areas} />
      </section>

      <section aria-labelledby="how-it-works-heading" className="space-y-6">
        <div className="max-w-xl">
          <h2
            id="how-it-works-heading"
            className="font-heading text-h2 font-semibold text-primary"
          >
            How it works
          </h2>
          <p className="mt-1 text-small text-foreground-muted">
            Built so students do not lose inspection fees to misleading
            listings.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map(({ number, title, description, Icon }) => (
            <li key={number} className="h-full">
              <Card className="h-full">
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-control bg-muted text-secondary-strong">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-caption font-semibold text-foreground-muted">
                      Step {number}
                    </span>
                  </div>
                  <h3 className="font-heading text-h3 font-semibold text-primary">
                    {title}
                  </h3>
                  <p className="text-small text-foreground-muted">
                    {description}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="verified-listings-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="verified-listings-heading"
              className="font-heading text-h2 font-semibold text-primary"
            >
              Verified listings
            </h2>
            <p className="mt-1 text-small text-foreground-muted">
              Approved hostels currently open for inspection requests.
            </p>
          </div>
          <Link
            href="/listings"
            className={buttonClasses({ variant: "outline" })}
          >
            Browse all listings
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredListings.map((listing) => (
            <li key={listing.id} className="h-full">
              <ListingCard listing={listing} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
