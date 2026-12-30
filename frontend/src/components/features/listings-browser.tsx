"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Listing } from "@/lib/types";
import { MOTION_TRANSITION } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/states";
import { ListingCard } from "@/components/features/listing-card";

const priceOptions = [
  { value: "", label: "Any annual rent" },
  { value: "25000000", label: "Up to ₦250,000" },
  { value: "35000000", label: "Up to ₦350,000" },
  { value: "50000000", label: "Up to ₦500,000" },
] as const;

const distanceOptions = [
  { value: "", label: "Any walking distance" },
  { value: "10", label: "Within 10 min walk" },
  { value: "15", label: "Within 15 min walk" },
  { value: "20", label: "Within 20 min walk" },
  { value: "30", label: "Within 30 min walk" },
] as const;

export function ListingsBrowser({
  listings,
  areas,
}: {
  listings: readonly Listing[];
  areas: readonly string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get("q") ?? "";
  const selectedArea = searchParams.get("area") ?? "";
  const maxPriceRaw = searchParams.get("max_price") ?? "";
  const maxDistanceRaw = searchParams.get("max_distance") ?? "";

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value.trim()) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clearAllFilters() {
    router.replace(pathname, { scroll: false });
  }

  const areaOptions = useMemo(
    () => [
      { value: "", label: "All areas" },
      ...areas.map((item) => ({ value: item, label: item })),
    ],
    [areas]
  );

  const activeFilterCount = [
    query.trim(),
    selectedArea,
    maxPriceRaw,
    maxDistanceRaw,
  ].filter(Boolean).length;

  const filteredListings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const maxPrice = maxPriceRaw ? Number(maxPriceRaw) : null;
    const maxDistance = maxDistanceRaw ? Number(maxDistanceRaw) : null;

    return listings.filter((listing) => {
      if (selectedArea && listing.area !== selectedArea) {
        return false;
      }
      if (maxPrice !== null && Number.isFinite(maxPrice) && listing.rent_kobo > maxPrice) {
        return false;
      }
      if (
        maxDistance !== null &&
        Number.isFinite(maxDistance) &&
        listing.distance_minutes > maxDistance
      ) {
        return false;
      }
      if (normalizedQuery) {
        const haystack = [
          listing.title,
          listing.area,
          listing.address,
          listing.university,
          listing.description,
          ...listing.amenities,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });
  }, [listings, query, selectedArea, maxPriceRaw, maxDistanceRaw]);

  const filterControls = (
    <div className="space-y-4">
      <Input
        label="Keyword"
        type="search"
        value={query}
        onChange={(event) => updateParam("q", event.target.value)}
        placeholder="e.g. studio, UNILAG, borehole"
      />
      <Select
        label="Area"
        value={selectedArea}
        onChange={(event) => updateParam("area", event.target.value)}
        options={areaOptions}
      />
      <Select
        label="Maximum annual rent"
        value={maxPriceRaw}
        onChange={(event) => updateParam("max_price", event.target.value)}
        options={priceOptions}
      />
      <Select
        label="Campus distance"
        value={maxDistanceRaw}
        onChange={(event) => updateParam("max_distance", event.target.value)}
        options={distanceOptions}
      />

      {activeFilterCount > 0 ? (
        <Button
          variant="outline"
          fullWidth
          onClick={clearAllFilters}
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Clear filters ({activeFilterCount})
        </Button>
      ) : null}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
      <div className="lg:hidden">
        <Button
          variant="outline"
          fullWidth
          aria-expanded={mobileFiltersOpen}
          aria-controls="mobile-listings-filters"
          onClick={() => setMobileFiltersOpen((open) => !open)}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          {mobileFiltersOpen ? "Hide filters" : "Show filters"}
          {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
        </Button>

        <AnimatePresence initial={false}>
          {mobileFiltersOpen ? (
            <motion.div
              id="mobile-listings-filters"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={MOTION_TRANSITION.base}
              className="mt-3"
            >
              <Card>
                <CardContent>{filterControls}</CardContent>
              </Card>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <aside aria-label="Listing filters" className="hidden lg:block lg:sticky lg:top-24">
        <Card>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-muted pb-3">
              <h2 className="font-heading text-h3 font-semibold text-primary">
                Filters
              </h2>
              {activeFilterCount > 0 ? (
                <span className="text-caption font-semibold text-secondary-strong">
                  {activeFilterCount} active
                </span>
              ) : null}
            </div>
            {filterControls}
          </CardContent>
        </Card>
      </aside>

      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-small font-medium text-foreground-muted" role="status">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filteredListings.length}
            </span>{" "}
            {filteredListings.length === 1 ? "approved hostel" : "approved hostels"}
          </p>
        </div>

        {filteredListings.length === 0 ? (
          <EmptyState
            icon={<Search className="h-6 w-6" aria-hidden="true" />}
            title="No listings match these filters"
            description="Try selecting another area, raising the maximum annual rent, or widening your campus walk time."
            action={
              <Button variant="primary" onClick={clearAllFilters}>
                Clear all filters
              </Button>
            }
          />
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filteredListings.map((listing) => (
              <li key={listing.id} className="h-full">
                <ListingCard listing={listing} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
