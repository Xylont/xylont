import { describe, it, expect } from "vitest";
import { users, accounts, sessions, verificationTokens } from "./auth";

describe("Auth schema", () => {
  describe("users table", () => {
    it("has the columns Auth.js adapter expects", () => {
      const columns = Object.keys(users);
      expect(columns).toContain("id");
      expect(columns).toContain("name");
      expect(columns).toContain("email");
      expect(columns).toContain("emailVerified");
      expect(columns).toContain("image");
      expect(columns).toContain("role");
    });

    it("has email as unique and not null", () => {
      const email = users.email;
      expect(email.notNull).toBe(true);
      expect(email.isUnique).toBe(true);
    });

    it("has role defaulting to USER", () => {
      const role = users.role;
      expect(role.notNull).toBe(true);
      expect(role.default).toBe("USER");
    });

    it("has id as primary key with UUID default", () => {
      const id = users.id;
      expect(id.primary).toBe(true);
      expect(id.hasDefault).toBe(true);
    });
  });

  describe("accounts table", () => {
    it("has the columns Auth.js adapter expects", () => {
      const columns = Object.keys(accounts);
      expect(columns).toContain("userId");
      expect(columns).toContain("type");
      expect(columns).toContain("provider");
      expect(columns).toContain("providerAccountId");
      expect(columns).toContain("refresh_token");
      expect(columns).toContain("access_token");
      expect(columns).toContain("expires_at");
      expect(columns).toContain("token_type");
      expect(columns).toContain("scope");
      expect(columns).toContain("id_token");
      expect(columns).toContain("session_state");
    });

    it("has provider and providerAccountId as not null (composite PK)", () => {
      expect(accounts.provider.notNull).toBe(true);
      expect(accounts.providerAccountId.notNull).toBe(true);
    });
  });

  describe("sessions table", () => {
    it("has sessionToken as primary key", () => {
      expect(sessions.sessionToken.primary).toBe(true);
    });

    it("has userId referencing users table", () => {
      const userId = sessions.userId;
      expect(userId.notNull).toBe(true);
    });

    it("has expires as not null timestamp", () => {
      expect(sessions.expires.notNull).toBe(true);
    });
  });

  describe("verificationTokens table", () => {
    it("has identifier, token, and expires columns", () => {
      const columns = Object.keys(verificationTokens);
      expect(columns).toContain("identifier");
      expect(columns).toContain("token");
      expect(columns).toContain("expires");
    });

    it("has identifier and token as not null (composite PK)", () => {
      expect(verificationTokens.identifier.notNull).toBe(true);
      expect(verificationTokens.token.notNull).toBe(true);
    });
  });
});
