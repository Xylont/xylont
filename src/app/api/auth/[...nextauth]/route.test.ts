import { describe, it, expect, vi } from "vitest";

// Mock auth config to avoid next-auth → next/server import chain (unavailable in jsdom)
vi.mock("@/auth/config", () => ({
  handlers: {
    GET: vi.fn(),
    POST: vi.fn(),
  },
}));

import { GET, POST } from "./route";

describe("Auth API route — [...nextauth]", () => {
  describe("GET handler", () => {
    it("is exported and is a function", () => {
      expect(GET).toBeDefined();
      expect(typeof GET).toBe("function");
    });
  });

  describe("POST handler", () => {
    it("is exported and is a function", () => {
      expect(POST).toBeDefined();
      expect(typeof POST).toBe("function");
    });
  });
});
