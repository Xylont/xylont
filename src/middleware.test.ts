import { describe, it, expect, vi } from "vitest";

// Mock auth config to avoid next-auth → next/server import chain (unavailable in jsdom)
vi.mock("@/auth/config", () => ({
  auth: vi.fn(),
}));

import { middleware, config } from "@/middleware";

/**
 * Convert a Next.js matcher pattern to a RegExp for testing.
 * Next.js uses path-to-regexp syntax; we only use `:path*` (zero or more segments).
 * The `/` before `:path*` is part of the optional match: `/admin/:path*` matches `/admin` and `/admin/foo`.
 */
function toRegex(pattern: string): RegExp {
  const escaped = pattern
    .replace(/\/:path\*/g, "(?:/.*)?") // optional path segments
    .replace(/\//g, "\\/");
  return new RegExp("^" + escaped + "$");
}

describe("Middleware", () => {
  describe("middleware export", () => {
    it("exports the auth function as middleware", () => {
      expect(middleware).toBeDefined();
      expect(typeof middleware).toBe("function");
    });
  });

  describe("config.matcher", () => {
    it("protects /admin routes", () => {
      expect(config.matcher).toContain("/admin/:path*");
    });

    it("protects /settings routes", () => {
      expect(config.matcher).toContain("/settings/:path*");
    });

    it("protects /api/admin routes", () => {
      expect(config.matcher).toContain("/api/admin/:path*");
    });

    it("does not protect public routes", () => {
      const isProtected = (path: string) =>
        config.matcher.some((pattern) => toRegex(pattern).test(path));

      expect(isProtected("/")).toBe(false);
      expect(isProtected("/about")).toBe(false);
      expect(isProtected("/platform")).toBe(false);
      expect(isProtected("/contact")).toBe(false);
      expect(isProtected("/waitlist")).toBe(false);
      expect(isProtected("/login")).toBe(false);
      expect(isProtected("/signup")).toBe(false);
      expect(isProtected("/api/waitlist")).toBe(false);
    });

    it("correctly identifies protected routes", () => {
      const isProtected = (path: string) =>
        config.matcher.some((pattern) => toRegex(pattern).test(path));

      expect(isProtected("/admin")).toBe(true);
      expect(isProtected("/admin/users")).toBe(true);
      expect(isProtected("/admin/waitlist")).toBe(true);
      expect(isProtected("/settings")).toBe(true);
      expect(isProtected("/settings/profile")).toBe(true);
      expect(isProtected("/api/admin/waitlist")).toBe(true);
      expect(isProtected("/api/admin/users")).toBe(true);
    });
  });
});
