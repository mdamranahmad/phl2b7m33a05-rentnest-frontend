# API Integration & Mapping — RentNest Frontend

This document provides a comprehensive mapping between **RentNest Frontend** routes/components, Next.js Server Actions, and the backend REST API endpoints they consume (cross-referenced with `RentNest_Backend_Vercel_postman_collection.json`).

---

## 1. Global Configuration & Environment

- **Base URL:** `${process.env.BACKEND_URL}/api/...` (configured in `.env`). The Postman collection references these same routes using the `{{rentnest}}` base variable.
- **Authentication Flow:**
    - **Tokens:** The backend utilizes an `httpOnly` `accessToken` JWT cookie.
    - **Server Action Delegation:** Server Actions retrieve the token via `cookies()` and inject the `Cookie: accessToken=...` header into outbound `fetch` calls.
    - **Token Refresh:** Handled automatically in middleware via `app/services/newAccessToken.ts` calling `POST /api/auth/refresh-login`.

---

## 2. API Endpoint Mappings

### Auth Domain

| Frontend Route / Component            | Server Action                                         | Backend Endpoint               | Integration Details & Payload                                                        |
| :------------------------------------ | :---------------------------------------------------- | :----------------------------- | :----------------------------------------------------------------------------------- |
| `/auth/register`                      | `registrationAction.ts`                               | `POST /api/auth/register`      | Body: `{ name, email, password, age, role, contactNo?, profilePhoto? }`.             |
| `/auth/login` → `loginForm.tsx`       | `loginAction.ts`                                      | `POST /api/auth/login`         | Body: `{ email, password }`. Sets `accessToken` & `refreshToken` cookies on success. |
| `/auth/me`, `lib/auth.ts`, Dashboards | `getUserProfileAction.ts`<br/>`app/services/getMe.ts` | `GET /api/auth/me`             | Resolves current authenticated session and role across dashboard entry points.       |
| Middleware Token Refresh              | `app/services/newAccessToken.ts`                      | `POST /api/auth/refresh-login` | Invoked on token expiration when a valid refresh token exists.                       |
| Logout Button                         | `app/services/logout.ts`                              | _N/A (Client Action)_          | Clears local/server cookies. No backend request required.                            |

---

### Public Property Browsing

| Frontend Route / Component | Server Action                  | Backend Endpoint               | Integration Details & Payload                                          |
| :------------------------- | :----------------------------- | :----------------------------- | :--------------------------------------------------------------------- |
| `/properties`              | `TenantGetPropertiesAction.ts` | `GET /api/properties?{params}` | Powers search & filter grid (e.g., `?isAvailable=Available`).          |
| `/properties/[id]`         | `GetPropertyDetailsAction.ts`  | `GET /api/properties/:id`      | Feeds `PropertyDetailsCard.tsx` (gallery, details, rental CTA).        |
| Category Filters           | `TenantGetCategoriesAction.ts` | `GET /api/categories`          | Fetches category lists in `TenantPropertyList.tsx` and property forms. |

---

### Tenant Domain

| Frontend Route / Component     | Server Action                      | Backend Endpoint             | Integration Details & Payload                                                             |
| :----------------------------- | :--------------------------------- | :--------------------------- | :---------------------------------------------------------------------------------------- |
| `PropertyDetailsCard.tsx`      | `SubmitRentalRequestAction.ts`     | `POST /api/rentals`          | Body: `{ propertyId }`.                                                                   |
| `/rentals`                     | `TenantGetRentalRequestsAction.ts` | `GET /api/rentals?{params}`  | Displays rental history with status badges (`Pending`, `Approved`, `Rejected`, `Active`). |
| `/rentals/[id]`                | `GetRentalRequestDetailsAction.ts` | `GET /api/rentals/:id`       | Detailed rental request view (shared with Landlord).                                      |
| `TenantRentRequestDetails.tsx` | `TenantCreateCheckoutAction.ts`    | `POST /api/payment/checkout` | Body: `{ propertyId }`. Redirects `window.location.href` to `data.paymentUrl`.            |
| `/payment`                     | `TenantPaymentHistoryAction.ts`    | `GET /api/payment?{params}`  | Payment/invoice history (also reused in `/reviews`).                                      |
| `/payment/[id]`                | `TenantGetPaymentDetailsAction.ts` | `GET /api/payment/:id`       | Single payment and transaction detail view.                                               |
| `TenantDashboardLayout.tsx`    | `TenantGetSubscriptionStatus.ts`   | `GET /api/payment/status`    | Fetches summary metrics for the tenant dashboard.                                         |
| `PropertyDetailsCard.tsx`      | `SubmitReviewAction.ts`            | `POST /api/reviews`          | Body: `{ rating, comment, propertyId }`.                                                  |
| `/reviews`                     | `TenantGetReviewsAction.ts`        | `GET /api/reviews?{params}`  | Displays all reviews submitted by the logged-in tenant.                                   |

---

### Landlord Domain

| Frontend Route / Component         | Server Action                        | Backend Endpoint                        | Integration Details & Payload                                                      |
| :--------------------------------- | :----------------------------------- | :-------------------------------------- | :--------------------------------------------------------------------------------- | -------------- |
| `/landlord/properties`             | `LandlordGetProperties.tsx`          | `GET /api/landlord/properties?{params}` | Fetches property listings owned by the logged-in landlord.                         |
| `LandlordAddPropertyCard.tsx`      | `LandlordAddPropertyAction.ts`       | `POST /api/landlord/properties`         | Body: `{ title, description, location, price, amenities[], thumbnail, images[] }`. |
| `PropertyCard.tsx` (Edit / Status) | `LandlordUpdatePropertyAction.ts`    | `PUT /api/landlord/properties/:id`      | Updates property metadata or availability (`{ isAvailable: "AVAILABLE" }`).        |
| `PropertyCard.tsx` (Delete)        | `LandlordDeletePropertyAction.ts`    | `DELETE /api/landlord/properties/:id`   | Deletes landlord property listing.                                                 |
| `/landlord/requests`               | `LandlordGetRentalRequestsAction.ts` | `GET /api/landlord/requests?{params}`   | Table view of incoming tenant rental applications.                                 |
| `/landlord/requests/[id]`          | `GetRentalRequestDetailsAction.ts`   | `GET /api/rentals/:id`                  | Detailed request review page.                                                      |
| `LandlordRequestDetails.tsx`       | `onUpdateRentRequestStatusAction.ts` | `PATCH /api/landlord/requests/:id`      | Body: `{ rentRequestStatus: "APPROVED"                                             | "REJECTED" }`. |

---

### Admin Domain

| Frontend Route / Component        | Server Action                  | Backend Endpoint                     | Integration Details & Payload                                    |
| :-------------------------------- | :----------------------------- | :----------------------------------- | :--------------------------------------------------------------- | ------------ |
| `/admin/users`                    | `GetUsersAction.ts`            | `GET /api/admin/users?{params}`      | Paginated user list (`?page=1`) for `AdminGetUsersList.tsx`.     |
| `UserCard.tsx`                    | `AdminUpdateStatusAction.ts`   | `PATCH /api/admin/users/:id`         | Body: `{ status: "ACTIVE"                                        | "BANNED" }`. |
| `/admin/properties`               | `GetAllPropertiesAction.ts`    | `GET /api/admin/properties?{params}` | System-wide property moderation list (`?category=...`).          |
| `/admin/rentals`                  | `AdminGetRentalsAction.ts`     | `GET /api/admin/rentals?{params}`    | Platform-wide moderation view of all rental requests.            |
| `AdminView.tsx` (Create Category) | `AdminAddCategoryAction.ts`    | `PUT /api/categories/add`            | Body: `{ categoryType }`.                                        |
| `AdminView.tsx` (List Categories) | `AdminGetCategoriesAction.ts`  | `GET /api/categories`                | Fetches system categories.                                       |
| _(Unused Action)_                 | `AdminUpdateCategoryAction.ts` | `PUT /api/categories/add`            | _Action defined but not currently attached to any UI component._ |

---
