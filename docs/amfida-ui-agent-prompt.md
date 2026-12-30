# Amfida frontend: agent prompt

**How to use:** save this as `docs/ui-spec.md` in your repo. Tell your agent: *"Read docs/ui-spec.md and do Phase 0 only."* Review, commit, then ask for the next phase.

---

## Role and goal

You are a senior frontend engineer. Build the UI for **Amfida**, a web platform where university students find off-campus hostels from verified agents and pay inspection fees that are held until the student confirms the listing was honest.

Tagline: **Find. Trust. Move in.**
Personality: trustworthy, clean, modern, approachable. Never corporate-stiff or playful.
Users are mostly students on phones, often on slow networks. Design mobile first.

## Stack

- Next.js (latest stable, App Router), TypeScript in strict mode, inside `frontend/`
- Tailwind CSS v4, configured in CSS with `@theme`
- Motion: `npm install motion`, import from `motion/react`
- `next/font/google` for fonts, `lucide-react` for icons
- React Hook Form and Zod for forms

Check the current official docs for installed versions before writing setup code. Ask before adding any other dependency.

## Scope

UI only, with mock data. No backend, real authentication, payments or uploads. I will connect the FastAPI backend myself.

Out of scope: chat, ratings, landlord dashboard, rent payments, subscriptions, dark mode.

## Design tokens

Define everything in `app/globals.css`. **That file is the only place a hex value may appear.**

Remove Tailwind's default palette with `--color-*: initial;` so off-brand classes cannot be used.

| Token | Value | Use |
|---|---|---|
| `--color-primary` | #0A4D8C | Logo, headings, primary buttons, links |
| `--color-on-primary` | #FFFFFF | Text on primary |
| `--color-secondary` | #00A8A8 | Secondary fills, live indicators, maps |
| `--color-on-secondary` | #1A1A1A | Text on secondary |
| `--color-secondary-strong` | #006D6D | Teal text and icons on light surfaces |
| `--color-accent` | #FF6B4A | Sparing CTAs such as "Book inspection", vacancy alerts |
| `--color-on-accent` | #1A1A1A | Text on accent |
| `--color-background` | #F8F6F2 | Page background |
| `--color-surface` | #FFFFFF | Cards, inputs |
| `--color-muted` | #E8EEF2 | Muted panels, dividers |
| `--color-foreground` | #1A1A1A | Body text |
| `--color-foreground-muted` | #52606B | Supporting text |
| `--color-border` | #75818C | Input and control borders |
| `--color-success` | #1B6B3A | Released, approved, verified |
| `--color-warning` | #7A4D00 | Pending, held |
| `--color-danger` | #B3261E | Errors, disputed, rejected |
| `--color-on-danger` | #FFFFFF | Text on danger |

Also define tokens for:
- **Fonts:** `--font-heading` (Montserrat 600, 700) and `--font-body` (Inter 400, 500, 600). Load with `next/font` and map them with `@theme inline`.
- **Type scale:** display, h1, h2, h3, body, small, caption, each with line height.
- **Radius:** control, card, pill.
- **Shadow:** one only, `--shadow-overlay`, for menus and dialogs.
- **Container width, and motion durations and easing.** Mirror the motion values in `lib/motion.ts`, since Motion needs them in JavaScript.

Use Tailwind's default spacing scale.

## Visual rules

- No gradients, glassmorphism, glows or decorative blobs.
- Cards are flat: surface color and a light border, no shadow.
- No hex, `rgb()`, arbitrary color classes such as `bg-[...]`, or inline color styles in components.
- WCAG AA contrast. Never put white text on teal or coral, or teal text on light backgrounds.
- At most one accent button per view.
- Never show status by color alone: always include a text label.
- No emoji icons, fake statistics, invented testimonials or lorem ipsum.

## Motion rules

Motion only to explain a change: dialog or menu open and close, toast, filter panel, list item added or removed, booking status change.

- 150 to 250ms, ease-out, opacity and small movement only
- No parallax, scroll reveals, looping, bouncing or page-load choreography
- Wrap the app in `<MotionConfig reducedMotion="user">`
- Use plain CSS transitions for hover and focus
- Keep Motion inside small client components

## Architecture

- Server Components by default; `"use client"` only where interaction needs it
- Route groups for public, student, agent and admin, each with its own layout
- `components/ui` for primitives, `components/features` for domain pieces
- `lib/types.ts` for types, `lib/mock-data.ts` for data
- `lib/api/` holds async functions such as `getListings()` that return mock data now. **Pages never import mock data directly.**
- Money is stored as integer kobo and formatted as naira by one helper
- Field names use `snake_case` to match FastAPI

## Pages

| Route | Contents |
|---|---|
| `/` | Headline, search box, how it works, a few verified listings |
| `/listings` | Cards with filters for area, price and campus distance |
| `/listings/[id]` | Photos, video, rent and fee breakdown, distance, amenities, house rules, agent badge, "Book inspection" |
| `/register` | Choose student or agent. Both: full name, email, phone, password. Student: university. Agent: areas covered, agency name (optional) |
| `/login` | Email and password |
| `/bookings` | Student's bookings with status |
| `/bookings/[id]` | Status timeline and the one main action for the status |
| `/agent` | Listings with approval status, verification banner |
| `/agent/verification` | Document upload UI and verification status |
| `/agent/listings/new` | Photos, video, rent, fees, location, campus distance, amenities, house rules |
| `/agent/bookings` | Accept or decline requests |
| `/admin/agents` | Approve or reject agents |
| `/admin/listings` | Approve or reject listings |
| `/admin/disputes` | Review evidence, release or refund |

### Business rules

- Booking status: `requested`, `accepted`, `declined`, `held`, `disputed`, `released`, `refunded`
- Student actions: `requested` waits; `accepted` pays; `held` confirms or disputes; `disputed` is under review; `released` and `refunded` show the outcome; `declined` links to other listings
- Agent verification: `unverified`, `pending`, `verified`, `rejected`
- Listing status: `draft`, `pending`, `approved`, `rejected`
- Only `verified` agents can submit listings or receive payments
- Only `approved` listings are public
- Confirm, release, refund and reject need a confirmation dialog
- Rejecting and disputing need a written reason

## Quality bar for every page

- Works from 360px wide with no horizontal scroll
- Loading, empty, error and success states
- Semantic HTML, labelled inputs, visible focus, keyboard usable, 44px touch targets
- Inline validation messages that say how to fix the problem
- `next/image` with sizes and alt text
- Page titles and metadata

Include a development-only way to preview each role and booking status.

## Phases

Stop after each phase, report what you built and any assumptions, and wait for approval.

0. Setup, tokens, and a `/styleguide` page showing colors and type
1. Shared components: button, input, select, card, badge, dialog, toast, navbar, listing card, states
2. `/`, `/listings`, `/listings/[id]`
3. `/bookings`, `/bookings/[id]`
4. `/register`, `/login`
5. The four agent pages
6. The three admin pages

## Definition of done for each phase

- `npm run lint`, type check and `npm run build` pass
- A search finds no hex values outside `app/globals.css`
- Pages checked at 360px, 768px and 1280px
- No `any`, unused code or console errors

If something is unclear or conflicts with this document, ask. Do not invent features.
