import type { Metadata } from "next";
import { getAdminDisputes } from "@/lib/api/admin";
import { AdminDisputesView } from "@/components/features/admin-disputes-view";

export const metadata: Metadata = {
  title: "Review disputes",
  description:
    "Review student dispute evidence and release or refund held inspection fees.",
};

export default async function AdminDisputesPage() {
  const disputes = await getAdminDisputes();

  return (
    <div className="mx-auto w-full max-w-page space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="space-y-1 border-b border-muted pb-5">
        <h1 className="font-heading text-h1 font-bold text-primary">
          Dispute resolution
        </h1>
        <p className="text-body text-foreground-muted">
          Review submitted evidence before releasing a held inspection fee to
          the agent or refunding the student.
        </p>
      </header>

      <AdminDisputesView initialDisputes={disputes} />
    </div>
  );
}
