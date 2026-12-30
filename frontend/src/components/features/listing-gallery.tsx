"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { cn } from "@/lib/format";

export interface ListingGalleryProps {
  title: string;
  images: readonly string[];
  coverAlt: string;
}

export function ListingGallery({
  title,
  images,
  coverAlt,
}: ListingGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const currentImage = images[safeIndex] ?? null;

  if (!currentImage) {
    return (
      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-card border border-muted bg-muted text-foreground-muted">
        <Building2 className="h-10 w-10" aria-hidden="true" />
        <p className="text-small font-medium">No photos uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card border border-muted bg-muted">
        <Image
          src={currentImage}
          alt={
            safeIndex === 0
              ? coverAlt
              : `${title} — photo ${safeIndex + 1} of ${images.length}`
          }
          fill
          priority={safeIndex === 0}
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 ? (
        <div
          role="group"
          aria-label="Listing photo selector"
          className="grid grid-cols-3 gap-2 sm:grid-cols-4"
        >
          {images.map((src, index) => {
            const isSelected = index === safeIndex;
            return (
              <button
                key={`${src}-${index}`}
                type="button"
                aria-pressed={isSelected}
                aria-label={`View photo ${index + 1} of ${images.length}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "relative aspect-[16/10] min-h-11 overflow-hidden rounded-control border bg-muted transition-opacity",
                  isSelected
                    ? "border-primary opacity-100"
                    : "border-muted opacity-80 hover:opacity-100"
                )}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 30vw, 150px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
