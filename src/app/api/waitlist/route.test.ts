import { describe, it, expect, vi, beforeEach } from "vitest";

// Use vi.hoisted so the mock factory can access these before hoisting
const { mockReturning } = vi.hoisted(() => ({ mockReturning: vi.fn() }));

vi.mock("@/lib/db", () => ({
  db: {
    insert: vi.fn().mockReturnValue({
      values: vi.fn().mockReturnValue({
        returning: mockReturning,
      }),
    }),
  },
}));

import { POST } from "./route";

function buildRequest(body: Record<string, unknown>) {
  return new Request("http://localhost:3000/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/waitlist", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockReturning.mockResolvedValue([
      {
        id: "mock-id",
        email: "test@example.com",
        name: "Test User",
        company: null,
        status: "pending",
      },
    ]);
  });

  it("returns 400 if email is missing", async () => {
    const res = await POST(buildRequest({ name: "No Email" }));
    expect(res.status).toBe(400);
  });

  it("returns 400 if email is invalid", async () => {
    const res = await POST(buildRequest({ email: "not-an-email", name: "Test" }));
    expect(res.status).toBe(400);
  });

  it("returns 400 if name is missing", async () => {
    const res = await POST(buildRequest({ email: "test@example.com" }));
    expect(res.status).toBe(400);
  });

  it("returns 400 if name is empty string", async () => {
    const res = await POST(buildRequest({ email: "test@example.com", name: "   " }));
    expect(res.status).toBe(400);
  });

  it("returns 400 if body is empty", async () => {
    const res = await POST(
      new Request("http://localhost:3000/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      })
    );
    expect(res.status).toBe(400);
  });

  it("returns 201 with valid email and name", async () => {
    const res = await POST(
      buildRequest({ email: "Test@Example.com", name: "  Test User  " })
    );
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.message).toBeDefined();
    // Email should be normalized
    expect(json.email).toBe("test@example.com");
  });

  it("returns 409 on duplicate email", async () => {
    const duplicateError = new Error("duplicate key value violates unique constraint") as Error & { code: string };
    duplicateError.code = "23505";
    mockReturning.mockRejectedValueOnce(duplicateError);

    const res = await POST(
      buildRequest({ email: "exists@example.com", name: "Test User" })
    );
    expect(res.status).toBe(409);
  });

  it("returns 500 on unexpected errors", async () => {
    mockReturning.mockRejectedValueOnce(new Error("Database connection lost"));

    const res = await POST(
      buildRequest({ email: "test@example.com", name: "Test User" })
    );
    expect(res.status).toBe(500);
  });
});
