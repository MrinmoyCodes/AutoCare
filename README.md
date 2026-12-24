# AutoCare – Car Service & Repair

A complete, multi-page automotive servicing and repair web application built with **React 18**, **Vite**, **React Router DOM**, **Custom CSS3**, **Lucide React**, and **Firebase (Cloud Firestore + Firebase Authentication)**.

## Features

- **14+ Complete Pages**:
  - **Home (`/`)**: Hero banner, trust indicators, quick service booking bar, 8 service cards, Why Choose AutoCare + animated stats, seasonal promotional banner, 3 dynamic service packages, How It Works, Expert Technicians, Customer Testimonials slider, FAQ accordion, Latest Blog articles, Newsletter subscription, and Footer.
  - **About Us (`/about`)**, **Services (`/services` & `/services/:slug`)**, **Pricing (`/pricing`)**, **5-Step Booking Wizard (`/book-service`)**, **Booking Confirmation (`/booking-confirmation/:id`)** with print support, **Live Booking Tracker (`/track-booking`)** with 7-stage visual progress & cancellation, **Contact Us (`/contact`)**, **Our Team (`/team`)**, **Blog (`/blog` & `/blog/:slug`)** with search, category filter & pagination, **FAQ (`/faq`)**, **Privacy Policy (`/privacy-policy`)**, **Terms & Conditions (`/terms-and-conditions`)**, and **404 Page**.
- **Full Admin Dashboard (`/admin`)**:
  - Firebase Authentication (`signInWithEmailAndPassword`), KPI Overview, Manage Bookings (search, date/status filters, 8 statuses, details modal, cancel/delete), Manage Services & Package Pricing, Manage Customers & Booking History, Manage Testimonials (CRUD + visibility toggle), Manage Blog (CRUD + publish/draft toggle), Website Settings (company info, socials, custom logo upload), Contact/Newsletter Viewer, Demo Seed Sync, and **JSON Backup Export**.
- **Firebase Cloud Firestore Persistence**: Real-time `onSnapshot` listeners for services, packages, testimonials, blog posts, bookings, customers, contact inquiries, and newsletter subscribers secured by `firestore.rules`.

## Installation & Running Locally

1. Copy `.env.example` to `.env` and fill in your Firebase Web SDK keys (`VITE_FIREBASE_*`).
2. Install dependencies and start the Vite dev server:
```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deploy to Vercel

This project includes [vercel.json](./vercel.json) with an SPA rewrite rule (`/((?!api/).*) -> /index.html`) so all React Router routes work cleanly alongside `/api/send-booking-email`.

### Important: Environment Variables in Vercel
Add the `VITE_FIREBASE_*` keys from `.env.example` under **Project Settings → Environment Variables** in Vercel (and add your Vercel domain to **Firebase Console → Authentication → Settings → Authorized domains**).

For free automated booking confirmation & status update emails (**Brevo — 300 emails/day free, no custom domain needed**), also add:
- `BREVO_API_KEY` (from Brevo → SMTP & API → API Keys)
- `BREVO_SENDER_EMAIL` (verified sender email in Brevo)
- `BREVO_SENDER_NAME` (optional, e.g., `AutoCare Car Service & Repair`)

### Option 1: Vercel CLI
```bash
npx vercel --prod
```

### Option 2: GitHub + Vercel Dashboard
1. Push this repository to GitHub (`.gitignore` excludes `.env`, `node_modules/`, `dist/`, and `.vercel`).
2. In Vercel, click **Add New Project** and import your repository.
3. Keep the auto-detected **Vite** settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

## Demo Admin Login Credentials (Firebase Auth)

- **URL**: `/admin`
- **Email**: `admin@autocare.com`
- **Password**: `Admin@123`

## Sample Booking Tracker Lookup

- **URL**: `/track-booking`
- **Booking ID**: `AC-2026-101`
- **Phone**: `9830112233`
