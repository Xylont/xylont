import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// ── Hoisted mocks ────────────────────────────────────────────────────
const { mockAuth, mockRedirect } = vi.hoisted(() => ({
  mockAuth: vi.fn(),
  mockRedirect: vi.fn(),
}));

vi.mock("@/auth/config", () => ({
  auth: mockAuth,
}));

vi.mock("next/navigation", () => ({
  redirect: mockRedirect,
}));

import AdminLayout from "./layout";

describe("AdminLayout", () => {
  it("redirects to /login when there is no session", async () => {
    mockAuth.mockResolvedValue(null);

    try {
      await AdminLayout({ children: <p>Admin content</p> });
    } catch {
      // redirect may throw
    }

    expect(mockRedirect).toHaveBeenCalledWith("/login");
  });

  it("redirects to / when user has USER role", async () => {
    mockAuth.mockResolvedValue({
      user: {
        id: "user-1",
        name: "Regular User",
        email: "user@example.com",
        role: "USER",
      },
    });

    try {
      await AdminLayout({ children: <p>Admin content</p> });
    } catch {
      // redirect may throw
    }

    expect(mockRedirect).toHaveBeenCalledWith("/");
  });

  it("renders children when user is ADMIN", async () => {
    mockAuth.mockResolvedValue({
      user: {
        id: "admin-1",
        name: "Admin",
        email: "admin@xylont.com",
        role: "ADMIN",
      },
    });

    const jsx = await AdminLayout({
      children: <p>Secret admin panel</p>,
    });

    render(jsx);

    expect(screen.getByText("Secret admin panel")).toBeInTheDocument();
  });

  it("renders children when user is SUPER_ADMIN", async () => {
    mockAuth.mockResolvedValue({
      user: {
        id: "super-1",
        name: "Super Admin",
        email: "super@xylont.com",
        role: "SUPER_ADMIN",
      },
    });

    const jsx = await AdminLayout({
      children: <p>Super secret content</p>,
    });

    render(jsx);

    expect(screen.getByText("Super secret content")).toBeInTheDocument();
  });

  it("does not redirect for admin users", async () => {
    mockRedirect.mockClear();
    mockAuth.mockResolvedValue({
      user: {
        id: "admin-1",
        name: "Admin",
        email: "admin@xylont.com",
        role: "ADMIN",
      },
    });

    await AdminLayout({ children: <p>Content</p> });

    expect(mockRedirect).not.toHaveBeenCalled();
  });
});
