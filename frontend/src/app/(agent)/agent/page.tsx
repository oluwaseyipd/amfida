import type { Metadata } from "next";
import { getAgentListings, getAgentProfile } from "@/lib/api/agent";
import { AgentDashboardView } from "@/components/features/agent-dashboard-view";

export const metadata: Metadata = {
  title: "Agent dashboard",
  description: "Manage your hostel listings, approval status, and verification.",
};

export default async function AgentDashboardPage() {
  const [profile, listings] = await Promise.all([
    getAgentProfile(),
    getAgentListings(),
  ]);

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-1 border-b border-muted pb-5">
        <h1 className="font-heading text-h1 font-bold text-primary">
          Agent dashboard
        </h1>
        <p className="text-body text-foreground-muted">
          Track listing approvals and keep your verification up to date.
        </p>
      </header>

      <AgentDashboardView profile={profile} listings={listings} />
    </div>
  );
}
