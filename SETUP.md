# Overseer OS — Setup Guide

## Prerequisites
- Node.js 18+
- PostgreSQL database (local or hosted)
- Stripe account
- OpenAI API key (optional, placeholders work without it)

---

## 1. Environment Variables

Copy `.env.example` to `.env.local` and fill in all values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Database (PostgreSQL)
DATABASE_URL="postgresql://username:password@localhost:5432/overseer_os"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="run: openssl rand -base64 32"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRO_PRICE_ID="price_..."
STRIPE_ELITE_PRICE_ID="price_..."

# OpenAI (optional — placeholders work without this)
OPENAI_API_KEY="sk-..."

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

Generate `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

---

## 2. Database Setup

### Option A: Local PostgreSQL
```bash
# Install PostgreSQL (Mac)
brew install postgresql@16
brew services start postgresql@16

# Create database
createdb overseer_os
```

### Option B: Supabase (Recommended for production)
1. Go to supabase.com, create a project
2. Copy the connection string from Settings > Database
3. Use the "Transaction" pooler URL for `DATABASE_URL`

### Run migrations:
```bash
npm run db:migrate
# or for quick push (no migration history):
npm run db:push
```

### Seed with demo data:
```bash
npm run db:seed
```

Demo account after seeding:
- **Email:** demo@overseer.ai
- **Password:** demo1234

---

## 3. Stripe Setup

### Create Products & Prices:

1. Go to [Stripe Dashboard](https://dashboard.stripe.com) → Products
2. Create **Pro Plan**:
   - Name: "Overseer OS Pro"
   - Price: $19/month recurring
   - Copy the Price ID → `STRIPE_PRO_PRICE_ID`

3. Create **Elite Plan**:
   - Name: "Overseer OS Elite"
   - Price: $49/month recurring
   - Copy the Price ID → `STRIPE_ELITE_PRICE_ID`

### Webhook Setup (for local development):

Install Stripe CLI:
```bash
brew install stripe/stripe-cli/stripe
stripe login
```

Forward webhooks locally:
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the webhook signing secret → `STRIPE_WEBHOOK_SECRET`

### Webhook Events to Enable (production):
In Stripe Dashboard → Webhooks, add these events:
- `checkout.session.completed`
- `invoice.payment_succeeded`
- `customer.subscription.deleted`
- `customer.subscription.updated`

### Customer Portal Setup:
Enable Stripe's billing portal at:
Dashboard → Settings → Billing → Customer portal

---

## 4. Run Locally

```bash
# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed demo data
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 5. Deploy to Vercel

### One-Click Deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Deploy:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables
vercel env add DATABASE_URL
vercel env add NEXTAUTH_SECRET
vercel env add NEXTAUTH_URL
vercel env add STRIPE_SECRET_KEY
vercel env add STRIPE_PUBLISHABLE_KEY
vercel env add STRIPE_WEBHOOK_SECRET
vercel env add STRIPE_PRO_PRICE_ID
vercel env add STRIPE_ELITE_PRICE_ID
vercel env add NEXT_PUBLIC_APP_URL
vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
# Optional:
vercel env add OPENAI_API_KEY
```

### Important for Vercel deployment:
- Set `NEXTAUTH_URL` to your production URL (e.g., `https://your-app.vercel.app`)
- Set `NEXT_PUBLIC_APP_URL` to your production URL
- Use a hosted database (Supabase, Neon, PlanetScale, etc.)
- Run `npm run db:push` against your production database before deploying

### Post-deployment:
1. Update Stripe webhook URL to: `https://your-domain.vercel.app/api/stripe/webhook`
2. Update `NEXTAUTH_URL` env var in Vercel
3. Run migrations on production DB: `npx prisma db push --schema=./prisma/schema.prisma`

---

## Available Scripts

```bash
npm run dev          # Development server (localhost:3000)
npm run build        # Production build
npm run start        # Start production server
npm run db:generate  # Regenerate Prisma client
npm run db:push      # Push schema changes (no migration)
npm run db:migrate   # Create and run migration
npm run db:seed      # Seed demo data
npm run db:studio    # Open Prisma Studio (database GUI)
```

---

## App Structure

```
app/
  (auth)/         # Public auth pages (login, signup)
  (app)/          # Protected app pages with sidebar layout
    dashboard/    # Main command center
    overseer/     # AI chat interface
    missions/     # Task management
    habits/       # Habit tracking
    fitness/      # Workout logging
    money/        # Finance tracking
    business/     # Business operations
    analytics/    # Performance analytics
    settings/     # User settings
    billing/      # Stripe billing
  api/            # API routes
  pricing/        # Public pricing page
  checkout/       # Stripe redirect pages

lib/              # Core utilities
  auth.ts         # NextAuth config
  db.ts           # Prisma client
  stripe.ts       # Stripe config + plan data
  openai.ts       # OpenAI + Overseer AI
  gamification.ts # XP + scoring logic
  utils.ts        # Helpers (level calc, formatting)

prisma/
  schema.prisma   # Database schema
  seed.ts         # Demo data seeder

components/
  ui/             # Base UI components
  layout/         # Sidebar + TopBar
```

---

## Plans & Features

| Feature | Free | Pro ($19) | Elite ($49) |
|---|---|---|---|
| Missions | 3 max | Unlimited | Unlimited |
| Habits | 3 max | Unlimited | Unlimited |
| Dashboard | Basic | Full | Full |
| AI Overseer | 5/day | Unlimited | Unlimited |
| Money tracking | — | ✓ | ✓ |
| Fitness tracking | — | ✓ | ✓ |
| Business tracker | — | — | ✓ |
| Advanced analytics | — | — | ✓ |
| Pattern detection | — | — | ✓ |

---

## OpenAI Integration

The Overseer AI works in two modes:

**Without API key:** Uses built-in placeholder responses. Functional for demo/testing.

**With API key:** Full GPT-4o powered responses with context from your actual data (missions, habits, scores, etc.)

To enable: Add `OPENAI_API_KEY` to your environment variables. No other code changes needed.
