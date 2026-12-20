# FixItNow — Home Service Booking Platform

FixItNow connects customers with local technicians (plumbers, electricians, cleaners). Customers book a time slot, technicians accept the job, and customers pay securely with Stripe.

## Live links

|             | URL                                        |
| ----------- | ------------------------------------------ |
| Frontend    | https://fixitnow-frontend-eight.vercel.app |
| Backend API | https://fixitnow-snowy.vercel.app         |

## Tech stack

**Frontend**

- Next.js 16 (App Router, Server Components, Server Actions)
- React 19 + TypeScript
- Tailwind CSS 4 + shadcn/ui
- Sonner (toasts), Lucide icons
- JWT auth with httpOnly cookies + `proxy.ts` route protection

**Backend**

- Node.js + Express 5 + TypeScript
- PostgreSQL + Prisma ORM
- JWT authentication, bcrypt password hashing
- Stripe Checkout + webhooks

## Features

**Public**

- Browse services with search and category / price filters
- Technician profile page with available time slots

**Customer**

- Register and log in
- Book a technician by picking a free time slot
- Track bookings with status badges
- Pay for accepted bookings with Stripe, with success and cancel pages

**Technician**

- Create and update a profile
- Add availability slots
- Manage bookings: accept, decline, start job, mark completed

**Admin**

- View all users
- Ban and unban users

**General**

- Role-based dashboards and protected routes
- Toast notifications for every action
- Loading states, error page (`error.tsx`) and 404 page

## API documentation

See [API_INTEGRATION.md](./API_INTEGRATION.md).
