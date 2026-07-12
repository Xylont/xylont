# claude.md — Xylont Ltd. Web Platform

**Source of Truth · Architecture · Roadmap · Agent Delegations**
Xylont Ltd., Cambridge UK — Explainable AI & Multi-Agent Observability

---

## 1. Tech Stack & Dependency Auditing

### 1.1 Core Runtime

| Layer | Package | Target Version | Notes |
|---|---|---|---|
| Framework | `next` | `^16.2.0` | App Router; React 19 peer dependency; Turbopack default |
| UI Library | `react` / `react-dom` | `^19.0.0` | Required by Next 16; RSC-first architecture |
| Language | `typescript` | `^5.7.0` | Strict mode enabled; use `satisfies` and `const` type parameters |
| Styling | `tailwindcss` | `^4.3.0` | v4 CSS-first configuration (`@theme`); `@import "tailwindcss"` directive; no `tailwind.config.ts` required |
| Icons | `lucide-react` | `^1.0.0` | No emojis anywhere in UI; icon names stable across v1 |

### 1.2 Auth & Data

| Layer | Package | Target Version | Notes |
|---|---|---|---|
| Auth Framework | `next-auth` (Auth.js v5) | `^5.0.0` | Use `@auth/core`, `@auth/drizzle-adapter`; stable v5 |
| ORM | `drizzle-orm` | `^0.45.0` | Type-safe schemas; `drizzle-kit` for migrations; dual-driver (see below) |
| Schema Push | `drizzle-kit` | `^0.35.0` | Dev & prod migration tooling |
| **Local DB Driver** | `pg` (node-postgres) | `^8.13.0` | TCP connection pool; used for **local dev & testing only** |
| **Production DB Driver** | `@neondatabase/serverless` | `^0.10.0` | HTTP-based serverless driver; **production & Vercel preview only** |
| Drizzle Adapters | `drizzle-orm/node-postgres` + `drizzle-orm/neon-http` | — | Drizzle exports driver-specific clients; we swap at runtime based on `NODE_ENV` |

### 1.3 Testing Stack

| Layer | Package | Target Version | Notes |
|---|---|---|---|
| Test Runner | `vitest` | `^3.0.0` | Native ESM; first-class TS; watch mode; `--coverage` via `@vitest/coverage-v8` |
| React Testing | `@testing-library/react` | `^16.0.0` | Render components, fire events, assert DOM state |
| DOM Simulation | `@testing-library/user-event` | `^14.0.0` | Realistic user interaction simulation (type, click, tab) |
| Accessibility | `@testing-library/jest-dom` | `^6.0.0` | Custom matchers: `toBeInTheDocument()`, `toHaveAttribute()` |
| Network Mocking | `msw` | `^2.0.0` | Intercept fetch/HTTP at the network layer; works in Node and browser |
| E2E Browser | `@playwright/test` | `^1.50.0` | Cross-browser critical-path testing (Chromium, Firefox, WebKit) |
| Database (Test) | Local PostgreSQL via `pg` | `^8.13.0` | Each test suite runs against a dedicated local test database; migrations applied before, data cleared after |

### 1.4 Dependency Compatibility Analysis

```
┌──────────────────────────────────────────────────────────────────────────┐
│  Next.js 16  →  React 19 (peer)                                          │
│  Auth.js v5  →  @auth/core 0.37+  →  @auth/drizzle-adapter               │
│  Drizzle     →  drizzle-orm 0.45+                                         │
│                 ├─ DEV/TEST: drizzle-orm/node-postgres → pg (TCP pool)   │
│                 └─ PROD:     drizzle-orm/neon-http → @neondatabase/...   │
│  Neon Driver →  HTTP fetch (not node:pg) → Safe on Edge Runtime          │
│  Local PG    →  Standard TCP pool → Only used in local Node.js runtime   │
│  Tailwind v4 →  CSS-first config (@theme, @import "tailwindcss")         │
│                 →  PostCSS plugin bundled; native CSS cascade layers     │
│  Lucide v1   →  Stable icon API; tree-shakeable named exports            │
└──────────────────────────────────────────────────────────────────────────┘
```

**Critical constraint:** Auth.js v5 `@auth/drizzle-adapter` expects the Drizzle schema to export specific table shapes (`users`, `accounts`, `sessions`, `verificationTokens`). The Neon serverless driver uses HTTP fetch under the hood — it does NOT open long-lived TCP connections. Each query is a standalone HTTP request to Neon's proxy. This means:

- **No connection leaks on edge routes.** Traditional ORMs (Prisma, raw `pg`) open TCP sockets that Vercel Edge Runtime cannot close, causing connection exhaustion. Neon's HTTP driver sidesteps this entirely.
- **Cold starts are faster.** No TCP handshake; the first query is an HTTP round-trip.
- **Trade-off:** HTTP overhead per query. Mitigate with Neon's built-in server-side PgBouncer pooling and by batching queries within a single request lifecycle via Drizzle's `db.transaction()`.

**Peer dependency resolution command:**
```bash
npx npm-check-updates --dep prod,dev --target minor --filter "next,next-auth,@auth/*,drizzle-*,@neondatabase/*,lucide-react,tailwindcss,typescript,@types/*"
```

---

## 2. Multi-Agent Role Delegations

During interactive coding sessions, we invoke three virtual agent personas. Each reviews files, enforces standards, and prevents architectural drift.

### 2.1 Architect (_@architect_)

| Attribute | Detail |
|---|---|
| **Responsibility** | App Router structure, component tree, server/client boundary, data flow |
| **Invoke** | Before creating new routes, layouts, or when restructuring directories |
| **Checks** | Server Components vs Client Components split; correct use of `async` RSCs; layout nesting correctness; route group conventions; no accidental client-side data fetching of sensitive data |
| **Deliverable** | Approves or rejects route/component placement; suggests alternative tree shapes |

### 2.2 Dependency Guard (_@depguard_)

| Attribute | Detail |
|---|---|
| **Responsibility** | Version compatibility, lockfile integrity, bundle size awareness |
| **Invoke** | Before adding or upgrading any dependency |
| **Checks** | Peer dependency conflicts; ESM/CJS dual-export issues; known security advisories; whether a dependency is tree-shakeable; whether it pulls in `node:` built-ins incompatible with Edge Runtime |
| **Deliverable** | Pass/fail with conflict report; alternative package suggestions |

### 2.3 Security & Auth Auditor (_@authauditor_)

| Attribute | Detail |
|---|---|
| **Responsibility** | Auth.js configuration, middleware matchers, session exposure, Neon connection security |
| **Invoke** | After any change to `auth.ts`, `middleware.ts`, `schema/auth.ts`, or `.env` files |
| **Checks** | Correct `auth()` / `middleware` export pairing; protected route matchers not missing new routes; session token not leaked to client components unnecessarily; Drizzle adapter schema matches Auth.js v5 expected shape; RLS-aware query patterns where applicable |
| **Deliverable** | Audit report with severity (CRITICAL / WARN / INFO); suggested fixes inline |

### Agent Invocation Convention

In code review sessions, prefix messages with the agent tag:
```
@architect Review the new /app/(dashboard)/admin layout tree.
@depguard Check lucide-react ^1.0 → ^1.24 changelog for breaking changes.
@authauditor Audit middleware.ts after adding /api/admin/* routes.
```

---

## 3. App Router File Architecture

```
xylont/
├─ .env.local                          # Local PG DATABASE_URL, AUTH_SECRET, AUTH_* (see env vars section)
├─ .env.example                        # Template (safe to commit, no secrets)
├─ next.config.ts
├─ tsconfig.json
├─ drizzle.config.ts                   # drizzle-kit config → Neon
├─ package.json
├─ postcss.config.mjs                  # PostCSS plugin config (Tailwind v4 + autoprefixer)
├─ claude.md                           # ← This document
│
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                    # Root layout: fonts, metadata, global providers
│  │  ├─ page.tsx                      # Homepage (public, high-conversion)
│  │  ├─ loading.tsx                   # Root loading skeleton
│  │  ├─ error.tsx                     # Root error boundary
│  │  ├─ not-found.tsx                 # Custom 404
│  │  ├─ globals.css                   # Tailwind v4 @import + @theme custom properties
│  │  │
│  │  ├─ (marketing)/                  # Route group — public-facing pages
│  │  │  ├─ layout.tsx                 # Marketing shell (nav, footer)
│  │  │  ├─ page.tsx                   # Re-export or redirect (handled by root page)
│  │  │  ├─ about/
│  │  │  │  └─ page.tsx
│  │  │  ├─ platform/
│  │  │  │  └─ page.tsx               # XAI platform overview (public)
│  │  │  ├─ waitlist/
│  │  │  │  └─ page.tsx               # Waitlist signup form
│  │  │  └─ contact/
│  │  │     └─ page.tsx
│  │  │
│  │  ├─ (auth)/                       # Route group — auth pages
│  │  │  ├─ layout.tsx                 # Centered card layout (minimal chrome)
│  │  │  ├─ login/
│  │  │  │  └─ page.tsx
│  │  │  ├─ signup/
│  │  │  │  └─ page.tsx
│  │  │  └─ verify-request/
│  │  │     └─ page.tsx               # "Check your email" screen
│  │  │
│  │  ├─ (dashboard)/                  # Route group — authenticated only
│  │  │  ├─ layout.tsx                 # Dashboard shell (sidebar, topbar)
│  │  │  ├─ page.tsx                   # Redirect or overview
│  │  │  ├─ admin/
│  │  │  │  ├─ layout.tsx             # Admin-specific shell (role-gated)
│  │  │  │  ├─ page.tsx               # Admin dashboard
│  │  │  │  ├─ users/
│  │  │  │  │  └─ page.tsx
│  │  │  │  └─ waitlist/
│  │  │  │     └─ page.tsx            # Waitlist management
│  │  │  └─ settings/
│  │  │     └─ page.tsx
│  │  │
│  │  └─ api/
│  │     ├─ auth/
│  │     │  └─ [...nextauth]/
│  │     │     └─ route.ts            # Auth.js v5 API route handler
│  │     ├─ waitlist/
│  │     │  └─ route.ts               # Public: submit email to waitlist
│  │     └─ admin/
│  │        └─ waitlist/
│  │           └─ route.ts            # Admin: list/export waitlist entries
│  │
│  ├─ auth/
│  │  ├─ config.ts                    # Auth.js v5 configuration (providers, adapter, callbacks)
│  │  ├─ middleware.ts                # Edge middleware (matcher config + auth check)
│  │  └─ roles.ts                     # Role enum & guards (USER, ADMIN, SUPER_ADMIN)
│  │
│  ├─ db/
│  │  ├─ index.ts                     # Dual-driver db singleton (local pg → Neon, per NODE_ENV)
│  │  ├─ schema/
│  │  │  ├─ index.ts                  # Barrel export of all schemas
│  │  │  ├─ auth.ts                   # users, accounts, sessions, verificationTokens
│  │  │  └─ waitlist.ts              # waitlist_entries
│  │  └─ migrations/                  # Auto-generated by drizzle-kit
│  │     └─ ...
│  │
│  ├─ components/
│  │  ├─ ui/                          # Primitives (Button, Card, Input, Badge, etc.)
│  │  ├─ layout/
│  │  │  ├─ site-header.tsx           # Public nav
│  │  │  ├─ site-footer.tsx           # Public footer
│  │  │  ├─ dashboard-sidebar.tsx     # Authenticated sidebar nav
│  │  │  └─ dashboard-topbar.tsx      # Authenticated top bar
│  │  ├─ marketing/
│  │  │  ├─ hero-section.tsx
│  │  │  ├─ feature-grid.tsx
│  │  │  ├─ waitlist-form.tsx
│  │  │  └─ trust-signals.tsx
│  │  └─ auth/
│  │     ├─ login-form.tsx
│  │     └─ signup-form.tsx
│  │
│  ├─ lib/
│  │  ├─ utils.ts                     # cn() helper (clsx + tailwind-merge)
│  │  ├─ db.ts                        # Dual-driver connection: local pg Pool (dev/test) or Neon HTTP (prod)
│  │  └─ constants.ts                 # Site-wide constants (company name, nav links)
│  │
│  └─ types/
│     ├─ index.ts                     # Shared TypeScript types
│     └─ next-auth.d.ts              # Auth.js module augmentation (session, user, JWT)
│
├─ public/
│  ├─ images/
│  │  └─ ...
│  └─ fonts/
│     └─ ...
│
├─ e2e/                                # Playwright E2E tests
│  ├─ playwright.config.ts
│  ├─ homepage.spec.ts
│  ├─ waitlist.spec.ts
│  ├─ auth-flow.spec.ts
│  └─ dashboard.spec.ts
│
└─ vitest.config.ts                    # Vitest configuration
```

### Route Group Summary

| Group | URL Prefix | Auth Required | Purpose |
|---|---|---|---|
| `(marketing)` | `/` (root) | No | Public conversion pages |
| `(auth)` | `/login`, `/signup` | No (redirect if authenticated) | Authentication flows |
| `(dashboard)` | `/admin`, `/settings` | Yes | Authenticated user/enterprise shell |

**Routing rule:** All product workspaces, dashboards, and admin panels live inside `(dashboard)`. The root `/` and all marketing pages are public. There is no product workspace at `/app` or `/workspace` in Phase 1 — those will be built behind auth in Phase 3+.

---

## 4. Feature Implementation Roadmap

### Phase 1 — High-Conversion Homepage

**Aim:** Establish Xylont's online presence as the definitive market leader in Explainable AI and Multi-Agent Observability. Capture qualified leads via a waitlist.

**Objectives:**
- Public-facing, SEO-optimised, responsive marketing site
- Hero section articulating the XAI + Multi-Agent Observability value proposition
- Feature/benefit grid explaining the platform's differentiation
- Social proof / trust signals (backed by Cambridge, team credentials, partner logos if available)
- Waitlist signup form → writes to Neon `waitlist_entries` table
- Contact page with form
- About page with company story and mission

**TDD approach:** Every marketing component is built red→green→refactor. Component tests assert content, CTAs, responsive classes. Form integration tests assert validation, submit payload, and success/error states. No `.tsx` file is created before its `*.test.tsx` / `*.integration.test.tsx` counterpart.

**Guardrails:**
- No product dashboards, workspaces, or "Log In to Your Workspace" links visible
- Any "Under Construction / Enterprise Access" page must be gated behind auth
- Waitlist CTA is the primary conversion goal
- All pages responsive (mobile-first), dark/light mode aware

**Key files:**
`src/app/page.tsx`, `src/app/(marketing)/*/`, `src/components/marketing/*`

---

### Phase 2 — NextAuth.js & Neon DB Core Setup

**Aim:** Deploy a secure, serverless-optimised authentication layer and database foundation.

**Objectives:**
- Auth.js v5 configured with email (magic link) provider + optional OAuth (Google, GitHub)
- Drizzle ORM schemas for `users`, `accounts`, `sessions`, `verificationTokens`
- `@auth/drizzle-adapter` wired correctly to the dual-driver `db` instance
- Edge-compatible middleware protecting `(dashboard)` and `/api/admin/*` routes
- Dual-driver connection (`src/lib/db.ts`) — `pg` Pool for local dev/test, Neon HTTP for production
- Database migrations generated and applied via `drizzle-kit` against local PostgreSQL (dev) and Neon (prod)
- `.env.local` setup with `DATABASE_URL` (local PG), `AUTH_SECRET`, `AUTH_GOOGLE_ID`
- Role enum seeded: `USER`, `ADMIN`

**TDD approach:** Schema tests first (assert table shape, column types, constraints). Auth config unit tests verify JWT claims and session shape. API route integration tests assert status codes and auth header handling. Middleware integration tests verify route protection. Code written only after each test fails.

**Key files:**
`src/auth/config.ts`, `src/auth/middleware.ts`, `src/db/schema/auth.ts`, `src/db/index.ts`, `src/lib/db.ts`, `src/app/api/auth/[...nextauth]/route.ts`

---

### Phase 3 — Secure Admin/Enterprise Dashboard Shell

**Aim:** Provide authenticated users (with role-gating) access to admin tools and an enterprise portal shell. Nothing public.

**Objectives:**
- Dashboard sidebar layout with navigation (Admin Home, Waitlist Management, Settings)
- Role-based route protection (`ADMIN` role required for `/admin/*`)
- Admin waitlist management page: view, filter, export entries
- Settings page (user profile, change email, basic account management)
- Enterprise "Under Construction" placeholder pages for future workspace modules

**TDD approach:** Role-guard tests written before guard implementation. Admin page integration tests assert data visibility rules. E2E Playwright tests cover the critical auth → dashboard journey. Dashboard component tests assert layout and navigation items.

**Guardrails:**
- Dashboard routes hidden from unauthenticated navigation — no links in public header/footer
- API routes under `/api/admin/*` enforce session + role check server-side
- No product functionality exposed; placeholder states clearly indicate "Coming Soon"

**Key files:**
`src/app/(dashboard)/*/`, `src/components/layout/dashboard-*`, `src/auth/roles.ts`

---

## 5. Code Quality Guardrails

### 5.1 Server Components vs Client Components

```
                    ┌──────────────────────┐
                    │   Is it interactive?  │
                    │ (useState, onClick,   │
                    │  useEffect, etc.)?    │
                    └──────────┬───────────┘
                               │
              ┌────────────────┼────────────────┐
              │ YES            │                │ NO
              ▼                │                ▼
    ┌─────────────────┐       │     ┌──────────────────────┐
    │ CLIENT COMPONENT │       │     │  SERVER COMPONENT    │
    │ 'use client'     │       │     │  (default, async OK) │
    │                  │       │     │                      │
    │ Can:             │       │     │  Can:                │
    │ • Hooks          │       │     │  • async data fetch  │
    │ • Event handlers │       │     │  • direct DB queries │
    │ • Browser APIs   │       │     │  • server-only deps  │
    │                  │       │     │                      │
    │ Cannot:          │       │     │  Cannot:             │
    │ • async function │       │     │  • hooks             │
    │ • direct DB call │       │     │  • event handlers    │
    │ • server imports │       │     │  • browser APIs      │
    └─────────────────┘       │     └──────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │  RULE: Push 'use client' as   │
              │  far down the tree as possible│
              │  — leaf components, not whole │
              │  pages or layouts             │
              └───────────────────────────────┘
```

- **Default to Server Components.** Only add `'use client'` at the leaf where interactivity is needed.
- **Data fetching in RSCs:** `async` page/layout components can `await db.select().from(...)` directly. No `useEffect` + `fetch` for initial data.
- **Auth session in RSCs:** Call `auth()` from `src/auth/config.ts` directly in server components. In client components, use `useSession()` from Auth.js React hooks.

### 5.2 Styling Tokens & Theming

Tailwind v4 uses CSS-first configuration. Custom design tokens are defined via `@theme` in `globals.css` — no `tailwind.config.ts` required.

```css
/* globals.css — Tailwind v4 + custom design tokens */
@import "tailwindcss";

/* Light mode (default) */
:root {
  --color-bg-primary:    #ffffff;
  --color-bg-secondary:  #f8fafc;
  --color-text-primary:  #0f172a;
  --color-text-muted:    #64748b;
  --color-accent:        #7c3aed;  /* Deep violet — techy, premium */
  --color-accent-hover:  #6d28d9;
  --color-border:        #e2e8f0;
  --color-card-bg:       #ffffff;
  --color-card-shadow:   0 1px 3px rgba(0,0,0,0.08);
}

/* Dark mode — Tailwind v4: .dark class or prefers-color-scheme */
.dark {
  --color-bg-primary:    #0b0f19;
  --color-bg-secondary:  #131927;
  --color-text-primary:  #f1f5f9;
  --color-text-muted:    #94a3b8;
  --color-accent:        #a78bfa;
  --color-accent-hover:  #c4b5fd;
  --color-border:        #1e293b;
  --color-card-bg:       #1a1f2e;
  --color-card-shadow:   0 1px 3px rgba(0,0,0,0.3);
}

/* Optional: extend Tailwind's theme with custom tokens via @theme */
@theme {
  --font-sans: 'Inter', 'Geist', ui-sans-serif, system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}
```

- **No hardcoded colours** in component markup. Use semantic Tailwind classes or CSS custom property references.
- **Typography:** Clean sans-serif stack — Inter or Geist as primary font. Monospace (JetBrains Mono) for code snippets or technical labels.
- **Card containers:** `rounded-2xl`, subtle border + shadow, consistent padding scale (`p-6` default, `p-8` hero).
- **Responsive grid:** Mobile-first. Single column below `md:`, 2-column at `lg:`, 3-column at `xl:`.

### 5.3 Database Connection Pattern (Dual-Driver)

The project uses **two different PostgreSQL drivers** depending on the environment. Both produce a Drizzle ORM `db` instance — the rest of the application (components, API routes, Auth.js adapter) never knows which driver is underneath.

| Environment | Driver | Transport | Why |
|---|---|---|---|
| **Local dev** (`npm run dev`) | `pg` (node-postgres) | TCP connection pool | Fast local iteration; standard PostgreSQL tooling; no HTTP overhead |
| **Local build** (`next build`) | `pg` (node-postgres) | TCP connection pool | `NODE_ENV=production` but `VERCEL_ENV` is unset → stays on local pg |
| **Local test** (`npx vitest`) | `pg` (node-postgres) | TCP connection pool | Tests run against a local test database; pool resets between suites |
| **Production** (Vercel) | `@neondatabase/serverless` | HTTP fetch | `VERCEL_ENV=production` triggers Neon HTTP driver |
| **Vercel Preview** | `@neondatabase/serverless` | HTTP fetch | `VERCEL_ENV=preview` triggers Neon HTTP driver; auto-provisioned branch |

**Driver selection key:** `!!process.env.VERCEL_ENV` — set automatically by Vercel; absent in all local environments. Do NOT use `NODE_ENV` to switch drivers, because `next build` sets `NODE_ENV=production` even on local machines.

```typescript
// src/lib/db.ts — DUAL-DRIVER SINGLETON
//
// DEV/TEST (NODE_ENV !== 'production'):
//   Uses pg Pool + drizzle-orm/node-postgres → local PostgreSQL
//   DATABASE_URL=postgresql://localhost:5432/xylont_dev
//
// PRODUCTION (NODE_ENV === 'production'):
//   Uses @neondatabase/serverless + drizzle-orm/neon-http → Neon
//   DATABASE_URL=postgresql://user:pass@ep-xxxx.neon.tech/xylont?sslmode=require

import { Pool } from 'pg';
import { drizzle as drizzlePg } from 'drizzle-orm/node-postgres';
import { neon } from '@neondatabase/serverless';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';
import * as schema from '@/db/schema';

const isProduction = process.env.NODE_ENV === 'production';

// Cache in development (Next.js hot reloads reuse the same pool/connection)
const globalForDb = globalThis as unknown as {
  pgPool: Pool | undefined;
  neonSql: ReturnType<typeof neon> | undefined;
  db: ReturnType<typeof drizzlePg> | ReturnType<typeof drizzleNeon> | undefined;
};

function getDb() {
  if (globalForDb.db) return globalForDb.db;

  if (isProduction) {
    // ── PRODUCTION: Neon HTTP driver ──────────────────────────
    const sql = neon(process.env.DATABASE_URL!);
    globalForDb.neonSql = sql;
    globalForDb.db = drizzleNeon(sql, { schema });
  } else {
    // ── DEV/TEST: Local pg Pool ───────────────────────────────
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,               // Max 10 concurrent TCP connections
      idleTimeoutMillis: 30000,
    });
    globalForDb.pgPool = pool;
    globalForDb.db = drizzlePg(pool, { schema });
  }

  return globalForDb.db;
}

export const db = getDb();

// For raw SQL queries (migrations, seeding, debugging)
export function getPool(): Pool {
  if (isProduction) {
    throw new Error('Raw pool not available in production — use db.execute() or Neon SQL');
  }
  if (!globalForDb.pgPool) {
    globalForDb.pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30000,
    });
  }
  return globalForDb.pgPool;
}
```

**Why local PostgreSQL for dev/test:**

- **Speed.** No network round-trip to Neon's proxy. Queries hit `localhost:5432` — sub-millisecond latency for TDD loops.
- **Tooling.** `psql`, `pg_dump`, `pg_restore`, and GUI tools (pgAdmin, DBeaver) connect directly. No Neon dashboard needed during development.
- **Isolation.** Tests run against a dedicated `xylont_test` database. Each suite resets its data. No risk of polluting a shared Neon branch.
- **Cost.** Neon's free tier has compute-hour limits. Running hundreds of TDD iterations against a remote Neon instance burns those hours for no reason.
- **Offline.** Development and testing work without an internet connection.

**Why Neon for production:**

- **Edge compatibility.** Neon's HTTP driver is the only PostgreSQL driver that works on Vercel Edge Runtime (no TCP sockets).
- **Serverless scaling.** Neon scales-to-zero when idle and spins up on demand. No connection pooling config to manage — their server-side PgBouncer handles it.
- **Branching.** Vercel Integration auto-provisions a Neon branch per preview deployment. Each PR gets an isolated database.
- **No connection leaks.** See Technical Summary below — HTTP request/response model means no orphaned TCP connections.

**Key invariant:** The Auth.js `@auth/drizzle-adapter` and all application code import `db` from `@/lib/db`. They never import `pg` or `@neondatabase/serverless` directly. The driver swap is invisible to the rest of the codebase.

### 5.4 Middleware & Route Protection

```typescript
// src/auth/middleware.ts
export { auth as middleware } from '@/auth/config';

export const config = {
  matcher: [
    '/admin/:path*',        // Dashboard & admin routes
    '/settings/:path*',     // User settings
    '/api/admin/:path*',    // Admin API routes
  ],
};
```

- Auth.js v5 middleware uses the Edge-compatible `auth()` export.
- **Whitelist, don't blacklist.** Specify protected routes explicitly in `matcher`. Do not use a catch-all with exclusions — it's too easy to accidentally expose a new route.
- Role checks happen inside route handlers and server components, NOT in middleware (middleware runs on every matched request; keep it lightweight).

### 5.5 General Hygiene

- **No `any` types.** Use Drizzle's `InferSelectModel` / `InferInsertModel` for DB types.
- **No client-side environment variables** prefixed `NEXT_PUBLIC_` unless genuinely needed (public keys only). Auth secrets, DB URLs, and API keys stay server-side.
- **`.env.example`** must list every required variable with a comment, no real values. This is our single source of truth for environment configuration.
- **No emojis in UI.** Use Lucide React icons exclusively for visual elements.
- **Accessibility:** All interactive elements must be keyboard-navigable. Form inputs must have associated labels. Colour contrast must meet WCAG AA minimum.

### 5.6 Test-Driven Development (TDD)

**This project is built with TDD. No application code is written before its corresponding test.**

#### Testing Stack

| Layer | Tool | Purpose |
|---|---|---|
| Unit / Integration | `vitest` `^3.0` | Fast, native ESM test runner; first-class TypeScript support |
| React Component | `@testing-library/react` `^16.0` | Render components, assert DOM, simulate user interaction |
| API Routes | `vitest` + `node-mocks-http` | Test route handlers in isolation without a running server |
| Auth Flow | `vitest` + `@auth/testing` | Verify session creation, middleware protection, role guards |
| Database Queries | `vitest` + Neon branch per test suite | Each test suite gets a fresh Neon database branch; migrations run before, branch dropped after |
| E2E / Smoke | `playwright` `^1.50` | Cross-browser critical-path tests (homepage loads, waitlist submits, auth flow works) |
| Network Mocking | `msw` `^2.0` | Intercept and mock HTTP requests in integration tests |

#### TDD Cycle (Red → Green → Refactor)

```
┌──────────────────────────────────────────────────┐
│  1. RED    — Write a FAILING test first           │
│             (assert behaviour, not implementation)│
│                          │                        │
│                          ▼                        │
│  2. GREEN  — Write the MINIMUM code to pass       │
│             (no abstraction until tested)         │
│                          │                        │
│                          ▼                        │
│  3. REFACTOR — Clean up, extract helpers,         │
│                optimise, remove duplication       │
│                (tests must stay GREEN)            │
└──────────────────────────────────────────────────┘
```

#### What Must Be Tested

| Concern | Test Type | Convention |
|---|---|---|
| Drizzle schemas | Unit | `*.schema.test.ts` — validates column types, defaults, constraints, index definitions |
| Utility functions | Unit | `*.test.ts` — pure function input/output; no mocking needed |
| UI primitives (Button, Card, Input) | Component | `*.component.test.tsx` — renders, fires events, respects variants |
| Marketing sections (Hero, Features) | Component | `*.component.test.tsx` — content rendered, CTAs present, responsive class applied |
| Forms (waitlist, login, signup) | Integration | `*.integration.test.tsx` — validation errors, submit payload, success/error states |
| API route handlers | Integration | `*.route.test.ts` — HTTP method, status codes, response body shape, auth header handling |
| Auth.js config & callbacks | Unit | `*.auth.test.ts` — JWT claims, session shape, adapter round-trip |
| Middleware matchers | Integration | `*.middleware.test.ts` — protected routes redirect, public routes pass through |
| Role guards | Integration | `*.roles.test.ts` — ADMIN access granted, USER access denied |
| Critical user journeys | E2E | `*.e2e.ts` — homepage → waitlist signup; login → admin dashboard; 404 handling |

#### File Organisation

Tests are **colocated** with the source files they verify:

```
src/
├─ lib/
│  ├─ utils.ts
│  └─ utils.test.ts                  # ← Colocated unit test
├─ db/
│  └─ schema/
│     ├─ auth.ts
│     └─ auth.schema.test.ts         # ← Colocated schema test
├─ components/
│  ├─ ui/
│  │  ├─ button.tsx
│  │  └─ button.component.test.tsx   # ← Colocated component test
│  └─ marketing/
│     ├─ waitlist-form.tsx
│     └─ waitlist-form.integration.test.tsx
└─ app/
   └─ api/
      └─ waitlist/
         ├─ route.ts
         └─ route.test.ts            # ← Colocated route test
```

E2E tests live in a top-level `e2e/` directory with Playwright config:

```
e2e/
├─ playwright.config.ts
├─ homepage.spec.ts
├─ waitlist.spec.ts
├─ auth-flow.spec.ts
└─ dashboard.spec.ts
```

#### Test Commands

```bash
# Run all unit & integration tests (watch mode in dev)
npx vitest

# Run once (CI mode)
npx vitest run

# Run a single test file
npx vitest src/components/marketing/waitlist-form.integration.test.tsx

# Run with coverage
npx vitest run --coverage

# Run E2E tests
npx playwright test

# Run a single E2E spec
npx playwright test homepage.spec.ts

# Run E2E in a specific browser
npx playwright test --project=chromium
```

#### TDD Enforcement Rules

- **Phase 1 (Homepage):** Every marketing component gets a component test _before_ the `.tsx` file is created. The test asserts content structure, CTA presence, and responsive class application. The component is complete when tests pass.
- **Phase 2 (Auth + DB):** Schema tests come first — assert table shape, column types, and index definitions. Then write auth config tests that verify `auth()` returns the correct session shape. Then implement. API route tests assert status codes and response bodies before the handler is written.
- **Phase 3 (Dashboard):** Role-guard tests are written before the guard implementation. Admin page tests assert data visibility rules before the pages are built. E2E tests cover the critical auth → dashboard journey.
- **Refactoring:** Any refactor (rename, extract, restructure) is safe if tests stay green. If a refactor breaks a test, fix the test _only_ if the behaviour changed — never weaken a test to match broken code.
- **No PR merges without passing tests.** CI runs `npx vitest run --coverage` and `npx playwright test` on every PR. Coverage thresholds: ≥80% lines, ≥80% branches for `src/` excluding generated code and type declarations.

---

## Technical Summary: Database Strategy & Auth Configuration

### Dual-Environment Database Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        LOCAL DEVELOPMENT                            │
│                                                                     │
│  ┌──────────┐     ┌──────────────┐     ┌────────────────────┐      │
│  │ Browser   │────▶│  Next.js     │────▶│  Local PostgreSQL  │      │
│  │ (Client)  │     │  (Node.js)   │     │  localhost:5432    │      │
│  └──────────┘     └──────┬───────┘     │  xylont_dev         │      │
│                          │             │  xylont_test        │      │
│                   ┌──────▼───────┐     └────────────────────┘      │
│                   │  Drizzle ORM  │           TCP :5432             │
│                   │  (pg Pool)    │                                 │
│                   └──────────────┘                                 │
│                                                                     │
│  Driver: pg (node-postgres) · Transport: TCP · Pool: 10 connections │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                        PRODUCTION (Vercel)                          │
│                                                                     │
│  ┌──────────┐     ┌──────────────┐     ┌──────────────────┐        │
│  │ Browser   │────▶│  Next.js     │────▶│  Neon Proxy      │        │
│  │ (Client)  │     │  (Edge/Node) │     │  (HTTP endpoint) │        │
│  └──────────┘     └──────┬───────┘     └────────┬─────────┘        │
│                          │                       │                  │
│                   ┌──────▼───────┐        ┌──────▼─────────┐       │
│                   │  Drizzle ORM  │        │  Neon           │       │
│                   │  (Neon HTTP)  │───────▶│  PostgreSQL     │       │
│                   │  + Auth.js    │  HTTP  │  (serverless)   │       │
│                   └──────────────┘        └─────────────────┘       │
│                                                                     │
│  Driver: @neondatabase/serverless · Transport: HTTP · Pool: managed │
└─────────────────────────────────────────────────────────────────────┘
```

### How the Driver Swap Works

```
┌──────────────────────────────────────────────────────────────┐
│  import { db } from '@/lib/db';  // ← Every module uses this  │
│                                                              │
│  // The db object is ALWAYS a Drizzle instance.              │
│  // What changes underneath is invisible:                    │
│  //                                                          │
│  //   NODE_ENV !== 'production'  →  drizzle(pgPool, schema)  │
│  //   NODE_ENV === 'production'  →  drizzle(neonSql, schema) │
│  //                                                          │
│  // Auth.js adapter:                                         │
│  //   import { db } from '@/lib/db';                         │
│  //   DrizzleAdapter(db, authSchema)  ← works with either    │
└──────────────────────────────────────────────────────────────┘
```

### Production: Auth.js + Neon

### Connection Lifecycle

1. **Request arrives** → Next.js Edge Runtime or Node.js Serverless function spins up.
2. **`auth()` is called** (middleware or server component) → Auth.js reads/writes session via `@auth/drizzle-adapter`.
3. **Drizzle adapter queries** → `db.select()`, `db.insert()`, etc. → calls `neon()` HTTP driver.
4. **HTTP request to Neon proxy** → Neon's built-in PgBouncer routes the query to a warm PostgreSQL instance.
5. **Response returns** → HTTP connection closes. No TCP socket lingers. No pool exhaustion.

### Why This Doesn't Leak Connections

| Concern | Resolution |
|---|---|
| **TCP connection exhaustion** | Neon driver uses HTTP, not TCP. Each query is a self-contained HTTP request/response. No persistent sockets. |
| **Too many concurrent queries** | Neon's server-side PgBouncer queues and multiplexes connections to PostgreSQL. The HTTP endpoint is the throttle point. |
| **Cold start overhead** | No TCP handshake. HTTP/2 multiplexing reduces latency. Neon keeps PostgreSQL instances warm. |
| **Dev hot-reload creating N clients** | `globalThis` singleton (see §5.3) ensures exactly one `neon()` instance and one `drizzle()` instance per process lifetime. |
| **Auth.js session reads on every request** | Session tokens are looked up via JWT (stateless) or database (single-row indexed lookup). Not expensive. Use JWT strategy in production to eliminate DB round-trip for session reads. |

### Required Environment Variables

```bash
# ─── .env.local (NEVER COMMIT) ─────────────────────────────────
# Local development & testing — connects to local PostgreSQL

# Local PostgreSQL (dev + test)
DATABASE_URL="postgresql://postgres:password@localhost:5432/xylont_dev"
DATABASE_TEST_URL="postgresql://postgres:password@localhost:5432/xylont_test"

AUTH_SECRET="openssl rand -base64 32 output"    # Used to encrypt cookies & JWTs
AUTH_URL="http://localhost:3000"                 # Canonical URL in dev

# OAuth providers (optional, Phase 2)
AUTH_GOOGLE_ID="..."
AUTH_GOOGLE_SECRET="..."
AUTH_GITHUB_ID="..."
AUTH_GITHUB_SECRET="..."

# Email provider (magic link)
EMAIL_SERVER="smtp://localhost:1025"             # e.g. Mailpit for local email testing
EMAIL_FROM="noreply@xylont.com"
```

```bash
# ─── Vercel Environment Variables (set via Vercel Dashboard) ──
# Production & Preview deployments — Neon auto-provisioned

# Neon PostgreSQL (auto-set by Vercel + Neon Integration)
DATABASE_URL="postgresql://user:pass@ep-xxxx.us-east-2.aws.neon.tech/xylont?sslmode=require"
DATABASE_URL_POOLED="postgresql://user:pass@ep-xxxx-pooler.us-east-2.aws.neon.tech/xylont?sslmode=require"

AUTH_SECRET="..."                                 # Same value as prod secret
AUTH_URL="https://xylont.com"                     # Canonical production URL

# OAuth providers (production credentials)
AUTH_GOOGLE_ID="..."
AUTH_GOOGLE_SECRET="..."
AUTH_GITHUB_ID="..."
AUTH_GITHUB_SECRET="..."

# Email provider (production)
EMAIL_SERVER="smtps://..."
EMAIL_FROM="noreply@xylont.com"
```

**`DATABASE_URL`** changes meaning by environment:
- **Local dev/test** → `postgresql://localhost:5432/xylont_dev` — standard PostgreSQL connection string; `pg` Pool connects via TCP
- **Production/Preview** → Neon connection string (auto-set by Vercel Integration) — `@neondatabase/serverless` connects via HTTP

**`DATABASE_URL_POOLED`** (Neon-only) uses Neon's PgBouncer endpoint (`-pooler` suffix). Used exclusively by `drizzle-kit` CLI for migrations against the Neon instance — the CLI runs on Node.js and benefits from pooled TCP connections. Never used at application runtime.

**`DATABASE_TEST_URL`** is only set locally. Vitest uses it to connect to `xylont_test`. Each test suite runs migrations, executes tests, then truncates all tables.

---

*Document version: 1.3 · Last updated: 2026-07-12 · Maintained by: Xylont Engineering*
*Dependency baseline: Next.js 16 · Tailwind CSS 4.3 · TypeScript 5.7 · Drizzle ORM 0.45 · Lucide React 1.x · Auth.js v5*
*Testing baseline: Vitest 3.x · Testing Library 16.x · MSW 2.x · Playwright 1.50+ · TDD red→green→refactor*
*Database: Local PostgreSQL (dev/test) → pg driver · Neon Serverless (prod) → @neondatabase/serverless*
