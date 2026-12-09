# NovaMart — Full-Stack Next.js E-Commerce Store

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47a248?logo=mongodb)](https://www.mongodb.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)](https://novamart-ecommerce-one.vercel.app)

A modern, full-stack e-commerce application built with **Next.js 16 (App Router + Turbopack)**, **TypeScript**, **Tailwind CSS v4**, **MongoDB + Mongoose**, **Auth.js v5**, **Zustand**, **React Hook Form**, and **Zod** — featuring a curated **Customer Storefront** and a full **Admin Panel** with **Cash on Delivery (COD)** checkout.

- **Live Storefront:** <a href="https://novamart-ecommerce-one.vercel.app" target="_blank" rel="noopener noreferrer">https://novamart-ecommerce-one.vercel.app</a>

---

## Screenshots

| Storefront Home | Shop Catalog & Filters |
| :---: | :---: |
| ![NovaMart Homepage](docs/screenshots/home.png) | ![NovaMart Shop Catalog](docs/screenshots/shop.png) |

| Departments & Categories | Product Detail & Express COD |
| :---: | :---: |
| ![NovaMart Categories](docs/screenshots/categories.png) | ![NovaMart Product Detail](docs/screenshots/product-detail.png) |

---

## Features

### Storefront (Customer Experience)
- **Editorial Homepage**:
  - Quick-department pill strip, hero quick-search bar with trending tags, and a **#1 Bestseller** spotlight card with 1-click **Add to Cart**.
  - Interactive **Curated Picks** tabbed showcase (*Best Sellers*, *New Arrivals*, *Under $100*).
  - **Today's Spotlight / Deal of the Day** with a live countdown timer and stock indicator.
  - Visual category cards with real product thumbnails, lifestyle collections, Cash on Delivery 3-step guide, verified buyer testimonials, and an Insider Club newsletter signup.
- **Catalog, Search & Filtering (`/products`, `/categories`, `/categories/[...slug]`)**:
  - Server-side pagination with numbered page pills, sorting (*Newest*, *Price: Low to High*, *Price: High to Low*, *Top Rated*), and quick-shortcut pills.
  - Sticky desktop filter sidebar and a **slide-over mobile filter drawer** with dismissible active filter chips.
- **Product Detail (`/products/[id]`)**:
  - Breadcrumb navigation, multi-image gallery with **click-to-zoom lightbox**, variant selector pills, quantity stepper, **Add to Cart**, **Buy Now** express COD flow, and verified-buyer reviews.
- **Slide-Over Cart Drawer, Cart & Wishlist (`/cart`, `/wishlist`)**:
  - Slide-over **Cart Drawer** accessible from any page with a live **`$100` Free Shipping progress bar**.
  - Guest cart persisted in `localStorage` via Zustand; automatically merged with MongoDB on login.
  - Wishlist persisted locally with live navbar badge counter.
- **Checkout & Order Tracking (`/checkout`, `/orders`, `/orders/[id]`)**:
  - Protected COD checkout form validated with React Hook Form + Zod, server-side price/stock verification, and atomic stock deduction.
  - Full `statusHistory` timeline, customer order cancellation (`PENDING` / `CONFIRMED`), and 7-day return requests (`DELIVERED`).
- **Verified Reviews & Customer Care (`/about`, `/contact`, `/terms`)**:
  - Only customers with a `DELIVERED` order for a product can add, edit, or delete a review; product `rating` and `numReviews` recalculate automatically.
  - Interactive Contact page with topic selector chips and an FAQ accordion.

### Admin Panel (`/admin`)
- **Dashboard**: Order and catalog statistics via MongoDB aggregation, IST Revenue Ledger cards (*Today*, *Yesterday*, *This Week*, *Last Week*, *This Month*, *Total Net*) inside `Suspense` boundaries, recent orders, and low-stock alerts (`stock <= 5`).
- **Order Management**: Filterable and searchable orders table, detail view enforcing allowed next-status transitions, reason prompts for reject/cancel/return actions, automatic stock restoration, and `RevenueEntry` ledger writes.
- **Product Management**: Searchable/filterable product table, React Hook Form + Zod Add/Edit forms, soft delete (`isActive: false`) when a product has existing orders, and on-demand cache revalidation.
- **Users & Reviews**: View registered users with order counts and moderate/delete reviews.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js `16.5.0` (App Router, Turbopack, Cache Components) |
| **UI & Styling** | React `19.3.1`, Tailwind CSS `4.3.3`, Lucide Icons, Plus Jakarta Sans, Instrument Serif, JetBrains Mono |
| **Language** | TypeScript `^5` |
| **Database** | MongoDB + Mongoose `^9.13.2` |
| **Authentication** | Auth.js (`next-auth@^5.0.0-beta.32`) — Credentials (`bcryptjs`) + Google OAuth, JWT session |
| **State Management** | Zustand `^5.1.0` (`persist` middleware) |
| **Forms & Validation** | React Hook Form `^7.93.0`, Zod `^4.6.7`, `@hookform/resolvers` |
| **Deployment** | Vercel (auto-deploy connected to GitHub `main`) |

---

## Project Structure

```text
├── public/
│   └── images/logo.svg               # NovaMart brand logo
├── scripts/
│   └── seed.ts                       # Database seed script (18 products + demo users)
├── src/
│   ├── actions/                      # Next.js Server Actions (auth, cart, order, product, review)
│   ├── app/
│   │   ├── (account)/                # Protected customer routes (/account, /checkout, /orders, /wishlist)
│   │   ├── (auth)/                   # Auth routes (/login, /register)
│   │   ├── (store)/                  # Public storefront (/, /products, /categories, /cart, /about, /contact, /terms)
│   │   ├── admin/                    # Admin dashboard & management (/admin/*)
│   │   ├── api/                      # Route handlers (auth, cart, orders, products, admin/stats, test-db)
│   │   ├── globals.css               # Design tokens, custom animations & typography helpers
│   │   └── layout.tsx                # Root layout & Google Fonts
│   ├── components/                   # Modular UI components (account, admin, auth, cart, layout, orders, store)
│   ├── hooks/                        # Custom React hooks (useHydrated)
│   ├── lib/
│   │   ├── services/                 # Server-side data/business services
│   │   ├── stores/                   # Zustand stores (cart.store.ts, wishlist.store.ts)
│   │   ├── validations/              # Zod schemas
│   │   ├── auth-helpers.ts
│   │   ├── date-ranges.ts            # Asia/Kolkata (IST) date range helpers
│   │   ├── mogodb.ts                 # Mongoose connection helper
│   │   └── order-status.ts           # Order status transition state machine
│   ├── models/                       # Mongoose schemas (Cart, Order, Porduct, RevenueEntry, Review, User)
│   ├── types/                        # Shared TypeScript interfaces & NextAuth module augmentation
│   └── auth.ts                       # Auth.js configuration
├── .env.example                      # Environment variable template
├── next.config.ts
└── package.json
```

---

## Getting Started (Local Development)

### 1. Clone the repository
```bash
git clone https://github.com/Raushankumar0720/novamart.git
cd novamart
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy `.env.example` to `.env.local` and fill in your values:
```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas or local connection string (URL-encode special characters like `@` as `%40` in passwords) |
| `AUTH_SECRET` | Auth.js secret — generate with `npx auth secret` |
| `AUTH_GOOGLE_ID` | Google OAuth Client ID (optional, for Google sign-in) |
| `AUTH_GOOGLE_SECRET` | Google OAuth Client Secret (optional, for Google sign-in) |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` locally, or your production Vercel URL |

### 4. Seed the database
Populates 18 curated e-commerce products plus demo Admin and Customer accounts:
```bash
npm run seed
```

### 5. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Test Accounts (Created by `npm run seed`)

| Role | Email | Password |
| --- | --- | --- |
| **Admin** | `admin@novamart.com` | `Admin@12345` |
| **Customer** | `user@novamart.com` | `User@12345` |

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server (Turbopack) |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run seed` | Seed MongoDB with products and demo users |

---

## Order Status Transition Table

Defined once in `src/lib/order-status.ts` and enforced on both the server and UI:

| From | To | Who | Notes |
| --- | --- | --- | --- |
| `PENDING` | `CONFIRMED` | Admin | — |
| `PENDING` | `REJECTED` | Admin | Reason required, stock restored |
| `PENDING` | `CANCELLED` | User or Admin | Reason required, stock restored |
| `CONFIRMED` | `SHIPPED` | Admin | — |
| `CONFIRMED` | `REJECTED` | Admin | Reason required, stock restored |
| `CONFIRMED` | `CANCELLED` | User or Admin | Reason required, stock restored |
| `SHIPPED` | `DELIVERED` | Admin | Sets `deliveredAt`, records `SALE` |
| `DELIVERED` | `RETURN_REQUESTED` | User | Within 7 days of `deliveredAt`, reason required |
| `RETURN_REQUESTED` | `RETURNED` | Admin | Reason required, stock restored, records `REFUND` |
| `RETURN_REQUESTED` | `RETURN_REJECTED` | Admin | Reason required |

Terminal statuses: `CANCELLED`, `REJECTED`, `RETURNED`, `RETURN_REJECTED`.

---

## Revenue Ledger Rules

Revenue is recorded as an immutable ledger in the `RevenueEntry` collection (using `Asia/Kolkata` timezone ranges in `src/lib/date-ranges.ts`):

- **`DELIVERED`**: Creates a `SALE` entry with `+order.total`.
- **`RETURNED`**: Creates a `REFUND` entry with `-order.total`.
- **`PENDING`, `CONFIRMED`, `SHIPPED`, `CANCELLED`, `REJECTED`**: Do **not** count toward revenue (Cash on Delivery — payment is collected upon delivery).
- Dashboard cards sum `RevenueEntry.amount` via MongoDB `aggregate` for Today, Yesterday, This Week (Monday 00:00 IST to now), Last Week (previous Monday–Sunday IST), This Month, and Total Net.

---

## State Management (Zustand + Cart Sync)

- **Why Zustand for Cart & Wishlist**: Cart and wishlist items are client-side user preferences that guests need before creating an account. Using Zustand with `persist` (`localStorage`) keeps guest carts intact across page refreshes without requiring a React Context `Provider` around the app.
- **Why Backend Product Data Is Not Stored as Source of Truth in Zustand**: Product catalog data, prices, and stock are fetched from MongoDB on the server. During checkout, the server always reads the database cart and current product prices/stock rather than trusting client-side Zustand values.
- **How Cart Sync Works**:
  1. Guests shop with Zustand + `localStorage`.
  2. When a user logs in, `CartSync` sends local items to `syncCartOnLoginAction` (`mergeAndSaveCart`), which merges same product+variant quantities (clamped to stock), drops inactive/missing products, saves to MongoDB, and updates the Zustand store.
  3. While logged in, cart updates are synced to MongoDB via `PUT /api/cart`, making the database cart the source of truth.
  4. On logout, the local Zustand cart is cleared while the user's database cart remains saved for their next login.

---

## Deployment (Vercel + MongoDB Atlas)

This project is deployed on **Vercel** with automatic deployments on every push to `main`.

1. **Environment Variables on Vercel**: Configure `MONGODB_URI`, `AUTH_SECRET`, `NEXT_PUBLIC_APP_URL`, and optionally `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` under **Project Settings → Environment Variables**.
2. **MongoDB Atlas Network Access**: Ensure `0.0.0.0/0` (or Vercel IP ranges) is allowed under **MongoDB Atlas → Security → Network Access** so serverless functions can connect to your cluster.

---

## Author

- **Raushan Kumar** ([@Raushankumar0720](https://github.com/Raushankumar0720))
