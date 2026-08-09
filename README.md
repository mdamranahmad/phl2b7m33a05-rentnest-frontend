# RentNest 🏠

**Find & List Rental Properties with Ease**

RentNest is a Next.js (App Router) frontend for a rental property marketplace. Tenants browse and rent listings and pay online; landlords list and manage properties and rental requests; admins moderate users, properties, and categories across the platform.

> This is a **frontend-only** repository. It consumes a separate RentNest backend API — see [API Integration](#api-integration) below.

---

## Roles

| Role         | Can do                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tenant**   | Browse/filter properties, view property details, submit rental requests, pay for approved requests, view rental & payment history, leave reviews. |
| **Landlord** | Manage own property listings (create/edit/delete, toggle availability), review and approve/reject incoming rental requests.                       |
| **Admin**    | Manage users (ban/unban), moderate all properties and rental requests platform-wide, manage property categories.                                  |

Role is chosen at registration and drives which dashboard and navigation the UI renders. Route access is enforced server-side via Next.js Middleware based on the JWT stored in an httpOnly cookie.

---

## Tech Stack

| Layer         | Technology                                                                               |
| ------------- | ---------------------------------------------------------------------------------------- |
| Framework     | Next.js 16 (App Router, Server Components + Server Actions)                              |
| Language      | TypeScript                                                                               |
| Styling       | Tailwind CSS 4 + shadcn/ui (base-luma style, olive base color)                           |
| Icons         | lucide-react                                                                             |
| Animation     | framer-motion                                                                            |
| Notifications | sonner (toasts)                                                                          |
| Auth          | Custom JWT (access + refresh token) via httpOnly cookies, verified in Next.js Middleware |
| Theming       | next-themes (dark/light)                                                                 |
| Analytics     | @vercel/analytics                                                                        |

---

## Project Structure

```
app/
  (AdminGroup)/       # Admin dashboard, user/property/rental moderation, categories
  (AuthGroup)/        # Register, login, profile, auth-gated dashboard redirect
  (CategoriesGroup)/  # Public categories listing
  (LandLordGroup)/    # Landlord dashboard, property CRUD, request management
  (PaymentGroup)/     # Payment detail / checkout landing pages
  (PropertiesGroup)/  # Public property listing & detail pages
  (RentalGroup)/      # Tenant rental request listing & detail pages
  (ReviewsGroup)/     # Tenant reviews
  (TenantGroup)/      # Tenant dashboard, property browsing, requests, payments
  services/           # JWT verification, token refresh, session helpers
  components/
  provider/           # UserProvider (client-side auth/user context)
  shared/              # Reusable cards (PropertyCard, RentalRequestCard, StatusBadge, DashboardLayout, Navbar)
  ui/                  # shadcn/ui primitives
lib/                  # auth.ts, types.ts, utils.ts
middleware.ts          # Route protection (auth + role) — runs on every request
```

Each role group (`AdminGroup`, `LandLordGroup`, `TenantGroup`) follows the same internal pattern: `_action/` holds Server Actions that call the backend, `_component/` holds the client/server UI that consumes them.

---

## Getting Started

### Prerequisites

- Node.js 18.18+ (Next.js 16 requirement)
- A running instance of the RentNest backend API

### Installation

```bash
git clone <this-repo-url>
cd rentnest-frontend
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```bash
# Backend API base URL (no trailing slash)
BACKEND_URL=http://localhost:5000

# JWT secrets — must match the values the backend signs tokens with
JWT_SECRET_KEY=your_access_token_secret
JWT_SECRET_KEY_EXPIRES_IN=1d
JWT_REFRESH_SECRET_KEY=your_refresh_token_secret
```

### Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Other scripts

```bash
npm run build       # production build
npm run start        # run the production build
npm run lint          # eslint
npm run format        # prettier --write
npm run typecheck     # tsc --noEmit
```

---

## Key Flows

**Tenant**: Register/Login → Browse properties → View details → Submit rental request → Wait for landlord approval → Pay (redirects to the gateway URL returned by the backend) → Leave a review.

**Landlord**: Register/Login → Dashboard overview → Create/edit listings → Review incoming requests → Approve/Reject (toast confirms the action, table updates without a full reload).

**Admin**: Login → Dashboard overview → Manage users (ban/unban) → Moderate properties & rental requests → Manage categories.

Rental request statuses are shown as color-coded badges: `PENDING` (amber), `APPROVED` (blue, shows Pay Now), `REJECTED` (red), `ACTIVE` (green, shows Leave Review), `COMPLETED` (gray).

---

## Authentication & Route Protection

- On login, the backend issues an access token + refresh token, stored as httpOnly cookies.
- `proxy.ts` runs on every request: it verifies the access token, silently refreshes it via `POST /api/auth/refresh-login` when expired, and redirects based on auth state and role — unauthenticated users are sent to `/auth/login`, and authenticated users are kept out of role-mismatched dashboards.
- Public routes (no auth required): `/`, `/auth/login`, `/auth/register`, `/properties`, `/properties/[id]`, `/categories`.

---

## API Integration

This frontend is a pure consumer of the RentNest backend REST API. See **[API_INTEGRATION.md]** for the full mapping of every frontend component to its Server Action and backend endpoint, request/response shapes, and known integration gaps.

---

## Known Limitations

- Client-side form validation (Zod / React Hook Form) is not yet implemented on auth forms.
- `/payment/success` and `/payment/cancel` redirect pages are not yet built.

---

Built with Next.js. 🚀
