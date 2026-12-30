import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { getApprovedListings } from "@/lib/api/listings";
import { MOTION_DURATION_MS, MOTION_EASE_OUT } from "@/lib/motion";
import { Navbar } from "@/components/features/navbar";
import { Phase1Showcase } from "@/components/features/phase1-showcase";

export const metadata: Metadata = {
  title: "Styleguide",
  description:
    "Amfida design tokens: brand palette, typography scale, radii, overlay shadow, container width, and motion timing.",
};

interface ColorToken {
  name: string;
  variable: string;
  swatchClass: string;
  role: string;
}

const brandColors: readonly ColorToken[] = [
  {
    name: "Primary",
    variable: "--color-primary",
    swatchClass: "bg-primary",
    role: "Logo, headings, primary buttons, links",
  },
  {
    name: "On Primary",
    variable: "--color-on-primary",
    swatchClass: "bg-on-primary border border-border",
    role: "Text on primary",
  },
  {
    name: "Secondary",
    variable: "--color-secondary",
    swatchClass: "bg-secondary",
    role: "Secondary fills, live indicators, maps",
  },
  {
    name: "On Secondary",
    variable: "--color-on-secondary",
    swatchClass: "bg-on-secondary",
    role: "Text on secondary",
  },
  {
    name: "Secondary Strong",
    variable: "--color-secondary-strong",
    swatchClass: "bg-secondary-strong",
    role: "Teal text and icons on light surfaces",
  },
  {
    name: "Accent",
    variable: "--color-accent",
    swatchClass: "bg-accent",
    role: "Sparing CTAs such as Book inspection and vacancy alerts",
  },
  {
    name: "On Accent",
    variable: "--color-on-accent",
    swatchClass: "bg-on-accent",
    role: "Text on accent",
  },
];

const neutralColors: readonly ColorToken[] = [
  {
    name: "Background",
    variable: "--color-background",
    swatchClass: "bg-background border border-border",
    role: "Page background",
  },
  {
    name: "Surface",
    variable: "--color-surface",
    swatchClass: "bg-surface border border-border",
    role: "Cards, inputs",
  },
  {
    name: "Muted",
    variable: "--color-muted",
    swatchClass: "bg-muted border border-border",
    role: "Muted panels, dividers",
  },
  {
    name: "Foreground",
    variable: "--color-foreground",
    swatchClass: "bg-foreground",
    role: "Body text",
  },
  {
    name: "Foreground Muted",
    variable: "--color-foreground-muted",
    swatchClass: "bg-foreground-muted",
    role: "Supporting text",
  },
  {
    name: "Border",
    variable: "--color-border",
    swatchClass: "bg-border",
    role: "Input and control borders",
  },
];

const semanticColors: readonly ColorToken[] = [
  {
    name: "Success",
    variable: "--color-success",
    swatchClass: "bg-success",
    role: "Released, approved, verified",
  },
  {
    name: "Warning",
    variable: "--color-warning",
    swatchClass: "bg-warning",
    role: "Pending, held",
  },
  {
    name: "Danger",
    variable: "--color-danger",
    swatchClass: "bg-danger",
    role: "Errors, disputed, rejected",
  },
  {
    name: "On Danger",
    variable: "--color-on-danger",
    swatchClass: "bg-on-danger border border-border",
    role: "Text on danger",
  },
];

interface TypeSample {
  token: string;
  spec: string;
  sampleClass: string;
  sampleText: string;
}

const typeScale: readonly TypeSample[] = [
  {
    token: "display",
    spec: "Montserrat 700 · 2.25rem / 2.625rem (36px / 42px)",
    sampleClass: "font-heading text-display font-bold text-primary",
    sampleText: "Find. Trust. Move in.",
  },
  {
    token: "h1",
    spec: "Montserrat 700 · 1.875rem / 2.25rem (30px / 36px)",
    sampleClass: "font-heading text-h1 font-bold text-primary",
    sampleText: "Off-campus hostels from verified agents",
  },
  {
    token: "h2",
    spec: "Montserrat 600 · 1.5rem / 2rem (24px / 32px)",
    sampleClass: "font-heading text-h2 font-semibold text-primary",
    sampleText: "Inspection fee held until you confirm",
  },
  {
    token: "h3",
    spec: "Montserrat 600 · 1.125rem / 1.625rem (18px / 26px)",
    sampleClass: "font-heading text-h3 font-semibold text-primary",
    sampleText: "Self-contained studio near Main Gate",
  },
  {
    token: "body",
    spec: "Inter 400 · 1rem / 1.5rem (16px / 24px)",
    sampleClass: "font-body text-body font-normal text-foreground",
    sampleText:
      "Browse approved listings, review rent and fee breakdowns, and schedule an inspection with a verified agent.",
  },
  {
    token: "small",
    spec: "Inter 500 · 0.875rem / 1.25rem (14px / 20px)",
    sampleClass: "font-body text-small font-medium text-foreground-muted",
    sampleText: "Walking distance: 12 minutes to campus library.",
  },
  {
    token: "caption",
    spec: "Inter 500 · 0.75rem / 1rem (12px / 16px)",
    sampleClass: "font-body text-caption font-medium text-foreground-muted",
    sampleText: "Updated before inspection request",
  },
];

function ColorGroup({
  title,
  tokens,
}: {
  title: string;
  tokens: readonly ColorToken[];
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-h3 font-semibold text-primary">{title}</h3>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tokens.map((token) => (
          <li
            key={token.variable}
            className="flex flex-col overflow-hidden rounded-card border border-muted bg-surface"
          >
            <div className={`h-20 w-full ${token.swatchClass}`} aria-hidden="true" />
            <div className="flex flex-1 flex-col gap-1 p-4">
              <p className="text-small font-semibold text-foreground">
                {token.name}
              </p>
              <code className="break-all text-caption font-medium text-secondary-strong">
                {token.variable}
              </code>
              <p className="mt-1 text-small text-foreground-muted">
                {token.role}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function StyleguidePage() {
  const listings = await getApprovedListings();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-page flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <header className="border-b border-muted pb-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-control text-small font-semibold text-primary transition-opacity hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          <h1 className="mt-2 text-display font-bold text-primary">
            Amfida Styleguide
          </h1>
          <p className="mt-2 max-w-2xl text-body text-foreground-muted">
            Design tokens defined in <code>src/app/globals.css</code> and Phase 1
            shared components ready for review.
          </p>
        </header>

        <div className="mt-10 space-y-12">
        <section aria-labelledby="colors-heading" className="space-y-8">
          <div>
            <h2 id="colors-heading" className="text-h2 font-semibold text-primary">
              Colors
            </h2>
            <p className="mt-1 text-small text-foreground-muted">
              Hex values live exclusively in <code>src/app/globals.css</code>.
              Refer to tokens by variable name or semantic utility class.
            </p>
          </div>

          <ColorGroup title="Brand" tokens={brandColors} />
          <ColorGroup title="Neutrals" tokens={neutralColors} />
          <ColorGroup title="Semantic" tokens={semanticColors} />
        </section>

        <section aria-labelledby="contrast-heading" className="space-y-4">
          <div>
            <h2
              id="contrast-heading"
              className="text-h2 font-semibold text-primary"
            >
              Approved Contrast Pairings
            </h2>
            <p className="mt-1 text-small text-foreground-muted">
              Never place white text on secondary or coral accent surfaces, and
              never use secondary fill color as text on light backgrounds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex min-h-20 flex-col justify-between rounded-control bg-primary p-4 text-on-primary">
              <span className="text-small font-semibold">Primary action</span>
              <span className="text-caption">on-primary on primary</span>
            </div>
            <div className="flex min-h-20 flex-col justify-between rounded-control bg-secondary p-4 text-on-secondary">
              <span className="text-small font-semibold">Secondary fill</span>
              <span className="text-caption">on-secondary on secondary</span>
            </div>
            <div className="flex min-h-20 flex-col justify-between rounded-control bg-accent p-4 text-on-accent">
              <span className="text-small font-semibold">Book inspection</span>
              <span className="text-caption">on-accent on accent</span>
            </div>
            <div className="flex min-h-20 flex-col justify-between rounded-control bg-danger p-4 text-on-danger">
              <span className="text-small font-semibold">Destructive action</span>
              <span className="text-caption">on-danger on danger</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 rounded-card border border-muted bg-surface p-4">
            <span className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-success bg-surface px-4 text-small font-semibold text-success">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Verified
            </span>
            <span className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-warning bg-surface px-4 text-small font-semibold text-warning">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Held
            </span>
            <span className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-danger bg-surface px-4 text-small font-semibold text-danger">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              Disputed
            </span>
            <span className="inline-flex min-h-11 items-center rounded-pill border border-secondary-strong bg-surface px-4 text-small font-semibold text-secondary-strong">
              Secondary-strong text
            </span>
          </div>
        </section>

        <section aria-labelledby="type-heading" className="space-y-4">
          <div>
            <h2 id="type-heading" className="text-h2 font-semibold text-primary">
              Typography
            </h2>
            <p className="mt-1 text-small text-foreground-muted">
              Headings use Montserrat (600, 700) via{" "}
              <code>--font-heading</code>. Body copy uses Inter (400, 500, 600)
              via <code>--font-body</code>.
            </p>
          </div>

          <div className="divide-y divide-muted rounded-card border border-muted bg-surface">
            {typeScale.map((item) => (
              <div
                key={item.token}
                className="flex flex-col gap-2 p-4 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <code className="text-caption font-semibold text-secondary-strong">
                    text-{item.token}
                  </code>
                  <span className="text-caption text-foreground-muted">
                    {item.spec}
                  </span>
                </div>
                <p className={item.sampleClass}>{item.sampleText}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="surfaces-heading" className="space-y-4">
          <h2
            id="surfaces-heading"
            className="text-h2 font-semibold text-primary"
          >
            Radii, Shadow &amp; Layout
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-control border border-border bg-surface p-4">
              <code className="text-caption font-semibold text-secondary-strong">
                rounded-control
              </code>
              <p className="mt-1 text-small text-foreground-muted">
                0.5rem (8px) for buttons and inputs.
              </p>
            </div>
            <div className="rounded-card border border-muted bg-surface p-4">
              <code className="text-caption font-semibold text-secondary-strong">
                rounded-card
              </code>
              <p className="mt-1 text-small text-foreground-muted">
                0.75rem (12px) for flat cards with border, no shadow.
              </p>
            </div>
            <div className="rounded-pill border border-muted bg-surface px-6 py-4">
              <code className="text-caption font-semibold text-secondary-strong">
                rounded-pill
              </code>
              <p className="mt-1 text-small text-foreground-muted">
                9999px for status labels.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-card border border-muted bg-surface p-6">
              <p className="text-small font-semibold text-foreground">
                Flat Card
              </p>
              <p className="mt-1 text-small text-foreground-muted">
                Uses <code>bg-surface</code> with a border and no shadow.
              </p>
            </div>
            <div className="rounded-card border border-muted bg-surface p-6 shadow-overlay">
              <p className="text-small font-semibold text-foreground">
                Overlay Surface (<code>shadow-overlay</code>)
              </p>
              <p className="mt-1 text-small text-foreground-muted">
                The only shadow token in the system. Reserved for menus and
                dialogs.
              </p>
            </div>
          </div>

          <div className="rounded-card border border-muted bg-muted p-4 sm:p-6">
            <p className="text-small font-semibold text-foreground">
              Container width: <code>--container-page</code> (75rem / 1200px)
            </p>
            <p className="mt-1 text-small text-foreground-muted">
              Uses Tailwind&apos;s default spacing scale with mobile-first
              padding from 360px up.
            </p>
          </div>
        </section>

        <section aria-labelledby="motion-heading" className="space-y-4">
          <h2 id="motion-heading" className="text-h2 font-semibold text-primary">
            Motion Tokens
          </h2>
          <p className="text-small text-foreground-muted">
            Defined in <code>src/app/globals.css</code> and mirrored in{" "}
            <code>src/lib/motion.ts</code>. The app is wrapped in{" "}
            <code>{`<MotionConfig reducedMotion="user">`}</code>.
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-card border border-muted bg-surface p-4">
              <code className="text-caption font-semibold text-secondary-strong">
                --duration-fast
              </code>
              <p className="mt-1 text-small font-semibold text-foreground">
                {MOTION_DURATION_MS.fast}ms
              </p>
              <p className="mt-1 text-small text-foreground-muted">
                Toasts, inline transitions
              </p>
            </div>
            <div className="rounded-card border border-muted bg-surface p-4">
              <code className="text-caption font-semibold text-secondary-strong">
                --duration-base
              </code>
              <p className="mt-1 text-small font-semibold text-foreground">
                {MOTION_DURATION_MS.base}ms
              </p>
              <p className="mt-1 text-small text-foreground-muted">
                Dialogs, menus, list changes
              </p>
            </div>
            <div className="rounded-card border border-muted bg-surface p-4">
              <code className="text-caption font-semibold text-secondary-strong">
                --duration-slow
              </code>
              <p className="mt-1 text-small font-semibold text-foreground">
                {MOTION_DURATION_MS.slow}ms
              </p>
              <p className="mt-1 text-small text-foreground-muted">
                Filter panels, booking status change
              </p>
            </div>
          </div>

          <div className="rounded-card border border-muted bg-surface p-4">
            <code className="text-caption font-semibold text-secondary-strong">
              --ease-out
            </code>
            <p className="mt-1 text-small text-foreground">
              cubic-bezier({MOTION_EASE_OUT.join(", ")})
            </p>
          </div>
        </section>

        <div className="border-t border-muted pt-10">
          <Phase1Showcase listings={listings} />
        </div>
      </div>
    </main>
    </div>
  );
}
