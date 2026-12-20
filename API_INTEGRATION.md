# API Integration — FixItNow Frontend

This document maps every frontend feature to the backend endpoint it calls.

## Base URL

All requests use the `BACKEND_API_URL` environment variable.

| Environment | Value |
| ----------- | ----- |
| Development | `http://localhost:5000` |
| Production  | `<your deployed backend URL>` |

## Authentication

- On login, the backend returns an `accessToken` and `refreshToken`. A server action stores them as **httpOnly cookies**.
- Every protected request runs in a **server action / server component**. It reads the cookie with `cookies()` from `next/headers` and forwards it in the `cookie` header.
- **Route protection:** `proxy.ts` decodes the access token and checks the user's role. It redirects to `/login` when signed out, and blocks other roles from `/dashboard/customer`, `/dashboard/technician`, and `/dashboard/admin`.
- Logout deletes both cookies (`service/logout.ts`).

## Endpoint map

### Auth & user

| Feature | Frontend file | Method | Endpoint | Access |
| ------- | ------------- | ------ | -------- | ------ |
| Login form | `app/(auth)/_actions/authActions.ts` | POST | `/api/auth/login` | Public |
| Register form (role selection) | `app/(auth)/_actions/authActions.ts` | POST | `/api/users/register` | Public |
| Current user (navbar, layouts) | `service/getMe.ts` | GET | `/api/users/me` | Logged in |
| Refresh access token | `service/refreshToken.ts` | POST | `/api/auth/refresh` | Logged in |

### Public pages

| Feature | Frontend file | Method | Endpoint | Access |
| ------- | ------------- | ------ | -------- | ------ |
| Home: featured services, `/service`: browse, search, filter | `app/(public)/service/_actions/getServices.ts` | GET | `/api/services?search=&category=&minPrice=&maxPrice=` | Public |
| Technician profile + availability (`/technicians/[id]`) | `app/(public)/technicians/_actions/getTechnician.ts` | GET | `/api/technician/:id` | Public |
| Book Now (select slot + describe problem) | `app/(public)/technicians/_actions/createBooking.ts` | POST | `/api/bookings` | Customer |

### Customer dashboard

| Feature | Frontend file | Method | Endpoint | Access |
| ------- | ------------- | ------ | -------- | ------ |
| Booking history table with status badges | `app/(dashboard)/dashboard/customer/_actions/getBookings.ts` | GET | `/api/bookings` | Customer |
| Pay Now (Stripe Checkout) | `app/(dashboard)/dashboard/customer/_actions/payNow.ts` | POST | `/api/payment/checkout` | Customer |

### Technician dashboard

| Feature | Frontend file | Method | Endpoint | Access |
| ------- | ------------- | ------ | -------- | ------ |
| View own profile | `service/getMyprofile.ts` | GET | `/api/technician/profile/:userId` | Technician |
| Create profile | `app/(dashboard)/dashboard/technician/_actions/createProfile.ts` | POST | `/api/technician/profile` | Technician |
| Update profile | `app/(dashboard)/dashboard/technician/_actions/createProfile.ts` | PUT | `/api/technician/profile` | Technician |
| Add availability slot | `app/(dashboard)/dashboard/technician/_actions/createSlot.ts` | POST | `/api/technician/availability` | Technician |
| List own slots | `app/(dashboard)/dashboard/technician/_actions/getMyAvailability.ts` | GET | `/api/technician/availability` | Technician |
| Incoming bookings table | `app/(dashboard)/dashboard/technician/_actions/getTechnicianBooking.ts` | GET | `/api/technician/bookings` | Technician |
| Accept / Decline / Start job / Mark completed | `app/(dashboard)/dashboard/technician/_actions/updateBookingStatus.ts` | PATCH | `/api/technician/bookings/:id` | Technician |

### Admin dashboard

| Feature | Frontend file | Method | Endpoint | Access |
| ------- | ------------- | ------ | -------- | ------ |
| Users table | `app/(dashboard)/dashboard/admin/_actions/getAllUsers.ts` | GET | `/api/admin/users` | Admin |
| Ban / Unban user | `app/(dashboard)/dashboard/admin/_actions/updateUserStatu.ts` | PATCH | `/api/admin/users/:id` | Admin |

## Request bodies

| Endpoint | Body |
| -------- | ---- |
| `POST /api/bookings` | `{ slotId, serviceId, description }` |
| `POST /api/payment/checkout` | `{ bookingId }` |
| `POST /api/technician/availability` | `{ date, startTime, endTime }` |
| `PATCH /api/technician/bookings/:id` | `{ status: "ACCEPTED" \| "DECLINED" \| "IN_PROGRESS" \| "COMPLETED" }` |
| `PATCH /api/admin/users/:id` | `{ activeStatus: "ACTIVE" \| "BLOCKED" }` |

## Booking lifecycle

```
REQUESTED ──(technician Accept)──▶ ACCEPTED ──(customer pays via Stripe)──▶ PAID
    │                                                                        │
    └──(technician Decline)──▶ DECLINED          (technician Start job) ◀────┘
                                                          │
                                                     IN_PROGRESS ──(Mark completed)──▶ COMPLETED
```

## Payment flow (Stripe Checkout)

1. The customer clicks **Pay Now** on an `ACCEPTED` booking.
2. `payNow.ts` calls `POST /api/payment/checkout`, and the backend creates a Stripe Checkout Session and returns its URL.
3. The browser redirects to Stripe's hosted checkout page.
4. Stripe calls the backend webhook `POST /api/payment/webhook`, which marks the booking **PAID**.
5. Stripe redirects the user to `/payment/success` or `/payment/cancel`.

## Error handling

- Server actions return the backend's `{ success, message }` response. Client components show it with **sonner toasts** (`toast.success` / `toast.error`).
- Forms validate required fields before calling the API and show a toast on failure.
- Data-fetching functions throw when `!res.ok` or `!result.success`. `app/error.tsx` (an error boundary) catches the error and shows a **Try again** button.
- Unknown routes and unauthorized role access show `app/not-found.tsx`.
- `loading.tsx` files and Suspense fallbacks show loading states while data is fetched.
