import { describe, it, expect, vi, beforeEach } from "vitest";

// ── Hoisted mocks — accessible from vi.mock factories ────────────────
const { mockAuth, mockDbSelect, mockDbFrom, mockDbOrderBy } = vi.hoisted(
  () => ({
    mockAuth: vi.fn(),
    mockDbSelect: vi.fn(),
    mockDbFrom: vi.fn(),
    mockDbOrderBy: vi.fn(),
  })
);

vi.mock("@/auth/config", () => ({
  auth: mockAuth,
}));

vi.mock("@/lib/db", () => ({
  db: {
    select: mockDbSelect,
  },
}));

vi.mock("@/db/schema/waitlist", () => ({
  waitlistEntries: { name: "waitlist_entry" },
}));

vi.mock("drizzle-orm", () => ({
  desc: vi.fn((col: unknown) => ({ column: col, direction: "desc" })),
}));

import { GET } from "./route";

const sampleEntries = [
  {
    id: "entry-1",
    email: "alice@example.com",
    name: "Alice",
    company: "Acme Corp",
    status: "pending",
    createdAt: new Date("2026-01-15"),
    updatedAt: new Date("2026-01-15"),
  },
  {
    id: "entry-2",
    email: "bob@example.com",
    name: "Bob",
    company: null,
    status: "approved",
    createdAt: new Date("2026-02-20"),
    updatedAt: new Date("2026-02-21"),
  },
];

function mockAuthSession(role: string | null) {
  if (role === null) {
    mockAuth.mockResolvedValue(null);
  } else {
    mockAuth.mockResolvedValue({
      user: { id: "user-1", role, email: "admin@example.com" },
    });
  }
}

function mockDbReturns(entries: typeof sampleEntries) {
  const chain = {
    from: mockDbFrom,
  };
  mockDbFrom.mockReturnValue({
    orderBy: mockDbOrderBy,
  });
  mockDbOrderBy.mockResolvedValue(entries);
  mockDbSelect.mockReturnValue(chain);
}

describe("GET /api/admin/waitlist", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Default: ADMIN session, DB returns sample entries
    mockAuthSession("ADMIN");
    mockDbReturns(sampleEntries);
  });

  describe("authorization", () => {
    it("returns 401 when there is no session", async () => {
      mockAuthSession(null);

      const res = await GET();
      expect(res.status).toBe(401);
      const json = await res.json();
      expect(json.error).toBe("Unauthorized");
    });

    it("returns 401 when user has USER role", async () => {
      mockAuthSession("USER");

      const res = await GET();
      expect(res.status).toBe(401);
      const json = await res.json();
      expect(json.error).toBe("Unauthorized");
    });

    it("returns 200 when user has ADMIN role", async () => {
      mockAuthSession("ADMIN");

      const res = await GET();
      expect(res.status).toBe(200);
    });

    it("returns 200 when user has SUPER_ADMIN role", async () => {
      mockAuthSession("SUPER_ADMIN");

      const res = await GET();
      expect(res.status).toBe(200);
    });
  });

  describe("data retrieval", () => {
    it("returns entries from the database", async () => {
      mockAuthSession("ADMIN");
      mockDbReturns(sampleEntries);

      const res = await GET();
      const json = await res.json();

      expect(json.entries).toBeDefined();
      expect(Array.isArray(json.entries)).toBe(true);
      expect(json.entries).toHaveLength(2);
    });

    it("returns entries with expected shape", async () => {
      mockAuthSession("ADMIN");
      mockDbReturns([sampleEntries[0]]);

      const res = await GET();
      const json = await res.json();

      const entry = json.entries[0];
      expect(entry.id).toBe("entry-1");
      expect(entry.email).toBe("alice@example.com");
      expect(entry.name).toBe("Alice");
      expect(entry.company).toBe("Acme Corp");
      expect(entry.status).toBe("pending");
    });

    it("includes entries with null company", async () => {
      mockAuthSession("ADMIN");
      mockDbReturns([sampleEntries[1]]);

      const res = await GET();
      const json = await res.json();

      expect(json.entries[0].company).toBeNull();
    });

    it("does not query the database for unauthorized users", async () => {
      mockAuthSession(null);

      await GET();

      // DB should never be touched when unauthorized
      expect(mockDbSelect).not.toHaveBeenCalled();
    });
  });
});
