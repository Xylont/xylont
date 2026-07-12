// src/lib/db.ts — DUAL-DRIVER SINGLETON
//
// DEV/TEST (NODE_ENV !== 'production'):
//   Uses pg Pool + drizzle-orm/node-postgres → local PostgreSQL
//   DATABASE_URL=postgresql://localhost:5432/xylont_dev
//
// PRODUCTION (NODE_ENV === 'production'):
//   Uses @neondatabase/serverless + drizzle-orm/neon-http → Neon
//   DATABASE_URL=postgresql://user:pass@ep-xxxx.neon.tech/xylont?sslmode=require

import { Pool } from "pg";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";

// Detect if we're running on Vercel (production/preview deployment).
// VERCEL_ENV is set automatically by Vercel; absent in local dev/builds.
// During `next build` locally, NODE_ENV=production but VERCEL_ENV is unset,
// so we correctly use the local pg driver for build-time page generation.
const isVercel = !!process.env.VERCEL_ENV;

// Cache in development (Next.js hot reloads reuse the same pool/connection)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const globalForDb = globalThis as any;

function getDb() {
  if (globalForDb.db) return globalForDb.db;

  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is not set. Create a .env.local file with your database connection string."
    );
  }

  if (isVercel) {
    // ── VERCEL PRODUCTION: Neon HTTP driver ───────────────────
    const sql = neon(databaseUrl);
    globalForDb.neonSql = sql;
    globalForDb.db = drizzleNeon(sql, { schema });
  } else {
    // ── LOCAL DEV/TEST/BUILD: pg Pool ─────────────────────────
    const pool = new Pool({
      connectionString: databaseUrl,
      max: 10,
      idleTimeoutMillis: 30000,
    });
    globalForDb.pgPool = pool;
    globalForDb.db = drizzlePg(pool, { schema });
  }

  return globalForDb.db;
}

export const db = getDb();

// For raw SQL queries (migrations, seeding, debugging) — dev only
export function getPool(): Pool {
  if (isVercel) {
    throw new Error(
      "Raw pool not available on Vercel — use db.execute() or Neon SQL"
    );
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
