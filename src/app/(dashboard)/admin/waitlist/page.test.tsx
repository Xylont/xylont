import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

// ── Mock DB — all in hoisted for vi.mock factories ──────────────────
const { mockDbOrderBy, mockDbFrom, mockDbSelect } = vi.hoisted(() => ({
  mockDbOrderBy: vi.fn(),
  mockDbFrom: vi.fn(),
  mockDbSelect: vi.fn(),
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

// Wire up the chain: db.select() → { from } → { orderBy }
mockDbSelect.mockReturnValue({
  from: mockDbFrom,
});
mockDbFrom.mockReturnValue({
  orderBy: mockDbOrderBy,
});

import AdminWaitlistPage from "./page";

const sampleEntries = [
  {
    id: "1",
    email: "alice@example.com",
    name: "Alice",
    company: "Acme Corp",
    status: "pending",
    createdAt: new Date("2026-03-01"),
    updatedAt: new Date("2026-03-01"),
  },
  {
    id: "2",
    email: "bob@example.com",
    name: "Bob",
    company: null,
    status: "approved",
    createdAt: new Date("2026-02-15"),
    updatedAt: new Date("2026-02-16"),
  },
  {
    id: "3",
    email: "carol@example.com",
    name: "Carol",
    company: "XYZ Ltd",
    status: "invited",
    createdAt: new Date("2026-01-10"),
    updatedAt: new Date("2026-01-10"),
  },
];

describe("AdminWaitlistPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDbOrderBy.mockResolvedValue(sampleEntries);
  });

  it("renders the main heading", async () => {
    render(await AdminWaitlistPage());

    expect(
      screen.getByRole("heading", { level: 2, name: "Waitlist Management" })
    ).toBeInTheDocument();
  });

  it("renders a description", async () => {
    render(await AdminWaitlistPage());

    expect(
      screen.getByText(/view, filter, and export/i)
    ).toBeInTheDocument();
  });

  it("displays waitlist entries in a table", async () => {
    render(await AdminWaitlistPage());

    expect(screen.getByText("alice@example.com")).toBeInTheDocument();
    expect(screen.getByText("bob@example.com")).toBeInTheDocument();
    expect(screen.getByText("carol@example.com")).toBeInTheDocument();
  });

  it("displays entry names", async () => {
    render(await AdminWaitlistPage());

    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
    expect(screen.getByText("Carol")).toBeInTheDocument();
  });

  it("displays company names or dash for null", async () => {
    render(await AdminWaitlistPage());

    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    // Bob has null company — should show a placeholder
    expect(screen.getByText("—")).toBeInTheDocument();
    expect(screen.getByText("XYZ Ltd")).toBeInTheDocument();
  });

  it("renders status badges for each entry", async () => {
    render(await AdminWaitlistPage());

    // All three statuses should appear
    expect(screen.getByText("pending")).toBeInTheDocument();
    expect(screen.getByText("approved")).toBeInTheDocument();
    expect(screen.getByText("invited")).toBeInTheDocument();
  });

  it("shows an empty state when there are no entries", async () => {
    mockDbOrderBy.mockResolvedValue([]);

    render(await AdminWaitlistPage());

    expect(screen.getByText(/no waitlist entries/i)).toBeInTheDocument();
  });

  it("has table column headers", async () => {
    render(await AdminWaitlistPage());

    expect(screen.getByText(/email/i)).toBeInTheDocument();
    expect(screen.getByText(/name/i)).toBeInTheDocument();
    expect(screen.getByText(/company/i)).toBeInTheDocument();
    expect(screen.getByText(/status/i)).toBeInTheDocument();
  });
});
