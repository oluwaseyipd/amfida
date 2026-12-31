"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { FileText, Trash2, Upload } from "lucide-react";
import type { AgentProfile, AgentVerificationStatus } from "@/lib/types";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { AgentVerificationBanner } from "@/components/features/agent-verification-banner";

const verificationStatuses: readonly AgentVerificationStatus[] = [
  "unverified",
  "pending",
  "verified",
  "rejected",
];

export function AgentVerificationView({
  profile,
}: {
  profile: AgentProfile;
}) {
  const { toast } = useToast();
  const [status, setStatus] = useState<AgentVerificationStatus>(
    profile.verification_status
  );
  const [idFileName, setIdFileName] = useState<string>(
    profile.submitted_documents[0] ?? ""
  );
  const [addressFileName, setAddressFileName] = useState<string>(
    profile.submitted_documents[1] ?? ""
  );
  const [formError, setFormError] = useState<string | null>(null);

  function handleFileChange(
    event: ChangeEvent<HTMLInputElement>,
    setter: (value: string) => void
  ) {
    const file = event.target.files?.[0];
    if (file) {
      setter(file.name);
      setFormError(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!idFileName || !addressFileName) {
      setFormError(
        "Select both a valid government ID and a proof of address before submitting."
      );
      return;
    }

    setFormError(null);
    setStatus("pending");
    toast({
      variant: "success",
      title: "Verification submitted (preview)",
      description:
        "File uploads are simulated until the FastAPI backend is connected.",
    });
  }

  const rejectionReason =
    status === "rejected"
      ? (profile.verification_rejection_reason ??
        "Submitted ID photo was blurry. Upload a clear, uncropped scan.")
      : null;

  return (
    <div className="space-y-6">
      <AgentVerificationBanner
        status={status}
        rejectionReason={rejectionReason}
        showAction={false}
      />

      {process.env.NODE_ENV === "development" ? (
        <Card className="border-border bg-muted">
          <CardContent className="space-y-3">
            <p className="text-caption font-semibold text-foreground">
              Development preview: switch verification status
            </p>
            <div className="flex flex-wrap gap-2">
              {verificationStatuses.map((item) => (
                <Button
                  key={item}
                  variant={status === item ? "primary" : "outline"}
                  onClick={() => setStatus(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <h2 className="font-heading text-h2 font-semibold text-primary">
            Verification documents
          </h2>
          <p className="mt-1 text-small text-foreground-muted">
            Upload UI preview only — selected files stay in your browser and are
            not sent anywhere.
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="verification-id-file"
                className="text-small font-semibold text-foreground"
              >
                Government-issued ID (PDF, JPG, or PNG)
                <span className="ml-1 text-danger" aria-hidden="true">
                  *
                </span>
              </label>
              <div className="flex flex-col gap-3 rounded-control border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2 text-small text-foreground-muted">
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {idFileName || "No file selected yet"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="verification-id-file"
                    className={buttonClasses({ variant: "outline" })}
                  >
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    Choose file
                  </label>
                  <input
                    id="verification-id-file"
                    type="file"
                    accept=".pdf,image/*"
                    className="sr-only"
                    onChange={(event) => handleFileChange(event, setIdFileName)}
                  />
                  {idFileName ? (
                    <button
                      type="button"
                      aria-label="Remove government ID file"
                      onClick={() => setIdFileName("")}
                      className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-control border border-border text-foreground-muted transition-colors hover:bg-muted hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="verification-address-file"
                className="text-small font-semibold text-foreground"
              >
                Proof of address or agency document (PDF, JPG, or PNG)
                <span className="ml-1 text-danger" aria-hidden="true">
                  *
                </span>
              </label>
              <div className="flex flex-col gap-3 rounded-control border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2 text-small text-foreground-muted">
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {addressFileName || "No file selected yet"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="verification-address-file"
                    className={buttonClasses({ variant: "outline" })}
                  >
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    Choose file
                  </label>
                  <input
                    id="verification-address-file"
                    type="file"
                    accept=".pdf,image/*"
                    className="sr-only"
                    onChange={(event) =>
                      handleFileChange(event, setAddressFileName)
                    }
                  />
                  {addressFileName ? (
                    <button
                      type="button"
                      aria-label="Remove proof of address file"
                      onClick={() => setAddressFileName("")}
                      className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-control border border-border text-foreground-muted transition-colors hover:bg-muted hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </div>
            </div>

            {formError ? (
              <p role="alert" className="text-small font-medium text-danger">
                {formError}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 border-t border-muted pt-4">
              <Button
                type="submit"
                variant="primary"
                disabled={status === "verified"}
              >
                Submit for verification
              </Button>
              <Link
                href="/agent"
                className={buttonClasses({ variant: "outline" })}
              >
                Back to dashboard
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
