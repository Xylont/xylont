# claude.md — Xylont Ltd. Web Platform

**Source of Truth · Architecture · Conventions**
Xylont Ltd., Cambridge UK — Explainable AI & Multi-Agent Observability

---

## 1. Tech Stack

### 1.1 Core Runtime

| Layer | Package | Target Version | Notes |
|---|---|---|---|
| Framework | `next` | `^16.2.0` | App Router; React 19 peer; Turbopack default |
| UI Library | `react` / `react-dom` | `^19.0.0` | RSC-first architecture |
| Language | `typescript` | `^5.7.0` | Strict mode; use `satisfies` and `const` type parameters |
| Styling | `tailwindcss` | `^4.3.0` | v4 CSS-first (`@theme`); `@import "tailwindcss"`; no `tailwind.config.ts` |
| Icons | `lucide-react` | `^1.0.0` | No emojis anywhere; tree-shakeable named exports |

### 1.2 Auth & Data

| Layer | Package | Target Version | Notes |
|---|---|---|---|
| Auth Framework | `next-auth` (Auth.js v5) | `^5.0.0` | `@auth/core`, `@auth/drizzle-adapter` |
| ORM | `drizzle-orm` | `^0.45.0` | Type-safe schemas; `drizzle-kit` for migrations; dual-driver |
| **Local DB Driver** | `pg` (node-postgres) | `^8.13.0` | TCP pool; **local dev & testing only** |
| **Production DB Driver** | `@neondatabase/serverless` | `^0.10.0` | HTTP-based; **production & Vercel preview only** |

**Driver selection key:** `!!process.env.VERCEL_ENV` — set automatically by Vercel; absent locally. Do NOT use `NODE_ENV` because `next build` sets `NODE_ENV=production` on local machines.

**Key invariant:** All code imports `db` from `@/lib/db`. Nothing imports `pg` or `@neondatabase/serverless` directly. The driver swap is invisible to the application.

### 1.3 Testing Stack

| Layer | Package | Notes |
|---|---|---|
| Test Runner | `vitest` `^3.0` | Native ESM; `--coverage` via `@vitest/coverage-v8` |
| React Testing | `@testing-library/react` `^16.0` | Render, fire events, assert DOM |
| User Simulation | `@testing-library/user-event` `^14.0` | Realistic interaction (type, click, tab) |
| DOM Matchers | `@testing-library/jest-dom` `^6.0` | `toBeInTheDocument()`, `toHaveAttribute()` |
| Network Mocking | `msw` `^2.0` | Intercept HTTP at network layer |
| E2E | `@playwright/test` `^1.50` | Cross-browser critical-path tests |

---

## 2. Project Status

All three defined phases are complete (see [[phase-completion-status]] for details). 207 tests across 29 files, 0 failures, clean type check.

**Immediate priorities:** Database migrations (`drizzle-kit generate`), environment setup (`.env.local` with real `AUTH_SECRET`), missing E2E tests for auth flow and dashboard. See [[immediate-next-steps]] for full list.

---

## 3. App Router File Architecture

```
xylont/
├─ .env.local / .env.example
├─ next.config.ts / tsconfig.json
├─ drizzle.config.ts / postcss.config.mjs
├─ vitest.config.ts
│
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx / page.tsx / loading.tsx / error.tsx / not-found.tsx
│  │  ├─ globals.css                   # Tailwind v4 @import + @theme tokens
│  │  │
│  │  ├─ (marketing)/                  # Public pages (no auth)
│  │  │  ├─ layout.tsx                 # SiteHeader + SiteFooter shell
│  │  │  ├─ page.tsx                   # Home
│  │  │  ├─ products/ · platform/ (How it works) · partners/ · about/ · waitlist/ · contact/
│  │  │  └─ blog/ · blog/[slug]/       # Index + statically generated posts
│  │  │
│  │  ├─ (auth)/                       # Auth pages (no auth required)
│  │  │  ├─ layout.tsx                 # Centered card layout
│  │  │  ├─ login/ · signup/ · verify-request/
│  │  │
│  │  ├─ (dashboard)/                  # Authenticated only
│  │  │  ├─ layout.tsx                 # auth() check → sidebar + topbar shell
│  │  │  ├─ page.tsx                   # Redirect to /admin
│  │  │  ├─ loading.tsx / error.tsx
│  │  │  ├─ admin/
│  │  │  │  ├─ layout.tsx             # requireAdmin() role gate
│  │  │  │  ├─ page.tsx               # Quick-link cards to Waitlist + Users
│  │  │  │  ├─ waitlist/page.tsx      # Live DB query + table
│  │  │  │  └─ users/page.tsx         # Coming Soon placeholder
│  │  │  └─ settings/page.tsx         # User profile card + sign out
│  │  │
│  │  └─ api/
│  │     ├─ auth/[...nextauth]/route.ts
│  │     ├─ waitlist/route.ts          # Public: POST email to waitlist
│  │     └─ admin/waitlist/route.ts    # Admin: GET waitlist entries
│  │
│  ├─ auth/
│  │  ├─ config.ts                    # NextAuth config (providers, adapter, callbacks)
│  │  └─ roles.ts                     # isAdmin(), requireAdmin()
│  │
│  ├─ db/
│  │  ├─ index.ts                     # Re-exports db from @/lib/db
│  │  ├─ schema/
│  │  │  ├─ auth.ts                   # users, accounts, sessions, verificationTokens
│  │  │  └─ waitlist.ts              # waitlist_entries
│  │  └─ migrations/                  # drizzle-kit generated
│  │
│  ├─ components/
│  │  ├─ ui/                          # Button, Card, Input, Badge
│  │  ├─ layout/                      # site-header, site-footer, dashboard-sidebar, dashboard-topbar
│  │  ├─ marketing/                   # hero-section, level-explorer, feature-grid, change-pipeline, product-list, research-findings, cta-section, page-header, waitlist-form, contact-form
│  │  ├─ blog/                        # markdown, post-card, job-analysis-explorer (interactive embed)
│  │  └─ auth/                        # login-form, signup-form
│  │
│  ├─ lib/
│  │  ├─ utils.ts                     # cn() helper (clsx + tailwind-merge)
│  │  ├─ db.ts                        # Dual-driver singleton (pg Pool | Neon HTTP)
│  │  ├─ blog.ts                      # Post registry (POSTS), Markdown loading, [[embed]] markers
│  │  ├─ job-analysis.ts              # Pure logic for the job-postings explorer
│  │  └─ constants.ts                 # SITE, NAV_LINKS, WAITLIST_STATUS
│  │
│  ├─ content/
│  │  ├─ products.ts                  # PRODUCTS, ROADMAP
│  │  └─ blog/                        # <slug>.md per post; data/ holds generated datasets
│  │                                  # To publish: add <slug>.md here and an entry in POSTS (src/lib/blog.ts)
│  │
│  └─ types/
│     ├─ index.ts                     # UserRole enum, WaitlistEntry
│     └─ next-auth.d.ts              # Auth.js module augmentation
│
├─ e2e/
│  ├─ playwright.config.ts
│  ├─ homepage.spec.ts / waitlist.spec.ts
│  └─ auth-flow.spec.ts / dashboard.spec.ts  # TODO: not yet created
│
└─ public/
```

### Route Group Summary

| Group | URL Prefix | Auth Required | Purpose |
|---|---|---|---|
| `(marketing)` | `/` (root) | No | Public conversion pages |
| `(auth)` | `/login`, `/signup` | No (redirect if authed) | Authentication flows |
| `(dashboard)` | `/admin`, `/settings` | Yes | Authenticated admin shell |

---

## 4. Code Quality Guardrails

### 4.1 Server Components vs Client Components

- **Default to Server Components.** Only add `'use client'` at the leaf where interactivity is needed.
- **Data fetching in RSCs:** `async` page/layout components can `await db.select().from(...)` directly. No `useEffect` + `fetch` for initial data.
- **Auth session in RSCs:** Call `auth()` from `@/auth/config` directly. In client components, use `useSession()` from Auth.js React hooks.
- **Push `'use client'` down.** Leaf components, not whole pages or layouts.

### 4.2 Styling Conventions

- CSS custom properties from `globals.css` for all colours: `var(--color-text-primary)`, `var(--color-accent)`, etc. No hardcoded colours.
- Card containers: `rounded-2xl`, subtle border + shadow, consistent padding (`p-6` default, `p-8` hero).
- Responsive: mobile-first. Single column below `md:`, 2-column at `lg:`, 3-column at `xl:`.
- Font stack: Inter/Geist sans-serif; JetBrains Mono for code.

### 4.3 Database Connection (Dual-Driver)

`src/lib/db.ts` exports a Drizzle `db` instance. Under the hood:

| Environment | Driver | Transport |
|---|---|---|
| Local dev / test / build | `pg` (node-postgres) | TCP connection pool |
| Production / Vercel Preview | `@neondatabase/serverless` | HTTP fetch |

The singleton uses `globalThis` caching to survive Next.js hot reloads. See `src/lib/db.ts` for the implementation.

### 4.4 Middleware & Route Protection

Middleware lives at `src/middleware.ts` (Next.js convention, NOT `src/auth/middleware.ts`):

```typescript
export { auth as middleware } from "@/auth/config";

export const config = {
  matcher: [
    "/admin/:path*",
    "/settings/:path*",
    "/api/admin/:path*",
  ],
};
```

- **Whitelist, don't blacklist.** Specify protected routes explicitly. No catch-all matchers.
- Role checks happen inside route handlers and server components, NOT in middleware (keep it lightweight).

### 4.5 General Hygiene

- **No `any` types.** Use Drizzle's `InferSelectModel` / `InferInsertModel` for DB types.
- **No `NEXT_PUBLIC_`** env vars unless genuinely needed (public keys only). Secrets stay server-side.
- **`.env.example`** is the single source of truth for environment config.
- **No emojis in UI.** Lucide React icons only.
- **Accessibility:** Keyboard-navigable, labelled form inputs, WCAG AA colour contrast.

### 4.6 Test-Driven Development

This project is built with TDD: RED (write failing test) → GREEN (minimum code) → REFACTOR (clean up). No application code without a corresponding test.

Tests are **colocated** with source files: `foo.component.test.tsx` next to `foo.tsx`, `bar.route.test.ts` next to `bar/route.ts`. E2E tests live in top-level `e2e/`.

**Test naming conventions:**
- `*.schema.test.ts` — Drizzle schema validation
- `*.component.test.tsx` — UI component rendering
- `*.integration.test.tsx` — Forms with submission/validation
- `*.route.test.ts` — API route handlers
- `*.test.ts` — Pure logic (utilities, guards, config)

**When mocking auth/DB in tests**, use `vi.hoisted()` for mock variables — see [[vitest-mocking-patterns]] for the required pattern and common mock recipes.

**Coverage thresholds:** ≥80% lines, ≥80% branches (excluding generated code and type declarations).

---

## 5. Multi-Agent Role Delegations

During interactive coding sessions, invoke these virtual agent personas:

### 5.1 Architect (_@architect_)
- **Responsibility:** App Router structure, component tree, server/client boundary, data flow
- **Invoke:** Before creating new routes, layouts, or restructuring directories
- **Checks:** RSC vs Client split; async RSC correctness; layout nesting; route group conventions

### 5.2 Dependency Guard (_@depguard_)
- **Responsibility:** Version compatibility, lockfile integrity, bundle size awareness
- **Invoke:** Before adding or upgrading any dependency
- **Checks:** Peer conflicts; ESM/CJS issues; known security advisories; tree-shakeability; Edge Runtime compatibility

### 5.3 Security & Auth Auditor (_@authauditor_)
- **Responsibility:** Auth.js config, middleware matchers, session exposure, Neon connection security
- **Invoke:** After any change to auth config, middleware, auth schema, or `.env` files
- **Checks:** Correct `auth()`/middleware pairing; matcher coverage; session token exposure; Drizzle adapter schema match

Invoke with: `@architect Review the new /app/(dashboard)/admin layout tree.`

---

*Document version: 2.0 · Last updated: 2026-07-13*
*Dependencies: Next.js 16 · Tailwind CSS 4.3 · TypeScript 5.7 · Drizzle ORM 0.45 · Lucide React 1.x · Auth.js v5*
*Testing: Vitest 3.x · Testing Library 16.x · MSW 2.x · Playwright 1.50+ · TDD red→green→refactor*
*Database: Local PostgreSQL (pg) → dev/test · Neon Serverless → prod*
