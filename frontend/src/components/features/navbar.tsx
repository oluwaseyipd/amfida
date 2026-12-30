"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Home, Menu, X } from "lucide-react";
import { cn } from "@/lib/format";
import { MOTION_TRANSITION } from "@/lib/motion";
import { buttonClasses } from "@/components/ui/button";

export interface NavItem {
  href: string;
  label: string;
}

export interface NavbarProps {
  items?: readonly NavItem[];
  cta?: NavItem | null;
  homeHref?: string;
  roleLabel?: string;
}

const defaultItems: readonly NavItem[] = [
  { href: "/listings", label: "Listings" },
  { href: "/bookings", label: "Bookings" },
  { href: "/login", label: "Log in" },
];

const defaultCta: NavItem = {
  href: "/register",
  label: "Create account",
};

export function Navbar({
  items = defaultItems,
  cta = defaultCta,
  homeHref = "/",
  roleLabel,
}: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href: string): boolean {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-muted bg-surface">
      <div className="mx-auto flex min-h-16 w-full max-w-page items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href={homeHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-control font-heading text-h3 font-bold text-primary transition-opacity hover:opacity-85"
          >
            <Home className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Amfida</span>
          </Link>

          {roleLabel ? (
            <span className="hidden rounded-pill border border-secondary-strong px-2.5 py-0.5 text-caption font-semibold text-secondary-strong sm:inline-flex">
              {roleLabel}
            </span>
          ) : null}
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-control px-3 text-small font-semibold transition-colors",
                  active
                    ? "bg-muted text-primary"
                    : "text-foreground hover:bg-muted hover:text-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {cta ? (
            <Link
              href={cta.href}
              className={buttonClasses({
                variant: "primary",
                size: "md",
                className: "ml-2",
              })}
            >
              {cta.label}
            </Link>
          ) : null}
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-control border border-border bg-surface text-foreground transition-colors hover:bg-muted md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={MOTION_TRANSITION.fast}
            className="border-t border-muted bg-surface px-4 pb-4 pt-2 shadow-overlay md:hidden"
          >
            {roleLabel ? (
              <p className="mb-2 text-caption font-semibold text-secondary-strong">
                {roleLabel}
              </p>
            ) : null}
            <ul className="flex flex-col gap-1">
              {items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex min-h-11 items-center rounded-control px-3 text-small font-semibold transition-colors",
                        active
                          ? "bg-muted text-primary"
                          : "text-foreground hover:bg-muted hover:text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              {cta ? (
                <li className="pt-2">
                  <Link
                    href={cta.href}
                    onClick={() => setMenuOpen(false)}
                    className={buttonClasses({
                      variant: "primary",
                      fullWidth: true,
                    })}
                  >
                    {cta.label}
                  </Link>
                </li>
              ) : null}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
