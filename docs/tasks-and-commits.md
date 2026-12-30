# Amfida Frontend — Task IDs & Commit Plan

A complete breakdown of everything currently in `frontend/`, grouped into small, logical task IDs (`AMF-00` through `AMF-20`) so you can track them in Notion and stage/commit them one group at a time in VS Code Source Control.

> **Important note on commit order:** Because all 6 phases currently exist in your working tree together, a few shared files (`src/app/layout.tsx`, `src/lib/types.ts`, `src/lib/mock-data.ts`, `src/app/styleguide/page.tsx`) already contain their final Phase 0–6 state. If you want each commit to compile cleanly on its own before pushing, stage **foundation tasks (`AMF-01`, `AMF-02`, `AMF-05`–`AMF-08`) before `AMF-03` and `AMF-04`**.

---

## Summary Table (Copy into Notion)

| Task ID | Phase | Title | Status | Suggested Commit Message |
|---|---|---|---|---|
| `AMF-00` | Existing | Uncommitted project assets & docs (review separately) | Optional | `AMF-00: add Dockerfile, UI spec, and brand logo assets` |
| `AMF-01` | Phase 0 | Install frontend stack dependencies | Done | `AMF-01: install motion, lucide-react, rhf, zod, and resolvers` |
| `AMF-02` | Phase 0 | Design tokens & base CSS rules | Done | `AMF-02: configure Tailwind v4 Amfida design tokens` |
| `AMF-03` | Phase 0 | Fonts, motion config & root layout | Done | `AMF-03: configure Montserrat/Inter fonts and app providers` |
| `AMF-04` | Phase 0–1 | Styleguide & interactive component showcase | Done | `AMF-04: add /styleguide route and Phase 1 component showcase` |
| `AMF-05` | Phase 1 | Domain types, format helpers, mock data & API layer | Done | `AMF-05: add types, kobo formatter, mock data, and api modules` |
| `AMF-06` | Phase 1 | Local placeholder hostel illustrations | Done | `AMF-06: add placeholder hostel images for local next/image` |
| `AMF-07` | Phase 1 | Core UI primitives (`components/ui`) | Done | `AMF-07: add reusable button, form, card, badge, overlay, and state primitives` |
| `AMF-08` | Phase 1 | Shared domain components (navbar, footer, badges, listing card, dev role switcher) | Done | `AMF-08: add navbar, footer, status badges, listing card, and dev switcher` |
| `AMF-09` | Phase 2 | Public layout & landing page (`/`) | Done | `AMF-09: add public layout and home page with hostel search` |
| `AMF-10` | Phase 2 | Listings browse & URL-synced filters (`/listings`) | Done | `AMF-10: add /listings page with area, price, and distance filters` |
| `AMF-11` | Phase 2 | Listing detail & inspection booking modal (`/listings/[id]`) | Done | `AMF-11: add /listings/[id] gallery, fee breakdown, and book dialog` |
| `AMF-12` | Phase 3 | Student layout & bookings list (`/bookings`) | Done | `AMF-12: add student layout and filterable /bookings list` |
| `AMF-13` | Phase 3 | Booking detail timeline & actions (`/bookings/[id]`) | Done | `AMF-13: add /bookings/[id] timeline, escrow actions, and dispute modal` |
| `AMF-14` | Phase 4 | Auth validation schemas, `/login`, and `/register` | Done | `AMF-14: add Zod auth schemas, /login, and role-based /register` |
| `AMF-15` | Phase 5 | Agent layout, dashboard & verification (`/agent`, `/agent/verification`) | Done | `AMF-15: add agent layout, dashboard banner, and verification UI` |
| `AMF-16` | Phase 5 | Agent new listing form (`/agent/listings/new`) | Done | `AMF-16: add validated /agent/listings/new form with media pickers` |
| `AMF-17` | Phase 5 | Agent inspection requests (`/agent/bookings`) | Done | `AMF-17: add /agent/bookings accept and decline workflows` |
| `AMF-18` | Phase 6 | Admin layout & agent verification queue (`/admin/agents`) | Done | `AMF-18: add admin layout and /admin/agents review queue` |
| `AMF-19` | Phase 6 | Admin listing review queue (`/admin/listings`) | Done | `AMF-19: add /admin/listings approval and rejection queue` |
| `AMF-20` | Phase 6 | Admin dispute resolution (`/admin/disputes`) | Done | `AMF-20: add /admin/disputes evidence review and release/refund actions` |

---

## Detailed Task Breakdown & Files to Stage

### `AMF-00` — Pre-existing untracked files (decide whether to commit)
These were already in the folder before Phase 0 started. Stage them only if you want them tracked in this repo:
- `Dockerfile`
- `amfida-ui-agent-prompt.md`
- `public/logo-w.png`
- `public/primary-logo.png`

---

### `AMF-01` — Install frontend stack dependencies
- **What was done:** Installed `motion`, `lucide-react`, `react-hook-form`, `zod`, and `@hookform/resolvers` (`7.1.0`, verified compatible with `zod@4.6.7` and `react-hook-form@7.94.0`).
- **Files:**
  - `package.json`
  - `package-lock.json`

---

### `AMF-02` — Design tokens & base CSS rules
- **What was done:** Cleared Tailwind's default color palette (`--color-*: initial;`), default text sizes, and default shadows. Defined all 17 Amfida color tokens (sole file allowed to contain hex values), custom type scale (`display`, `h1`, `h2`, `h3`, `body`, `small`, `caption` with line heights), radii (`control`, `card`, `pill`), single overlay shadow (`--shadow-overlay`), container width (`--container-page`), motion durations/easing, and `@theme inline` font mappings. Added base styles and focus-visible outlines.
- **Files:**
  - `src/app/globals.css`

---

### `AMF-03` — Fonts, motion config & root layout
- **What was done:** Configured mirrored JS motion timing constants (`150ms`, `200ms`, `250ms`, ease-out), wrapped the app in `<MotionConfig reducedMotion="user">`, loaded `Montserrat` (600, 700) and `Inter` (400, 500, 600) via `next/font/google`, configured metadata, mounted `ToastProvider`, and added the dev-only `DevRoleSwitcher`.
- **Files:**
  - `src/lib/motion.ts`
  - `src/components/providers/motion-provider.tsx`
  - `src/app/layout.tsx`

---

### `AMF-04` — Styleguide & interactive component showcase
- **What was done:** Built `/styleguide` displaying all brand/neutral/semantic tokens (no hex strings outside `globals.css`), approved WCAG AA contrast pairings, typography scale, radii, overlay shadow vs. flat card, container width, and motion tokens. Added an interactive Phase 1 showcase for testing buttons, inputs, selects, status badges, dialogs, toasts, listing cards, and feedback states.
- **Files:**
  - `src/app/styleguide/page.tsx`
  - `src/components/features/phase1-showcase.tsx`

---

### `AMF-05` — Domain types, format helpers, mock data & API layer
- **What was done:**
  - Defined `snake_case` TypeScript types matching FastAPI (`UserRole`, `AgentVerificationStatus`, `ListingStatus`, `BookingStatus`, `AgentSummary`, `AgentProfile`, `Listing`, `Booking`, `BookingWithDetails`, `DisputeCase`).
  - Added single integer-kobo to naira currency helper (`formatKoboToNaira`), `formatDistance`, deterministic UTC `formatDate`, and zero-dependency `cn()`.
  - Added realistic Nigerian university hostel mock data covering all listing, agent, booking, and dispute statuses.
  - Created async API wrapper modules under `src/lib/api/` so pages never import `mock-data.ts` directly.
- **Files:**
  - `src/lib/types.ts`
  - `src/lib/format.ts`
  - `src/lib/mock-data.ts`
  - `src/lib/api/listings.ts`
  - `src/lib/api/bookings.ts`
  - `src/lib/api/agent.ts`
  - `src/lib/api/admin.ts`

---

### `AMF-06` — Local placeholder hostel illustrations
- **What was done:** Generated 3 flat geometric placeholder PNGs using the Amfida palette so `next/image` renders local assets cleanly with zero external network dependencies.
- **Files:**
  - `public/images/hostel-main-gate.png`
  - `public/images/hostel-academic-area.png`
  - `public/images/hostel-studio-interior.png`

---

### `AMF-07` — Core UI primitives (`components/ui`)
- **What was done:** Built accessible, mobile-first primitives using Amfida tokens, 44px minimum touch targets, flat surfaces, and no looping animations:
  - `Button` / `buttonClasses()` (variants including single-per-view `accent`)
  - `Input`, `Select`, and `Textarea` (labelled, hints, inline `role="alert"` errors)
  - `Card` family (flat, border only, no shadow)
  - `Badge` (supports icon + text label)
  - `Dialog` (`shadow-overlay`, Escape/backdrop dismiss, focus return, body scroll lock, Motion transitions)
  - `ToastProvider` + `useToast()` (`aria-live`, auto/manual dismiss, `shadow-overlay`)
  - `LoadingState`, `EmptyState`, `ErrorState`, and `SuccessState`
- **Files:**
  - `src/components/ui/button.tsx`
  - `src/components/ui/input.tsx`
  - `src/components/ui/select.tsx`
  - `src/components/ui/textarea.tsx`
  - `src/components/ui/card.tsx`
  - `src/components/ui/badge.tsx`
  - `src/components/ui/dialog.tsx`
  - `src/components/ui/toast.tsx`
  - `src/components/ui/states.tsx`

---

### `AMF-08` — Shared domain components
- **What was done:** Created domain-specific reusable components:
  - `BookingStatusBadge`, `AgentStatusBadge`, and `ListingStatusBadge` (never color alone)
  - Responsive `Navbar` with animated mobile menu, `aria-current`, optional `roleLabel`, and `cta={null}` support
  - `Footer` with brand link and navigation
  - `ListingCard` with `next/image` (`fill`, `sizes`, `alt`), verified badge, distance, and kobo-formatted rent/fee
  - `DevRoleSwitcher` (rendered only in development mode)
- **Files:**
  - `src/components/features/status-badge.tsx`
  - `src/components/features/navbar.tsx`
  - `src/components/features/footer.tsx`
  - `src/components/features/listing-card.tsx`
  - `src/components/features/dev-role-switcher.tsx`

---

### `AMF-09` — Public layout & home page (`/`)
- **What was done:** Added the `(public)` route group layout, replaced the initial root `src/app/page.tsx` with `src/app/(public)/page.tsx`, and built the home page with the "Find. Trust. Move in." headline, keyword/area search form navigating to `/listings`, 3-step How it works section, and featured approved listings.
- **Files:**
  - `src/app/(public)/layout.tsx`
  - `src/app/(public)/page.tsx`
  - `src/app/page.tsx` *(deleted)*
  - `src/components/features/home-search-form.tsx`

---

### `AMF-10` — Listings browse & URL-synced filters (`/listings`)
- **What was done:** Built `/listings` showing only `approved` listings with URL-synced filtering by keyword, area, maximum annual rent, and campus walking distance, collapsible animated mobile filter panel, empty state, and route-level loading/error boundaries.
- **Files:**
  - `src/components/features/listings-browser.tsx`
  - `src/app/(public)/listings/page.tsx`
  - `src/app/(public)/listings/loading.tsx`
  - `src/app/(public)/listings/error.tsx`

---

### `AMF-11` — Listing detail & inspection booking modal (`/listings/[id]`)
- **What was done:** Built `/listings/[id]` with static param generation for approved listings only, interactive photo gallery switcher, walkthrough video section (available vs. not uploaded), full rent and fee breakdown, distance/amenities/house rules, verified agent card, single `accent` "Book inspection" CTA with date-validated request modal (gated if agent is not verified), and loading/error/not-found states.
- **Files:**
  - `src/components/features/listing-gallery.tsx`
  - `src/components/features/book-inspection-action.tsx`
  - `src/app/(public)/listings/[id]/page.tsx`
  - `src/app/(public)/listings/[id]/loading.tsx`
  - `src/app/(public)/listings/[id]/error.tsx`
  - `src/app/(public)/listings/[id]/not-found.tsx`

---

### `AMF-12` — Student layout & bookings list (`/bookings`)
- **What was done:** Added the `(student)` route group layout and `/bookings` page listing all student inspection bookings with status badges, status filter dropdown, deterministic dates, kobo-formatted inspection fees, empty state, and loading/error boundaries.
- **Files:**
  - `src/app/(student)/layout.tsx`
  - `src/components/features/bookings-list.tsx`
  - `src/app/(student)/bookings/page.tsx`
  - `src/app/(student)/bookings/loading.tsx`
  - `src/app/(student)/bookings/error.tsx`

---

### `AMF-13` — Booking detail timeline & actions (`/bookings/[id]`)
- **What was done:** Built `/bookings/[id]` (prerendering all 7 statuses) with an adaptive status timeline, animated status transitions, and the one main action panel per status (wait on `requested`, pay into hold on `accepted`, confirm dialog or written-reason dispute dialog on `held`, review notice on `disputed`, outcomes on `released`/`refunded`, browse-listings CTA on `declined`), plus a dev-only status preview switcher.
- **Files:**
  - `src/components/features/booking-detail-view.tsx`
  - `src/app/(student)/bookings/[id]/page.tsx`
  - `src/app/(student)/bookings/[id]/loading.tsx`
  - `src/app/(student)/bookings/[id]/error.tsx`
  - `src/app/(student)/bookings/[id]/not-found.tsx`

---

### `AMF-14` — Auth validation schemas, `/login`, and `/register`
- **What was done:** Added Zod validation schemas (`loginSchema`, `studentRegisterSchema`, `agentRegisterSchema`, `registerSchema`) with inferred TypeScript form types using `zodResolver` (no custom resolver). Built `/login` and role-based `/register` (student vs. agent fields with smooth role switching, inline actionable validation messages, and preview success states).
- **Files:**
  - `src/lib/validations/auth.ts`
  - `src/components/features/login-form.tsx`
  - `src/components/features/register-form.tsx`
  - `src/app/(public)/login/page.tsx`
  - `src/app/(public)/register/page.tsx`

---

### `AMF-15` — Agent layout, dashboard & verification (`/agent`, `/agent/verification`)
- **What was done:** Added the `(agent)` route group layout, verification status banner (with dev-only status switcher), `/agent` dashboard listing all approval statuses (`draft`, `pending`, `approved`, `rejected`) and gating new listings for unverified agents, and `/agent/verification` local document upload UI.
- **Files:**
  - `src/app/(agent)/layout.tsx`
  - `src/components/features/agent-verification-banner.tsx`
  - `src/components/features/agent-dashboard-view.tsx`
  - `src/components/features/agent-verification-view.tsx`
  - `src/app/(agent)/agent/page.tsx`
  - `src/app/(agent)/agent/loading.tsx`
  - `src/app/(agent)/agent/error.tsx`
  - `src/app/(agent)/agent/verification/page.tsx`
  - `src/app/(agent)/agent/verification/loading.tsx`
  - `src/app/(agent)/agent/verification/error.tsx`

---

### `AMF-16` — Agent new listing form (`/agent/listings/new`)
- **What was done:** Added `newListingSchema` with inferred form types using `zodResolver`, gated page access for unverified agents, added local photo/video pickers, location and walking distance inputs, naira rent/fee inputs with live kobo-formatted move-in preview, amenities, house rules, and Save as draft / Submit for review preview actions.
- **Files:**
  - `src/lib/validations/listing.ts`
  - `src/components/features/new-listing-form.tsx`
  - `src/app/(agent)/agent/listings/new/page.tsx`
  - `src/app/(agent)/agent/listings/new/loading.tsx`
  - `src/app/(agent)/agent/listings/new/error.tsx`

---

### `AMF-17` — Agent inspection requests (`/agent/bookings`)
- **What was done:** Built `/agent/bookings` with status filtering, student notes, **Accept** confirmation dialog (`requested` → `accepted`), and **Decline** dialog requiring a written reason ≥ 10 characters (`requested` → `declined`).
- **Files:**
  - `src/components/features/agent-bookings-view.tsx`
  - `src/app/(agent)/agent/bookings/page.tsx`
  - `src/app/(agent)/agent/bookings/loading.tsx`
  - `src/app/(agent)/agent/bookings/error.tsx`

---

### `AMF-18` — Admin layout & agent verification queue (`/admin/agents`)
- **What was done:** Added the `(admin)` route group layout (with no public signup CTA) and `/admin/agents` queue with verification status filter, contact/area/document previews, **Approve** confirmation dialog (`pending` → `verified`), and **Reject** dialog requiring a written reason ≥ 10 characters.
- **Files:**
  - `src/app/(admin)/layout.tsx`
  - `src/components/features/admin-agents-view.tsx`
  - `src/app/(admin)/admin/agents/page.tsx`
  - `src/app/(admin)/admin/agents/loading.tsx`
  - `src/app/(admin)/admin/agents/error.tsx`

---

### `AMF-19` — Admin listing review queue (`/admin/listings`)
- **What was done:** Built `/admin/listings` with listing status filter, agent verification badge, **Approve** confirmation dialog (blocked if agent is not yet `verified`), and **Reject** dialog requiring a written reason ≥ 10 characters.
- **Files:**
  - `src/components/features/admin-listings-view.tsx`
  - `src/app/(admin)/admin/listings/page.tsx`
  - `src/app/(admin)/admin/listings/loading.tsx`
  - `src/app/(admin)/admin/listings/error.tsx`

---

### `AMF-20` — Admin dispute resolution (`/admin/disputes`)
- **What was done:** Built `/admin/disputes` with outcome filter, student dispute report, submitted evidence list, and **Release fee to agent** / **Refund fee to student** confirmation dialogs with optional resolution notes.
- **Files:**
  - `src/components/features/admin-disputes-view.tsx`
  - `src/app/(admin)/admin/disputes/page.tsx`
  - `src/app/(admin)/admin/disputes/loading.tsx`
  - `src/app/(admin)/admin/disputes/error.tsx`
