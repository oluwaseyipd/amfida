import type { Metadata } from "next";
import { getAgentBookings } from "@/lib/api/agent";
import { AgentBookingsView } from "@/components/features/agent-bookings-view";

export const metadata: Metadata = {
  title: "Inspection requests",
  description: "Accept or decline student inspection booking requests.",
};

export default async function AgentBookingsPage() {
  const bookings = await getAgentBookings();

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-1 border-b border-muted pb-5">
        <h1 className="font-heading text-h1 font-bold text-primary">
          Inspection requests
        </h1>
        <p className="text-body text-foreground-muted">
          Accept available dates so students can pay into hold, or decline with
          a clear reason.
        </p>
      </header>

      <AgentBookingsView initialBookings={bookings} />
    </div>
  );
}
