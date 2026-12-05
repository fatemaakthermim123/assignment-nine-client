# WedPlan — Wedding Planning Platform

WedPlan is a role-based wedding planning platform. Customers discover wedding services and request bookings, vendors publish services and manage booking requests (with an optional Premium plan), and admins manage users, services and transactions.

## Live Links

- **Live Website:** https://wedplan-five.vercel.app
- **Client Repository:** https://github.com/fatemaakthermim123/assignment-nine-client
- **Server Repository:** https://github.com/fatemaakthermim123/assignment-nine-server
- **Server API (live):** https://wedplan-server-five-brown.vercel.app/

## Important Features

**Public**
- Home page with banner, featured services, service categories, "Why Choose WedPlan?" and "How WedPlan Works" sections (Motion animations)
- Browse Services with search by name, category and location filters, price sorting, loading and empty states
- Sign Up (vendor or customer, optional profile image via ImgBB) and Sign In with email/password and Google

**Customer**
- Service Details (login required), booking request form with duplicate-date check
- Dashboard overview, My Bookings,  profile settings

**Vendor**
- Add, update and delete services (approval status shown), free plan limit of 3 services
- Booking Requests: accept or reject pending requests
- Subscription: upgrade to Premium with Stripe Checkout (test mode), Premium badge
- Dashboard overview and profile settings

**Admin**
- Overview statistics, manage users (search, filter by role, block and unblock)
- Manage services (approve, reject, change status, delete)
- View platform transactions

**Security**
- Role-protected dashboards, JWT-protected API (Better Auth `jwt` plugin, verified on the server), blocked users cannot use protected features
- Premium is activated only by a verified Stripe webhook event, never by the success page redirect

## Technology Stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui, Motion (Framer Motion), Better Auth (admin and jwt plugins), MongoDB, Stripe Checkout, ImgBB, Express.js (separate server repository)

## Installation

```bash
git clone https://github.com/fatemaakthermim123/assignment-nine-client.git
cd assignment-nine-client
npm install
```

## How to Run Locally

1. Create a `.env.local` file in the project root with the variables listed below.
2. Start the server repository first (see its README), then run:

```bash
npm run dev
```

The app runs at http://localhost:3000. For a production check: `npm run build` then `npm start`.

## Environment Variables

Create `.env.local` (never commit it):

| Variable | Purpose |
|---|---|
| `BETTER_AUTH_URL` | Base URL of this app (`http://localhost:3000` locally, the live URL in production) |
| `BETTER_AUTH_SECRET` | Secret used by Better Auth |
| `BETTER_AUTH_DB_URL` | MongoDB connection string used by Better Auth |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `STRIPE_SECRET_KEY` | Stripe secret key (test mode) |
| `STRIPE_PRICE_ID` | Stripe Price ID of the Premium plan |
| `NEXT_PUBLIC_API_URL` | URL of the Express server (`http://localhost:5000` locally) |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB API key for image uploads |

## Required Application URLs

| What | URL |
|---|---|
| Client (local) | `http://localhost:3000` |
| Server (local) | `http://localhost:5000` |
| Google OAuth redirect URI | `<CLIENT_URL>/api/auth/callback/google` |
| JWT public keys (used by the server) | `<CLIENT_URL>/api/auth/jwks` |
| Stripe webhook endpoint | `<SERVER_URL>/webhook` (event: `checkout.session.completed`) |

## Admin Access

Admin accounts cannot be created through public registration. Sign up normally, then change the user's `role` to `admin` directly in the MongoDB `user` collection. Admin credentials for evaluation are provided in the submission form.

## Testing Payments (Stripe Test Mode)

- Test card: `4242 4242 4242 4242`, any future expiry date, any CVC
- Premium lasts 30 days from a verified payment
- Local webhook testing: `stripe listen --events checkout.session.completed --forward-to localhost:5000/webhook`
