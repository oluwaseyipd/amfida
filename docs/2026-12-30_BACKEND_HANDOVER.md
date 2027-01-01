# Amfida Frontend → Backend Handover

**Date:** 2026-12-30  
**Frontend branch:** `main`  
**Frontend status:** Mocked UI prototype with no live backend integration  
**Backend status at handover:** FastAPI scaffold only; `GET /` returns the sample `posts` list

## 1. Executive summary

The frontend currently contains a complete, responsive Next.js UI prototype for the Amfida marketplace:

- Public landing page and hostel browsing
- Listing detail and inspection request preview
- Student booking list/detail with escrow-style status timeline
- Student/agent login and registration previews
- Agent dashboard, verification, listing creation, and inspection request queues
- Admin agent verification, listing review, and dispute resolution queues
- Loading, error, not-found, empty, success, toast, dialog, and status states
- Local mock data covering all current domain statuses

The frontend is not yet connected to FastAPI. All data reads come through async wrapper modules in `frontend/src/lib/api/`, and those wrappers currently return local mock data. Authentication, registration, media uploads, listing submission, booking creation, booking transitions, verification decisions, listing decisions, and dispute resolutions are local UI previews only.

The current frontend production build and ESLint lint both pass.

## 2. Repository/current worktree status

Current `git status --short -- frontend` shows:

- 97 frontend files/directories are untracked
- 10 frontend files are tracked
- Most application source under `frontend/src/`, public assets, Dockerfile, README, and AGENTS.md are untracked

Tracked frontend files are limited mainly to the initial Next.js setup, root layout, motion provider/config, design tokens, package metadata, and TypeScript config. The frontend source files described in this handover are present and buildable, but they are not currently tracked in Git.

The docs task plan (`docs/tasks-and-commits.md`) labels the frontend tasks `AMF-00` through `AMF-20` as done. That plan reflects the intended completed UI work, but it does not change the actual Git tracking state above.

Before backend integration work is committed, the frontend source should be staged/tracked intentionally so that the backend developer does not accidentally depend on an untracked-only workspace.

## 3. Verified frontend validation

Run from `frontend/`:

- `npm run build` — passed
- `npm run lint` — passed
- Next.js 16.5.3 production build completed successfully
- TypeScript completed successfully
- Static page generation completed successfully

Generated route table includes:

- `/`
- `/listings`
- `/listings/[id]`
- `/login`
- `/register`
- `/bookings`
- `/bookings/[id]`
- `/agent`
- `/agent/verification`
- `/agent/listings/new`
- `/agent/bookings`
- `/admin/agents`
- `/admin/listings`
- `/admin/disputes`
- `/styleguide`

The build currently prerenders mock-backed pages statically or with partial prerendering. Live backend integration may require changing cache/rendering behavior and authentication/session handling.

## 4. Current frontend architecture

### Framework

- Next.js 16.5.3 App Router
- React 19.3.1
- TypeScript 5
- Tailwind CSS 4.3.3
- Motion 15
- React Hook Form 7
- Zod 4
- Lucide React

### Data boundary

Frontend pages should import from `frontend/src/lib/api/*`, not directly from `mock-data.ts`.

Current API wrapper modules:

- `src/lib/api/listings.ts`
- `src/lib/api/bookings.ts`
- `src/lib/api/agent.ts`
- `src/lib/api/admin.ts`

These wrappers currently contain async functions that return local mock data. The frontend has no `fetch()`/Axios HTTP client and no `NEXT_PUBLIC_*` API URL configuration.

The domain types in `src/lib/types.ts` are intentionally snake_case to align with FastAPI/Pydantic-style JSON:

- `AgentSummary`
- `AgentProfile`
- `Listing`
- `Booking`
- `BookingWithDetails`
- `DisputeCase`

Money is represented as integer kobo:

- `rent_kobo`
- `caution_fee_kobo`
- `agency_fee_kobo`
- `inspection_fee_kobo`

The new-listing form currently accepts whole naira values and converts them to kobo using `naira * 100`.

## 5. Current frontend behavior and backend dependencies

### Public browsing

Routes:

- `/`
- `/listings`
- `/listings/[id]`

Current behavior:

- Approved listings only are public
- Keyword, area, maximum annual rent, and maximum walking distance filters
- Area options derived from approved listings
- Listing detail includes gallery, amenities, house rules, fee breakdown, agent card, and inspection CTA
- Listing detail is generated for approved mock listing IDs only
- Video is a sample placeholder; no real video storage currently exists

Backend required:

- Public approved-listing list/search
- Public approved-listing detail
- Approved area list or search facets
- Agent summary embedded in listing response
- Cover/gallery/video URLs usable by Next.js
- Filtering by keyword/area/rent/distance

### Authentication and registration

Routes:

- `/login`
- `/register`

Current behavior:

- Zod validation for email/password and role-specific registration fields
- Login submission shows a local success preview
- Registration shows a local success preview
- Agent registration directs the user to verification
- Student registration directs the user to listings
- No session cookie, JWT, refresh flow, current-user endpoint, or role guard exists

Backend required:

- Register student or agent (one endpoint, `role` field)
- Login
- Logout
- Current-user/session endpoint
- Password reset/change if intended
- Role-aware authorization
- Agent verification status on current user/profile

The frontend currently has no auth context/provider. Route layouts are visual only and do not protect routes. Backend integration must add real route authorization and/or server-side session checks.

### Student bookings

Routes:

- `/bookings`
- `/bookings/[id]`

Current behavior:

- Student booking list reads all mock bookings
- Booking detail attaches its listing
- Status timeline covers:
  - `requested`
  - `accepted`
  - `declined`
  - `held`
  - `disputed`
  - `released`
  - `refunded`
- UI actions are local previews:
  - accepted → hold payment preview
  - held → confirm inspection or open dispute
  - disputed → review status
  - released/refunded → outcome notice
- Dispute form requires a written reason
- Dev-only status switcher previews statuses

Backend required:

- Current student bookings list
- Booking detail by ID, with listing details
- Create inspection request
- Paystack payment initialization, server-side verification and webhook (see section 8)
- Confirm inspection
- Open dispute with evidence
- Authorization so students only access their own bookings
- Server-authoritative status transitions and timestamps

The frontend currently treats `student_id` as mock `student-01`, with no current-user identity.

### Agent dashboard and verification

Routes:

- `/agent`
- `/agent/verification`
- `/agent/listings/new`
- `/agent/bookings`

Current behavior:

- Agent profile is mock `agent-01`
- Dashboard shows all mock listings belonging to the profile
- Verification banner reflects `unverified`, `pending`, `verified`, or `rejected`
- New listing page is gated in UI to verified agents
- Verification page stores local file names only
- New listing form validates fields and media selection
- Submit for review requires at least one selected photo
- Save as draft does not require a photo
- Listing submit/draft actions show local success previews
- Agent booking queue can accept or decline a requested booking
- Accept/decline actions update local UI state only
- Decline requires a reason of at least 10 characters

Backend required:

- Current agent profile
- Agent verification status and rejection reason
- Document upload/list/delete
- Submit verification
- Agent listing list
- Create listing draft
- Submit listing for review
- Update listing draft
- Upload/delete listing photos and optional video
- Current agent inspection requests
- Accept booking
- Decline booking with reason
- Authorization so agents only access their own resources

The new-listing form currently sends no API payload. The backend contract should accept the form fields and split comma/newline values into arrays.

### Admin review queues

Routes:

- `/admin/agents`
- `/admin/listings`
- `/admin/disputes`

Current behavior:

- Admin agent queue lists mock agent profiles
- Agent approve/reject actions update local UI state
- Reject requires a reason of at least 10 characters
- Admin listing queue lists all mock listings
- Approve is blocked in UI if the listing agent is not verified
- Listing reject requires a reason of at least 10 characters
- Admin dispute queue lists mock disputes
- Release/refund actions update local UI state
- Resolution note is optional
- No admin role guard exists

Backend required:

- Admin-only agent queue
- Approve/reject agent verification
- Admin-only listing queue
- Approve/reject listing
- Admin-only dispute queue
- Release fee to agent
- Refund fee to student
- Resolution note/evidence snapshot
- Server-side authorization and immutable audit history

## 6. Suggested backend endpoint groups

These are suggested contracts, not a requirement to preserve exact URL names. The frontend should be adapted to the final FastAPI routes.

### Auth/users

- `POST /auth/register` — `role` is `student` or `agent`; reject `admin`; validate the fields required for that role
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`
- `GET /users/me`

### Public listings

- `GET /listings` — approved listings, with search/filter query params
- `GET /listings/{id}` — approved listing detail
- `GET /listings/areas` — approved listing areas/facets

Suggested query params:

- `q`
- `area`
- `max_rent_kobo`
- `max_distance_minutes`

### Student

- `GET /students/me/bookings`
- `GET /students/me/bookings/{id}`
- `POST /bookings`
- `POST /bookings/{id}/payments/initialize` — owner only, `accepted` bookings only; returns the Paystack checkout URL
- `GET /payments/{reference}/verify` — owner only; the server checks the result with Paystack
- `POST /webhooks/paystack` — called by Paystack
- `POST /bookings/{id}/confirm`
- `POST /bookings/{id}/disputes`

### Agent

- `GET /agents/me`
- `GET /agents/me/listings`
- `POST /agents/me/listings`
- `PATCH /agents/me/listings/{id}`
- `POST /agents/me/listings/{id}/submit`
- `GET /agents/me/bookings`
- `POST /bookings/{id}/accept`
- `POST /bookings/{id}/decline`
- `POST /agents/me/verification`
- `POST /agents/me/verification/documents`

### Admin

- `GET /admin/agents`
- `POST /admin/agents/{id}/approve`
- `POST /admin/agents/{id}/reject`
- `GET /admin/listings`
- `POST /admin/listings/{id}/approve`
- `POST /admin/listings/{id}/reject`
- `GET /admin/disputes`
- `POST /admin/disputes/{id}/release`
- `POST /admin/disputes/{id}/refund`

## 7. Suggested request/response shapes

The frontend domain types are a good starting point.

### Listing create/update payload

```json
{
  "title": "Self-contained studio near Main Gate",
  "description": "Tiled room with borehole water...",
  "university": "University of Lagos",
  "area": "Main Gate",
  "address": "14 University Road, Akoka",
  "distance_minutes": 8,
  "rent_kobo": 35000000,
  "caution_fee_kobo": 3000000,
  "agency_fee_kobo": 3500000,
  "inspection_fee_kobo": 500000,
  "amenities": ["Borehole water", "Prepaid meter"],
  "house_rules": ["No smoking indoors"],
  "status": "draft"
}
```

The form currently stores:

- `amenities` as comma-separated text
- `house_rules` as comma/newline-separated text
- whole naira inputs
- local file names only for photos/video

Backend should normalize the final API payload into arrays and integer kobo.

### Payment initialize

The request body is empty. The server takes the amount from the booking and the email from the authenticated user, creates a unique reference and stores a payment record as `pending`.

```json
{
  "authorization_url": "https://checkout.paystack.com/...",
  "reference": "..."
}
```

### Booking create payload

```json
{
  "listing_id": "listing-01",
  "requested_date": "2027-01-04",
  "note": "Available after 2:00 PM"
}
```

Backend should derive:

- `student_id` from authenticated user
- `agent_id` from listing
- `inspection_fee_kobo` from listing at request time
- initial status `requested`

### Accept/decline payload

Accept can be an empty JSON body or `{}`.

Decline:

```json
{
  "reason": "Room was already reserved before your requested date."
}
```

### Agent verification reject

```json
{
  "reason": "Submitted ID photo was cropped around the expiration date."
}
```

### Listing reject

```json
{
  "reason": "Add clear bathroom photos and confirm the water supply arrangement."
}
```

### Dispute resolution

```json
{
  "resolution_note": "Admin confirmed the unit shown did not match the approved photos."
}
```

## 8. Status-transition rules to implement server-side

The frontend currently assumes these status flows:

### Booking

```text
requested -> accepted -> held -> released
                         -> disputed -> released/refunded
requested -> declined
```

The frontend also previews:

- `held -> disputed`
- `disputed -> released`
- `disputed -> refunded`

Backend must enforce which user/role can perform each transition. The frontend UI is not authorization.

### Agent verification

```text
unverified -> pending -> verified
                       -> rejected
rejected -> pending (re-submit)
```

### Listing

```text
draft -> pending -> approved
                 -> rejected
rejected -> draft/pending (edit and re-submit)
```

Only verified agents should be able to submit listings. The current frontend gates this visually, but backend authorization must enforce it.

### Payment rules (Paystack test mode)

The browser never declares a payment successful. A booking moves from `accepted` to `held` only when the server has confirmed the payment.

- Verify with Paystack's Verify Transaction API from the server
- Check that the status is `success`, and that the reference, amount (kobo) and currency (`NGN`) match the stored payment record
- On the webhook, validate the `x-paystack-signature` header (HMAC SHA512 of the raw body, using the secret key) before trusting anything, then run the same checks
- Make processing idempotent: the verify call and repeated webhooks must change the booking only once
- Keep the Paystack secret key in backend environment variables only
- The webhook is authenticated by its signature, so exempt it from cookie auth and CSRF
- `held` is a status in this application; it is not a legal escrow arrangement

Check these details against the current Paystack documentation when implementing.

### Deadline for silent students

- The student has 48 hours from the end of the inspection date (Africa/Lagos) to confirm or dispute
- If they do neither, set `needs_review_at` on the booking and show it in an admin review queue
- Money is never released or refunded automatically; an admin decides, with a required note, and the decision is audited
- The booking stays `held` until then, and the student may still confirm or dispute before the admin decides
- Show the deadline to the student on the booking page
- Add `GET /admin/bookings/overdue`, `POST /admin/bookings/{id}/release` and `POST /admin/bookings/{id}/refund`
- Frontend work needed: a deadline notice and an admin view for overdue bookings

## 9. Security/authorization requirements

Backend integration must include:

- HTTP-only secure session cookie or a documented bearer-token strategy
- CSRF protection if cookies are used
- Password hashing and login throttling/rate limiting
- Server-side role checks for student, agent, and admin
- Resource ownership checks
- Server-side status transition validation
- Server-side listing verification gate
- Signed/controlled upload URLs or server upload handling
- File type/size limits
- Virus/malware scanning for user uploads if deployment requires it
- Avoid trusting frontend-provided `agent_id`, `student_id`, status, fee, or role values
- Audit timestamps and actor IDs for verification/listing/dispute decisions

## 10. Frontend integration work after backend APIs exist

The frontend will not switch to live APIs automatically. These changes are still needed. Make each one alongside its backend feature, following the order in section 11:

1. Add an HTTP client/base URL configuration.
2. Replace mock wrapper implementations in `src/lib/api/*`.
3. Add auth/session provider and current-user state.
4. Add route guards for public/student/agent/admin areas.
5. Replace local login/register previews with real mutations.
6. Replace local listing submit/draft preview with real create/update/submit calls.
7. Add real media upload flow and URL persistence.
8. Replace agent accept/decline local state with mutations.
9. Replace student booking actions/dispute preview with mutations.
10. Replace admin approve/reject/release/refund previews with mutations.
11. Add API error mapping to existing `ErrorState`/toast patterns.
12. Add loading states for server mutations.
13. Re-evaluate Next.js cacheComponents/partial prerendering for live data.
14. Add tests for auth, authorization, status transitions, and API error states.

## 11. Recommended backend implementation order

Build one feature at a time, end to end. A step is done only when the endpoint is tested, the matching page uses it in place of mock data, and it works on the deployed site.

| Step | Backend | Connect in the frontend |
|---|---|---|
| 0 | **Setup (`AMF-22`):** remove the sample `posts` code and `storage.py`, add PostgreSQL, migrations, environment settings and `GET /health`, then deploy both apps | HTTP client, API base URL, a health check |
| 1 | Registration, login, logout, current user, roles, login rate limiting, CSRF if cookies are used | `/register`, `/login`, route guards |
| 2 | Agent verification, document upload, admin review (create the admin account directly) | `/agent/verification`, `/admin/agents` |
| 3 | Listing drafts, media upload, submission, admin approval | `/agent`, `/agent/listings/new`, `/admin/listings` |
| 4 | Public list, search and detail | `/`, `/listings`, `/listings/[id]` |
| 5 | Booking request, accept, decline | `/bookings`, `/agent/bookings` |
| 6 | Paystack initialize, verify, webhook | `/bookings/[id]` payment |
| 7 | Confirm, dispute, admin release and refund, deadline | `/bookings/[id]`, `/admin/disputes`, overdue view |
| 8 | End-to-end tests, error states, final checks | All pages |

Ownership checks, status-transition validation, audit timestamps and tests are part of every step, not a later pass.

In test mode, release and refund can be recorded as statuses; moving real money is out of scope for version one.

## 12. Current backend reality

`backend/app/main.py` currently contains:

- `FastAPI()` app
- `GET /` returning `{"Post": posts}`
- sample `posts` data imported from `storage.py`

There are no current Amfida domain models, database models, auth routes, listing routes, booking routes, verification routes, admin routes, or media storage endpoints.

The frontend handover should therefore be treated as the UI contract and behavior specification, not as evidence that the backend already supports these flows.
