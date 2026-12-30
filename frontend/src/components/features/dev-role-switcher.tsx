"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/format";

const roleLinks = [
  { href: "/", label: "Public" },
  { href: "/bookings", label: "Student" },
  { href: "/agent", label: "Agent" },
  { href: "/admin/agents", label: "Admin" },
  { href: "/styleguide", label: "Styleguide" },
] as const;

export function DevRoleSwitcher() {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === "/") {
      return (
        pathname === "/" ||
        pathname.startsWith("/listings") ||
        pathname === "/login" ||
        pathname === "/register"
      );
    }
    if (href === "/admin/agents") {
      return pathname.startsWith("/admin");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside
      aria-label="Development role preview switcher"
      className="border-t border-border bg-muted px-4 py-2"
    >
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-2">
        <p className="text-caption font-semibold text-foreground-muted">
          Dev preview role
        </p>
        <nav className="flex flex-wrap items-center gap-1.5">
          {roleLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-control border px-3 text-caption font-semibold transition-colors",
                  active
                    ? "border-primary bg-primary text-on-primary"
                    : "border-border bg-surface text-foreground hover:bg-background"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
