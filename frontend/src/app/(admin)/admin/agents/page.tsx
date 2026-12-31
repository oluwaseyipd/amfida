import type { Metadata } from "next";
import { getAdminAgents } from "@/lib/api/admin";
import { AdminAgentsView } from "@/components/features/admin-agents-view";

export const metadata: Metadata = {
  title: "Review agents",
  description: "Approve or reject agent verification submissions.",
};

export default async function AdminAgentsPage() {
  const agents = await getAdminAgents();

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-1 border-b border-muted pb-5">
        <h1 className="font-heading text-h1 font-bold text-primary">
          Agent verification queue
        </h1>
        <p className="text-body text-foreground-muted">
          Review submitted IDs and proof of address before approving agents to
          publish hostels or receive payments.
        </p>
      </header>

      <AdminAgentsView initialAgents={agents} />
    </div>
  );
}
