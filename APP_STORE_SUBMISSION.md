# Overseer OS — App Store Submission Guide

## App Identity
- **App Name:** Overseer OS
- **Bundle ID:** ai.overseer.os
- **Version:** 1.0.0
- **Build:** 1
- **Category:** Productivity
- **Secondary Category:** Health & Fitness
- **Age Rating:** 4+

---

## App Store Connect Metadata

### App Description (4000 chars max)
```
Overseer OS is your AI-powered life operating system — built for ambitious entrepreneurs, athletes, and high-performers who refuse to live below their potential.

Most productivity apps track what you do. Overseer OS tells you why you're not doing it.

YOUR AI ACCOUNTABILITY COACH
The Overseer AI analyzes your execution patterns, calls out your avoidance behaviors, and generates brutally honest daily reviews. No motivational fluff. Just data-driven accountability.

MISSION COMMAND CENTER
Organize your life into Daily, Weekly, and Long-term Missions with priority levels, XP rewards, and automated status tracking. Watch your completion rate become a number you're proud of.

HABIT EXECUTION SYSTEM
Build streaks that compound. Track every habit with XP rewards, streak counters, and consistency scores. The system knows when you're slipping before you do.

FITNESS COMMAND CENTER
Log every workout, track body metrics, monitor sleep, and see your weekly training volume at a glance. Built for athletes who train with intention.

REVENUE PULSE
Track income, expenses, investments, and subscriptions. See your money flow across 6 months. Know your numbers like a CEO.

BUSINESS OPERATIONS
Log DMs, emails, content posts, and sales calls. Track projects against revenue targets. Build the business habits that compound into results.

PERFORMANCE ANALYTICS
30-day execution scoring, habit consistency charts, pattern detection, and AI insights. Understand the data behind your performance.

GAMIFICATION ENGINE
Earn XP for every completed mission, habit, and workout. Level up from Initiate to Builder to Operator to Elite Operator to Machine. Your life, gamified.

DAILY EXECUTION SCORE
Wake up. Execute. Score your day 0-100 across habits, missions, fitness, and business. Chase a higher number every day.

---
Overseer OS is for people who are tired of being average.
```

### Subtitle (30 chars max)
```
AI Life Operating System
```

### Keywords (100 chars max)
```
productivity,habits,AI,fitness,money,goals,tracker,journal,accountability,performance
```

### What's New (v1.0.0)
```
Initial release of Overseer OS. Your AI-powered life operating system is here.
```

---

## Screenshots Required

### iPhone 6.9" (iPhone 16 Pro Max) — Required
Sizes: 1320 × 2868 px

Suggested screenshots:
1. Dashboard — Weekly execution score + AI review card
2. AI Overseer chat — Sample conversation
3. Missions — Active mission list with priorities
4. Habits — Daily habit completion tracker
5. Analytics — Performance charts and insights

### iPhone 6.5" (iPhone 14 Plus) — Required
Sizes: 1284 × 2778 px

### iPad Pro 12.9" — Required if supporting iPad
Sizes: 2048 × 2732 px

---

## App Review Notes
```
This app requires a backend server (deployed on Vercel) to function.
Demo credentials for review:
Email: demo@overseer.ai
Password: demo1234

The app uses Capacitor to deliver a native iOS experience while connecting
to a Next.js backend for AI, authentication, and data persistence.

Payment features use Stripe test mode — no real charges will occur during review.
Use card: 4242 4242 4242 4242, any future date, any CVC.
```

---

## Pre-Submission Checklist

### Backend Deployment (Vercel)
- [ ] Push code to GitHub
- [ ] Connect repo to Vercel
- [ ] Set all environment variables (see `.env.example`)
- [ ] Run `prisma migrate deploy` on production DB
- [ ] Run `prisma db seed` to create demo user
- [ ] Update `capacitor.config.ts` → set `server.url` to your Vercel URL
- [ ] Update `vercel.json` CORS to allow your actual Vercel domain

### Stripe Setup
- [ ] Create Stripe account at stripe.com
- [ ] Create products: Pro ($19/mo) and Elite ($49/mo)
- [ ] Copy price IDs to `.env`
- [ ] Set up Stripe webhook → `https://your-app.vercel.app/api/stripe/webhook`
- [ ] Add events: `checkout.session.completed`, `invoice.payment_succeeded`, `customer.subscription.deleted`, `customer.subscription.updated`

### Apple Developer Account
- [ ] Enroll at developer.apple.com ($99/year)
- [ ] Create App ID: `ai.overseer.os`
- [ ] Enable capabilities: Push Notifications, Associated Domains, In-App Purchases
- [ ] Create provisioning profiles (Distribution)
- [ ] Create App Store Connect listing

### Xcode Build
1. Open: `ios/App/App.xcodeproj`
2. Select App target → Signing & Capabilities
3. Set Team to your Apple Developer account
4. Set Bundle Identifier to `ai.overseer.os`
5. Add entitlements file: `App.entitlements`
6. Select scheme: App → Any iOS Device (arm64)
7. Product → Archive
8. Distribute App → App Store Connect → Upload

### Final Capacitor Sync (production)
```bash
# Update capacitor.config.ts with production URL first, then:
NODE_ENV=production npx cap sync ios
npx cap open ios
```

---

## Build & Deploy Commands

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Build Next.js (for web)
npm run build

# 4. Sync Capacitor with production config
NODE_ENV=production npx cap sync ios

# 5. Open in Xcode
npx cap open ios
# Then: Product > Archive > Distribute App > App Store Connect
```

---

## Support URL
https://overseer-os.vercel.app/support

## Privacy Policy URL
https://overseer-os.vercel.app/privacy

## Marketing URL
https://overseer-os.vercel.app
