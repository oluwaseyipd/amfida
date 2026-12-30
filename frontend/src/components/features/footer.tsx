import Link from "next/link";
import { Home } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-muted bg-surface">
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-control font-heading text-h3 font-bold text-primary"
          >
            <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Amfida</span>
          </Link>
          <p className="mt-1 text-small text-foreground-muted">
            Find. Trust. Move in.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link
            href="/listings"
            className="inline-flex min-h-11 items-center text-small font-medium text-foreground hover:text-primary"
          >
            Browse listings
          </Link>
          <Link
            href="/bookings"
            className="inline-flex min-h-11 items-center text-small font-medium text-foreground hover:text-primary"
          >
            My bookings
          </Link>
          <Link
            href="/register"
            className="inline-flex min-h-11 items-center text-small font-medium text-foreground hover:text-primary"
          >
            Create account
          </Link>
          <Link
            href="/styleguide"
            className="inline-flex min-h-11 items-center text-small font-medium text-foreground-muted hover:text-primary"
          >
            Styleguide
          </Link>
        </nav>
      </div>
    </footer>
  );
}
