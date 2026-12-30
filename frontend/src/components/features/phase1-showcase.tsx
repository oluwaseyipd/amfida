"use client";

import { useState } from "react";
import type { Listing } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SuccessState,
} from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import {
  AgentStatusBadge,
  BookingStatusBadge,
  ListingStatusBadge,
} from "@/components/features/status-badge";
import { ListingCard } from "@/components/features/listing-card";

const areaOptions = [
  { value: "main-gate", label: "Main Gate" },
  { value: "academic-area", label: "Academic Area" },
  { value: "bariga", label: "Bariga" },
];

export function Phase1Showcase({ listings }: { listings: Listing[] }) {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [area, setArea] = useState("main-gate");
  const [email, setEmail] = useState("");

  return (
    <div className="space-y-12">
      <section aria-labelledby="buttons-heading" className="space-y-4">
        <div>
          <h2 id="buttons-heading" className="text-h2 font-semibold text-primary">
            Buttons
          </h2>
          <p className="mt-1 text-small text-foreground-muted">
            All variants maintain 44px minimum touch height. Use at most one{" "}
            <code>accent</code> button per view.
          </p>
        </div>

        <Card>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="accent">Book inspection</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Reject listing</Button>
            <Button variant="primary" loading loadingLabel="Saving…">
              Save
            </Button>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="forms-heading" className="space-y-4">
        <h2 id="forms-heading" className="text-h2 font-semibold text-primary">
          Inputs &amp; Selects
        </h2>

        <Card>
          <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Full name"
              placeholder="e.g. Adaobi Nwosu"
              hint="Enter the name shown on your student ID."
              required
            />
            <Input
              label="Email address"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="student@university.edu.ng"
              error="Enter a valid email address with an @ symbol."
              required
            />
            <Select
              label="Preferred area"
              value={area}
              onChange={(event) => setArea(event.target.value)}
              options={areaOptions}
              hint="Filter hostels close to your campus gate."
            />
            <Select
              label="Distance limit"
              defaultValue=""
              placeholder="Select maximum walk time"
              options={[
                { value: "10", label: "Within 10 min walk" },
                { value: "20", label: "Within 20 min walk" },
                { value: "30", label: "Within 30 min walk" },
              ]}
              error="Choose a maximum walk time to continue."
              required
            />
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="badges-heading" className="space-y-4">
        <div>
          <h2 id="badges-heading" className="text-h2 font-semibold text-primary">
            Status Badges
          </h2>
          <p className="mt-1 text-small text-foreground-muted">
            Every status uses both an icon and explicit text label — never color
            alone.
          </p>
        </div>

        <Card>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <p className="text-small font-semibold text-foreground">
                Booking statuses
              </p>
              <div className="flex flex-wrap gap-2">
                <BookingStatusBadge status="requested" />
                <BookingStatusBadge status="accepted" />
                <BookingStatusBadge status="declined" />
                <BookingStatusBadge status="held" />
                <BookingStatusBadge status="disputed" />
                <BookingStatusBadge status="released" />
                <BookingStatusBadge status="refunded" />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-small font-semibold text-foreground">
                Agent verification statuses
              </p>
              <div className="flex flex-wrap gap-2">
                <AgentStatusBadge status="unverified" />
                <AgentStatusBadge status="pending" />
                <AgentStatusBadge status="verified" />
                <AgentStatusBadge status="rejected" />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-small font-semibold text-foreground">
                Listing statuses
              </p>
              <div className="flex flex-wrap gap-2">
                <ListingStatusBadge status="draft" />
                <ListingStatusBadge status="pending" />
                <ListingStatusBadge status="approved" />
                <ListingStatusBadge status="rejected" />
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="overlays-heading" className="space-y-4">
        <h2 id="overlays-heading" className="text-h2 font-semibold text-primary">
          Dialog &amp; Toast
        </h2>

        <Card>
          <CardHeader>
            <h3 className="text-h3 font-semibold text-primary">
              Interactive overlays
            </h3>
            <p className="mt-1 text-small text-foreground-muted">
              Uses <code>shadow-overlay</code> and 150–200ms ease-out motion.
              Respects reduced-motion preferences.
            </p>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button variant="primary" onClick={() => setDialogOpen(true)}>
              Open confirmation dialog
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  variant: "success",
                  title: "Inspection fee held",
                  description:
                    "Your payment stays held until you confirm the listing matches.",
                })
              }
            >
              Show success toast
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  variant: "warning",
                  title: "Pending review",
                  description: "An admin will review this submission shortly.",
                })
              }
            >
              Show warning toast
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  variant: "danger",
                  title: "Could not submit request",
                  description:
                    "Check your connection and submit the form again.",
                })
              }
            >
              Show error toast
            </Button>
          </CardContent>
          <CardFooter className="text-caption text-foreground-muted">
            Press Escape or click outside the dialog to dismiss.
          </CardFooter>
        </Card>

        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title="Confirm inspection release"
          description="Only release the fee if you visited the hostel and confirmed the listing was honest."
          footer={
            <>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setDialogOpen(false);
                  toast({
                    variant: "success",
                    title: "Inspection confirmed",
                    description: "This is a preview dialog action.",
                  });
                }}
              >
                Confirm release
              </Button>
            </>
          }
        >
          <p className="text-small text-foreground-muted">
            Once released, the inspection fee is sent to the verified agent and
            cannot be refunded automatically.
          </p>
        </Dialog>
      </section>

      <section aria-labelledby="cards-heading" className="space-y-4">
        <h2 id="cards-heading" className="text-h2 font-semibold text-primary">
          Listing Cards
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      <section aria-labelledby="states-heading" className="space-y-4">
        <h2 id="states-heading" className="text-h2 font-semibold text-primary">
          Feedback States
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <LoadingState label="Loading approved listings…" rows={4} />
          <EmptyState
            title="No listings match these filters"
            description="Try widening the campus distance limit or clearing your area filter."
            action={<Button variant="outline">Clear filters</Button>}
          />
          <ErrorState
            onRetry={() =>
              toast({
                variant: "info",
                title: "Retry triggered",
                description: "Re-fetching listings in preview mode.",
              })
            }
          />
          <SuccessState
            title="Verification submitted"
            description="Your documents are queued for review by the Amfida admin team."
            action={<Button variant="primary">View status</Button>}
          />
        </div>
      </section>
    </div>
  );
}
