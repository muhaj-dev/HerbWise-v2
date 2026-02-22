# HerbalWisdom

> Nature's Wisdom for Your Wellbeing

A modern herbal remedy knowledge platform built with Next.js 14+, TypeScript, Tailwind CSS, Supabase, and TanStack Query.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with custom design tokens
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth (email/password + Google OAuth)
- **Data Fetching:** TanStack Query v5
- **Forms:** React Hook Form + Zod validation
- **Icons:** Lucide React
- **Toasts:** Sonner

## Getting Started

### Prerequisites

- Node.js 18+
- A Supabase project

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

### 3. Set up database

Run the SQL migration in your Supabase SQL Editor:

```
supabase/migrations/001_initial_schema.sql
```

This creates all tables, indexes, RLS policies, and seeds sample data.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login, Register pages
│   ├── (public)/        # Public pages (Home, About, Remedies, Diseases)
│   ├── admin/           # Admin dashboard pages
│   ├── auth/            # OAuth callback handler
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── providers.tsx    # TanStack Query + Toast providers
├── components/
│   ├── layout/          # Navbar, Footer, AdminSidebar
│   └── ui/              # Reusable UI components
├── hooks/               # TanStack Query data hooks
├── lib/
│   ├── supabase/        # Supabase client configs
│   ├── validations/     # Zod form schemas
│   ├── queryKeys.ts     # Query key factory
│   └── utils.ts         # Utility functions
├── middleware.ts         # Route protection
└── types/               # TypeScript type definitions
```

## Key Features

### Public

- 🏠 **Homepage** — Hero, search bar, popular categories, latest remedies, newsletter CTA
- 📖 **About Us** — Mission, tradition pillars, team section
- 🌿 **Browse Remedies** — Search + category filters, remedy cards
- 🔬 **Remedy Detail** — Description, preparation steps, usage, safety, related herbs
- 🦠 **Disease Index** — Search, disease cards with symptom/remedy counts

### Admin Dashboard

- 📊 **Overview** — Stats cards, activity feed, quick actions, storage usage
- 🦠 **Disease Management** — List, add/edit, detail view with linked remedies
- 🌿 **Remedy Management** — List, add/edit with image upload
- ⚙️ **Settings** — General, Account, Notifications, Security tabs

## License

MIT
