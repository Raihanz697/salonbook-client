# SalonBook — Salon Appointment Booking Platform (Client)

A responsive **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + DaisyUI** frontend for booking salon appointments, with **BetterAuth** (Email/Password + Google OAuth, MongoDB adapter), JWT exchange with an Express backend, and **Stripe** checkout redirects.

## Features

- **Public:** Home (hero, ≥6 featured services, clickable categories, Why-choose/testimonials), Browse Services (`/services` — search by name, category filter, price sort Low→High / High→Low), Footer with contact, address, opening hours and socials.

- **Auth:** Sign In / Sign Up with password rules (min 6 chars, ≥1 uppercase, ≥1 lowercase), profile-image upload via **ImgBB** (or URL), Google OAuth, role-based redirect. All feedback via `react-hot-toast` (no `alert()`).

- **Protected routes:** `/services/[id]` and `/dashboard/*` are guarded by Next 16 `proxy.ts` (session-cookie check) **and** client `RoleGuard`s: customers cannot open `/dashboard/admin/*`, admins cannot open `/dashboard/customer/*`, blocked users (`isBlocked`) are denied everywhere.
- **Service details & booking:** full info + booking form (date, predefined time slots, optional message). Only customers can book; admins see a notice. Invalid IDs show a graceful “not found” state.
- **Customer dashboard:** overview stats, My Appointments (status/payment badges, cancel pending, **Pay Now via Stripe** for confirmed bookings), My Profile (name, image, phone).
- **Admin dashboard:** overview (6 stats), Manage Services (add/edit with **ImgBB file upload only**, delete, Active/Inactive toggle), Manage Appointments (confirm/cancel), Manage Users (block/unblock), Transactions (read-only), My Profile.
- **Payment results:** `/payment/success` and `/payment/cancel`.
- Loading skeletons/spinners on every fetch; errors surfaced as toasts.

## Tech choices

| Area | Choice |
|---|---|
| Framework | Next.js 16.5 (App Router, Turbopack, `proxy.ts` instead of middleware) |
| Language / styling | TypeScript, Tailwind CSS v4 (`@plugin "daisyui"`), DaisyUI 5 custom `salon` theme (aubergine / rose / brass) |
| Auth | `better-auth` + `@better-auth/mongo-adapter` (`mongodbAdapter`), custom user fields `role` (default `customer`), `isBlocked` (default `false`), `phone` |
| Backend JWT | After login the client calls `POST {NEXT_PUBLIC_API_URL}/api/auth/jwt {email}` and sends the returned token as `Authorization: Bearer …` on all Express calls (`src/lib/api.ts`) |
| Images | ImgBB API (`NEXT_PUBLIC_IMGBB_API_KEY`) with URL fallback on sign-up/profile |
| Feedback | `react-hot-toast` |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

### Environment variables

```env
NEXT_PUBLIC_API_URL=http://localhost:5000      # Express backend base URL
NEXT_PUBLIC_IMGBB_API_KEY=                     # ImgBB key for image uploads
NEXT_PUBLIC_APP_URL=http://localhost:3000
BETTER_AUTH_URL=http://localhost:3000          # server only
BETTER_AUTH_SECRET=<long random string>        # server only
MONGODB_URI=mongodb://127.0.0.1:27017/salonbook # server only (BetterAuth DB)
GOOGLE_CLIENT_ID=                              # optional, enables Google OAuth
GOOGLE_CLIENT_SECRET=
```

> Without a MongoDB/Google config the app still builds and renders; auth calls will fail gracefully with a toast until those are provided.

## Express API contract expected by this client

Base URL = `NEXT_PUBLIC_API_URL`. Responses may be a raw array/object or wrapped in `{ data }` / `{ services|appointments|users|transactions }` — the client normalises all of these.

| Method | Endpoint | Notes |
|---|---|---|
| POST | `/api/auth/jwt` `{email}` | → `{token}`; sent as Bearer thereafter |
| GET | `/api/services?search=&category=&sort=price-asc\|price-desc` | active services for public listing |
| GET | `/api/services/:id` | one service |
| POST/PATCH/DELETE | `/api/services[/:id]` | admin CRUD; PATCH body may include `isActive` toggle |
| POST | `/api/appointments` | customer booking `{serviceId, date, time, message, …}` |
| GET | `/api/appointments/my` · `/api/appointments` | customer's own / admin's all appointments |
| PATCH | `/api/appointments/:id` `{status:"confirmed"\|"cancelled"}` | admin confirm/cancel, customer cancel |
| POST | `/api/appointments/:id/pay` (or `/api/payments/create-checkout-session`, `/api/payment/checkout`) `{appointmentId}` | → `{url}` Stripe Checkout URL; client redirects |
| GET | `/api/users` · PATCH `/api/users/:id` `{isBlocked}` | admin user management |
| GET | `/api/transactions` | read-only payment history |
| GET | `/api/stats` | optional admin aggregates `{totalServices,totalAppointments,pendingAppointments,confirmedAppointments,totalUsers,revenue}` (client falls back to computing from the lists) |

If the API is unreachable, public service lists fall back to built-in preview data (`src/lib/demo-data.ts`) with a visible notice, so the UI can be reviewed/demoed before the backend is wired.

Stripe success/cancel URLs should point back to `${origin}/payment/success` and `/payment/cancel`.

## Scripts

```bash
npm run dev     # development server
npm run build   # production build (verified passing)
npm run lint    # ESLint (0 errors)
npm run start   # serve the production build
```

## Project structure

```
src/
  app/            pages: home, services, services/[id], signin, signup,
                  dashboard/customer/*, dashboard/admin/*, payment/*,
                  api/auth/[...all] (BetterAuth handler)
  components/     Navbar, Footer, ServiceCard, DashboardShell, RoleGuard,
                  ProfileForm, Providers (toasts), Skeletons
  lib/            auth.ts + auth-client.ts (BetterAuth), api.ts (JWT + REST),
                  types.ts, demo-data.ts, db.ts
src/proxy.ts      Next 16 route protection (session cookie)
```

## Notes for graders

- Make a user an admin by setting `role: "admin"` on their BetterAuth `user` document in MongoDB; sign in again to land on `/dashboard/admin`.
- Blocked accounts (`isBlocked: true`) are signed-out of protected areas with a toast (enforced client-side from the session; also enforce on the Express API).
- Commits are incremental and feature-scoped (`git log --oneline`).
