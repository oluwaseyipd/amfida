import type { ReactNode } from "react";
import { Navbar, type NavItem } from "@/components/features/navbar";
import { Footer } from "@/components/features/footer";

const studentNavItems: readonly NavItem[] = [
  { href: "/listings", label: "Listings" },
  { href: "/bookings", label: "My bookings" },
];

export default function StudentLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar
        roleLabel="Student"
        items={studentNavItems}
        cta={{ href: "/listings", label: "Browse hostels" }}
      />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
