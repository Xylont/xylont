import { describe, it, expect, vi } from "vitest";

// ── Module mocks — applied before config.ts is imported ──────────────
// These prevent next-auth from internally importing next/server (unavailable in jsdom).

// vi.hoisted ensures capturedConfig is available before vi.mock factories run
const { capturedConfig } = vi.hoisted(() => {
  const capturedConfig = {} as Record<string, unknown>;
  return { capturedConfig };
});

vi.mock("next-auth", () => ({
  default: vi.fn((config: Record<string, unknown>) => {
    Object.assign(capturedConfig, config);
    return {
      auth: vi.fn(),
      handlers: { GET: vi.fn(), POST: vi.fn() },
      signIn: vi.fn(),
      signOut: vi.fn(),
    };
  }),
}));

vi.mock("@auth/drizzle-adapter", () => ({
  DrizzleAdapter: vi.fn(() => ({})),
}));

vi.mock("@/lib/db", () => ({
  db: {},
}));

vi.mock("@/db/schema/auth", () => ({
  users: { name: "users" },
  accounts: { name: "accounts" },
  sessions: { name: "sessions" },
  verificationTokens: { name: "verificationTokens" },
}));

vi.mock("next-auth/providers/email", () => ({
  default: vi.fn((config: unknown) => ({ ...(config as object), id: "email" })),
}));

vi.mock("next-auth/providers/google", () => ({
  default: vi.fn((config: unknown) => ({ ...(config as object), id: "google" })),
}));

vi.mock("next-auth/providers/github", () => ({
  default: vi.fn((config: unknown) => ({ ...(config as object), id: "github" })),
}));

// ── Now safe to import ──────────────────────────────────────────────
import { auth, handlers, signIn, signOut } from "@/auth/config";

describe("Auth config", () => {
  describe("exports", () => {
    it("exports auth as a function", () => {
      expect(auth).toBeDefined();
      expect(typeof auth).toBe("function");
    });

    it("exports handlers with GET and POST", () => {
      expect(handlers).toBeDefined();
      expect(handlers.GET).toBeDefined();
      expect(typeof handlers.GET).toBe("function");
      expect(handlers.POST).toBeDefined();
      expect(typeof handlers.POST).toBe("function");
    });

    it("exports signIn", () => {
      expect(signIn).toBeDefined();
      expect(typeof signIn).toBe("function");
    });

    it("exports signOut", () => {
      expect(signOut).toBeDefined();
      expect(typeof signOut).toBe("function");
    });

    it("configures session strategy as jwt", () => {
      expect(capturedConfig.session).toEqual({ strategy: "jwt" });
    });
  });

  describe("jwt callback", () => {
    const jwtCb = (capturedConfig.callbacks as Record<string, Function>)?.jwt;

    it("is defined", () => {
      expect(jwtCb).toBeDefined();
      expect(typeof jwtCb).toBe("function");
    });

    it("maps user.id and user.role to token when user is present", async () => {
      const token = { sub: "existing" } as Record<string, unknown>;
      const user = {
        id: "user-abc-123",
        role: "ADMIN",
        email: "admin@example.com",
      };

      const result = await jwtCb({ token, user });

      expect(result.id).toBe("user-abc-123");
      expect(result.role).toBe("ADMIN");
    });

    it("defaults role to USER when user.role is missing", async () => {
      const token = {} as Record<string, unknown>;
      const user = { id: "user-no-role", email: "user@example.com" };

      const result = await jwtCb({ token, user });

      expect(result.id).toBe("user-no-role");
      expect(result.role).toBe("USER");
    });

    it("passes through token unchanged when no user is provided", async () => {
      const token = { id: "existing-id", role: "ADMIN" };

      const result = await jwtCb({ token });

      // JWT callback mutates and returns the same token object
      expect(result.id).toBe("existing-id");
      expect(result.role).toBe("ADMIN");
    });
  });

  describe("session callback", () => {
    const sessionCb = (capturedConfig.callbacks as Record<string, Function>)
      ?.session;

    it("is defined", () => {
      expect(sessionCb).toBeDefined();
      expect(typeof sessionCb).toBe("function");
    });

    it("maps token.id and token.role to session.user", async () => {
      const session = {
        user: { name: "Test", email: "test@example.com" },
        expires: "2026-01-01",
      };
      const token = { id: "token-id-456", role: "SUPER_ADMIN" };

      const result = await sessionCb({ session, token });

      expect(result.user.id).toBe("token-id-456");
      expect(result.user.role).toBe("SUPER_ADMIN");
      // Preserves existing user fields
      expect(result.user.name).toBe("Test");
      expect(result.user.email).toBe("test@example.com");
      expect(result.expires).toBe("2026-01-01");
    });

    it("only sets user fields when session.user exists", async () => {
      const session = {} as { user?: Record<string, unknown> };
      const token = { id: "token-id", role: "USER" };

      const result = await sessionCb({ session, token });

      expect(result.user).toBeUndefined();
    });
  });

  describe("providers", () => {
    it("configures email provider", () => {
      const providers = capturedConfig.providers as Array<{ id: string }>;
      const email = providers?.find((p) => p.id === "email");
      expect(email).toBeDefined();
    });

    it("configures Google OAuth provider", () => {
      const providers = capturedConfig.providers as Array<{ id: string }>;
      const google = providers?.find((p) => p.id === "google");
      expect(google).toBeDefined();
    });

    it("configures GitHub OAuth provider", () => {
      const providers = capturedConfig.providers as Array<{ id: string }>;
      const github = providers?.find((p) => p.id === "github");
      expect(github).toBeDefined();
    });
  });

  describe("pages", () => {
    it("configures custom sign-in page", () => {
      const pages = capturedConfig.pages as Record<string, string>;
      expect(pages?.signIn).toBe("/login");
      expect(pages?.verifyRequest).toBe("/verify-request");
      expect(pages?.error).toBe("/login");
    });
  });
});
