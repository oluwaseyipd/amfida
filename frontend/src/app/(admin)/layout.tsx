import type { ReactNode } from "react";
import { Navbar, type NavItem } from "@/components/features/navbar";
import { Footer } from "@/components/features/footer";

const adminNavItems: readonly NavItem[] = [
  { href: "/admin/agents", label: "Agents" },
  { href: "/admin/listings", label: "Listings" },
  { href: "/admin/disputes", label: "Disputes" },
];

export default function AdminLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar
        roleLabel="Admin"
        homeHref="/admin/agents"
        items={adminNavItems}
        cta={null}
      />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
