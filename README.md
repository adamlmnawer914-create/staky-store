# STAKY STORE — Make Ideas Move.

Official Digital Agency Services & Packages Platform for **STAKY**.

- **8 Core Services** with dedicated explainer pages (`processSteps`, comparison tables, FAQs, tools & tech)
- **9 Package Groups / 69 Packages** with individual detail pages
- **Dynamic Editable Pricing** (stored in `data/store.json`, editable via `/admin` without touching code)
- **Project Order System** (`/order`) with pre-filled package & price, validation, reference IDs, and WhatsApp confirmation
- **Direct WhatsApp Integration** (`+212658230526`) with service/package-specific messages
- **Protected Admin Dashboard** (`/admin`) for orders, pricing, visibility, portfolio (`Demo` / `Concept`), FAQs, and settings
- **Bilingual Support**: Full Arabic RTL default + English LTR toggle
- **Design System**: Bright white Colorful 3D Glassmorphism inspired by the original STAKY logo

## Setup & Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set strong admin credentials:

```env
ADMIN_EMAIL=admin@staky.store
ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_SECRET=your-random-secret
```

## Production Build

```bash
npm run build
npm start
```

## Vercel Deployment (`staky-store`)

1. Push this repository to GitHub as `staky-store`.
2. Import into Vercel as project `staky-store`.
3. Add `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` in Vercel Environment Variables.
4. For persistent multi-instance writes on Vercel, connect a managed database (e.g., Supabase / PostgreSQL / Vercel Postgres) in `src/lib/db.ts`.
