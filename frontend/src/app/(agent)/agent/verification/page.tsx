import type { Metadata } from "next";
import { getAgentProfile } from "@/lib/api/agent";
import { AgentVerificationView } from "@/components/features/agent-verification-view";

export const metadata: Metadata = {
  title: "Agent verification",
  description: "Upload verification documents and track your agent status.",
};

export default async function AgentVerificationPage() {
  const profile = await getAgentProfile();

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-1 border-b border-muted pb-5">
        <h1 className="font-heading text-h1 font-bold text-primary">
          Verification
        </h1>
        <p className="text-body text-foreground-muted">
          Only verified agents can submit hostel listings or receive inspection
          fee payments.
        </p>
      </header>

      <AgentVerificationView profile={profile} />
    </div>
  );
}
