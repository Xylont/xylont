import { describe, it, expect } from "vitest";
import { waitlistEntries } from "./waitlist";

describe("Waitlist schema", () => {
  describe("waitlistEntries table", () => {
    it("has the expected columns", () => {
      const columns = Object.keys(waitlistEntries);
      expect(columns).toContain("id");
      expect(columns).toContain("email");
      expect(columns).toContain("name");
      expect(columns).toContain("company");
      expect(columns).toContain("status");
      expect(columns).toContain("createdAt");
      expect(columns).toContain("updatedAt");
    });

    it("has id as primary key", () => {
      expect(waitlistEntries.id.primary).toBe(true);
    });

    it("has email as unique and not null", () => {
      expect(waitlistEntries.email.notNull).toBe(true);
      expect(waitlistEntries.email.isUnique).toBe(true);
    });

    it("has name as not null", () => {
      expect(waitlistEntries.name.notNull).toBe(true);
    });

    it("has company as nullable", () => {
      // Column is nullable by default if notNull is not set
      expect(waitlistEntries.company.notNull).toBe(false);
    });

    it("has status defaulting to pending", () => {
      expect(waitlistEntries.status.notNull).toBe(true);
      expect(waitlistEntries.status.default).toBe("pending");
    });

    it("has createdAt defaulting to now", () => {
      expect(waitlistEntries.createdAt.notNull).toBe(true);
      expect(waitlistEntries.createdAt.hasDefault).toBe(true);
    });
  });
});
