"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, Trash2, Upload, Video } from "lucide-react";
import type { AgentProfile } from "@/lib/types";
import { formatKoboToNaira } from "@/lib/format";
import {
  newListingSchema,
  type NewListingFormValues,
} from "@/lib/validations/listing";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SuccessState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import { AgentVerificationBanner } from "@/components/features/agent-verification-banner";

function parseNairaToKobo(raw: string): number | null {
  if (!/^\d+$/.test(raw.trim())) return null;
  return Number(raw.trim()) * 100;
}

export function NewListingForm({ profile }: { profile: AgentProfile }) {
  const { toast } = useToast();
  const [photos, setPhotos] = useState<string[]>([]);
  const [videoName, setVideoName] = useState("");
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [submittedTitle, setSubmittedTitle] = useState<string | null>(null);
  const [submittedMode, setSubmittedMode] = useState<"pending" | "draft">(
    "pending"
  );

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<NewListingFormValues>({
    resolver: zodResolver(newListingSchema),
    defaultValues: {
      title: "",
      description: "",
      university: "",
      area: "",
      address: "",
      distance_minutes: "",
      rent_naira: "",
      caution_fee_naira: "0",
      agency_fee_naira: "0",
      inspection_fee_naira: "5000",
      amenities: "",
      house_rules: "",
    },
  });

  const rentValue = useWatch({ control, name: "rent_naira" });
  const cautionValue = useWatch({ control, name: "caution_fee_naira" });
  const agencyValue = useWatch({ control, name: "agency_fee_naira" });
  const inspectionValue = useWatch({ control, name: "inspection_fee_naira" });

  const rentKobo = parseNairaToKobo(rentValue);
  const cautionKobo = parseNairaToKobo(cautionValue) ?? 0;
  const agencyKobo = parseNairaToKobo(agencyValue) ?? 0;
  const inspectionKobo = parseNairaToKobo(inspectionValue);

  if (profile.verification_status !== "verified") {
    return (
      <div className="space-y-6">
        <AgentVerificationBanner
          status={profile.verification_status}
          rejectionReason={profile.verification_rejection_reason}
        />
        <Card>
          <CardContent className="text-small text-foreground-muted">
            Only verified agents can submit listings. Return to the dashboard or
            finish verification before creating a new listing.
          </CardContent>
        </Card>
      </div>
    );
  }

  function handlePhotoSelect(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    setPhotos((prev) => [...prev, ...files.map((file) => file.name)]);
    setPhotoError(null);
    event.target.value = "";
  }

  function handleVideoSelect(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setVideoName(file.name);
    }
  }

  function onSubmit(values: NewListingFormValues) {
    if (submittedMode === "pending" && photos.length === 0) {
      setPhotoError(
        "Add at least one photo before submitting a listing for review."
      );
      return;
    }

    setPhotoError(null);
    setSubmittedTitle(values.title);
    toast({
      variant: "success",
      title:
        submittedMode === "draft"
          ? "Draft saved (preview)"
          : "Listing submitted for review (preview)",
      description:
        submittedMode === "draft"
          ? "You can finish uploading media and submit later."
          : "Listings become public only after an admin approves them.",
    });
  }

  if (submittedTitle) {
    return (
      <SuccessState
        title={
          submittedMode === "draft"
            ? "Draft saved (preview)"
            : "Submitted for admin review"
        }
        description={`"${submittedTitle}" is saved as ${submittedMode === "draft" ? "a draft" : "pending review"}. Listings are not published publicly until approved.`}
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/agent"
              className={buttonClasses({ variant: "primary" })}
            >
              Back to agent dashboard
            </Link>
            <Button
              variant="outline"
              onClick={() => {
                setSubmittedTitle(null);
                setPhotos([]);
                setVideoName("");
              }}
            >
              Create another listing
            </Button>
          </div>
        }
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Card>
        <CardHeader>
          <h2 className="font-heading text-h3 font-semibold text-primary">
            Photos &amp; video
          </h2>
          <p className="mt-1 text-caption text-foreground-muted">
            Local selection preview only — files are not uploaded until FastAPI
            storage is connected.
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-small font-semibold text-foreground">
                Listing photos
                <span className="ml-1 text-danger" aria-hidden="true">
                  *
                </span>
              </p>
              <label
                htmlFor="listing-photos"
                className={buttonClasses({ variant: "outline" })}
              >
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                Add photos
              </label>
              <input
                id="listing-photos"
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={handlePhotoSelect}
              />
            </div>

            {photos.length === 0 ? (
              <div className="rounded-control border border-muted bg-muted p-4 text-small text-foreground-muted">
                No photos selected yet. Add clear exterior, room, and bathroom
                photos.
              </div>
            ) : (
              <ul className="space-y-2">
                {photos.map((name, index) => (
                  <li
                    key={`${name}-${index}`}
                    className="flex items-center justify-between gap-2 rounded-control border border-muted bg-surface px-3 py-2 text-small"
                  >
                    <span className="truncate text-foreground">{name}</span>
                    <button
                      type="button"
                      aria-label={`Remove photo ${name}`}
                      onClick={() =>
                        setPhotos((prev) =>
                          prev.filter((_, itemIndex) => itemIndex !== index)
                        )
                      }
                      className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-control text-foreground-muted transition-colors hover:bg-muted hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {photoError ? (
              <p role="alert" className="text-caption font-medium text-danger">
                {photoError}
              </p>
            ) : null}
          </div>

          <div className="space-y-2 border-t border-muted pt-4">
            <label
              htmlFor="listing-video"
              className="text-small font-semibold text-foreground"
            >
              Walkthrough video (optional)
            </label>
            <div className="flex flex-col gap-3 rounded-control border border-border bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-2 text-small text-foreground-muted">
                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {videoName || "No video selected"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <label
                  htmlFor="listing-video"
                  className={buttonClasses({ variant: "outline" })}
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  Choose video
                </label>
                <input
                  id="listing-video"
                  type="file"
                  accept="video/*"
                  className="sr-only"
                  onChange={handleVideoSelect}
                />
                {videoName ? (
                  <button
                    type="button"
                    aria-label="Remove walkthrough video"
                    onClick={() => setVideoName("")}
                    className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-control border border-border text-foreground-muted transition-colors hover:bg-muted hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading text-h3 font-semibold text-primary">
            Hostel details &amp; location
          </h2>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Listing title"
            placeholder="e.g. Self-contained studio near Main Gate"
            containerClassName="sm:col-span-2"
            error={errors.title?.message}
            required
            {...register("title")}
          />

          <Textarea
            label="Description"
            placeholder="Describe water supply, electricity, room size, and compound security."
            containerClassName="sm:col-span-2"
            error={errors.description?.message}
            required
            {...register("description")}
          />

          <Input
            label="University"
            placeholder="e.g. University of Lagos"
            error={errors.university?.message}
            required
            {...register("university")}
          />

          <Input
            label="Area"
            placeholder="e.g. Main Gate"
            error={errors.area?.message}
            required
            {...register("area")}
          />

          <Input
            label="Street address"
            placeholder="e.g. 14 University Road, Akoka"
            error={errors.address?.message}
            required
            {...register("address")}
          />

          <Input
            label="Walking distance to campus (minutes)"
            type="text"
            inputMode="numeric"
            placeholder="e.g. 12"
            error={errors.distance_minutes?.message}
            required
            {...register("distance_minutes")}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading text-h3 font-semibold text-primary">
            Rent &amp; fees (NGN)
          </h2>
          <p className="mt-1 text-caption text-foreground-muted">
            Enter whole naira values. Amounts are converted to integer kobo for
            the API.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Annual rent (₦)"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 350000"
              error={errors.rent_naira?.message}
              required
              {...register("rent_naira")}
            />
            <Input
              label="Caution fee (₦)"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 30000"
              error={errors.caution_fee_naira?.message}
              required
              {...register("caution_fee_naira")}
            />
            <Input
              label="Agency fee (₦)"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 35000"
              error={errors.agency_fee_naira?.message}
              required
              {...register("agency_fee_naira")}
            />
            <Input
              label="Inspection fee (₦)"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 5000"
              error={errors.inspection_fee_naira?.message}
              required
              {...register("inspection_fee_naira")}
            />
          </div>

          {rentKobo !== null || inspectionKobo !== null ? (
            <div className="rounded-control border border-muted bg-muted p-3 text-small">
              <p className="text-caption font-semibold text-foreground-muted">
                Preview total shown to students
              </p>
              <p className="mt-1 text-foreground">
                Move-in total:{" "}
                <strong>
                  {formatKoboToNaira((rentKobo ?? 0) + cautionKobo + agencyKobo)}
                </strong>{" "}
                · Held inspection fee:{" "}
                <strong className="text-secondary-strong">
                  {formatKoboToNaira(inspectionKobo ?? 0)}
                </strong>
              </p>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-heading text-h3 font-semibold text-primary">
            Amenities &amp; house rules
          </h2>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Textarea
            label="Amenities"
            placeholder="Borehole water, Prepaid meter, Gated compound"
            hint="Separate items with commas."
            error={errors.amenities?.message}
            required
            {...register("amenities")}
          />

          <Textarea
            label="House rules"
            placeholder="No smoking indoors, Quiet hours from 10:00 PM"
            hint="Separate rules with commas or new lines."
            error={errors.house_rules?.message}
            required
            {...register("house_rules")}
          />
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <Link href="/agent" className={buttonClasses({ variant: "ghost" })}>
          Cancel
        </Link>
        <Button
          type="submit"
          variant="outline"
          loading={isSubmitting}
          onClick={() => {
            setSubmittedMode("draft");
            setPhotoError(null);
          }}
        >
          Save as draft
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={isSubmitting}
          onClick={() => setSubmittedMode("pending")}
        >
          Submit for review
        </Button>
      </div>
    </form>
  );
}
