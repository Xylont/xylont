import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// ── Hoisted mocks ────────────────────────────────────────────────────
const { mockAuth, mockRedirect } = vi.hoisted(() => ({
  mockAuth: vi.fn(),
  mockRedirect: vi.fn(),
}));

vi.mock("@/auth/config", () => ({
  auth: mockAuth,
  signOut: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  redirect: mockRedirect,
  usePathname: vi.fn(() => "/admin"),
}));

import DashboardLayout from "./layout";

describe("DashboardLayout", () => {
  it("redirects to /login when there is no session", async () => {
    mockAuth.mockResolvedValue(null);

    try {
      await DashboardLayout({ children: <p>Protected content</p> });
    } catch {
      // redirect() may throw in Next.js — we verify it was called
    }

    expect(mockRedirect).toHaveBeenCalledWith("/login");
  });

  it("redirects to /login when session has no user", async () => {
    mockAuth.mockResolvedValue({ user: null });

    try {
      await DashboardLayout({ children: <p>Protected content</p> });
    } catch {
      // redirect may throw
    }

    expect(mockRedirect).toHaveBeenCalledWith("/login");
  });

  it("renders children when user is authenticated", async () => {
    mockAuth.mockResolvedValue({
      user: {
        id: "user-1",
        name: "Alice Admin",
        email: "alice@xylont.com",
        role: "ADMIN",
      },
    });

    const jsx = await DashboardLayout({
      children: <p>Dashboard content here</p>,
    });

    render(jsx);

    expect(screen.getByText("Dashboard content here")).toBeInTheDocument();
  });

  it("renders the sidebar when authenticated", async () => {
    mockAuth.mockResolvedValue({
      user: {
        id: "user-1",
        name: "Test",
        email: "test@example.com",
        role: "USER",
      },
    });

    const jsx = await DashboardLayout({
      children: <p>Content</p>,
    });

    render(jsx);

    // Sidebar should show the site name
    expect(screen.getByText("Xylont")).toBeInTheDocument();
  });

  it("renders the topbar when authenticated", async () => {
    mockAuth.mockResolvedValue({
      user: {
        id: "user-1",
        name: "Bob",
        email: "bob@example.com",
        role: "USER",
      },
    });

    const jsx = await DashboardLayout({
      children: <p>Content</p>,
    });

    render(jsx);

    // Topbar should show the user name
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });

  it("does not redirect when session exists", async () => {
    mockRedirect.mockClear();
    mockAuth.mockResolvedValue({
      user: {
        id: "user-1",
        name: "Test",
        email: "test@example.com",
        role: "ADMIN",
      },
    });

    await DashboardLayout({ children: <p>Content</p> });

    expect(mockRedirect).not.toHaveBeenCalled();
  });
});
