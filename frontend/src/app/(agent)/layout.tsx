import type { ReactNode } from "react";
import { Navbar, type NavItem } from "@/components/features/navbar";
import { Footer } from "@/components/features/footer";

const agentNavItems: readonly NavItem[] = [
  { href: "/agent", label: "Dashboard" },
  { href: "/agent/verification", label: "Verification" },
  { href: "/agent/bookings", label: "Bookings" },
];

export default function AgentLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar
        roleLabel="Agent"
        homeHref="/agent"
        items={agentNavItems}
        cta={{ href: "/agent/listings/new", label: "New listing" }}
      />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
