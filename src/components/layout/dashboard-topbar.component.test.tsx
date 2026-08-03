import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// Mock auth config to avoid next-auth → next/server import chain
vi.mock("@/auth/config", () => ({
  signOut: vi.fn(),
}));

import { DashboardTopbar } from "./dashboard-topbar";

describe("DashboardTopbar", () => {
  const defaultUser = {
    name: "Alice Admin",
    role: "ADMIN",
  };

  it("displays the user name", () => {
    render(<DashboardTopbar user={defaultUser} />);

    expect(screen.getByText("Alice Admin")).toBeInTheDocument();
  });

  it('falls back to "User" when name is null', () => {
    render(<DashboardTopbar user={{ name: null, role: "USER" }} />);

    expect(screen.getByText("User")).toBeInTheDocument();
  });

  it('falls back to "User" when name is undefined', () => {
    render(<DashboardTopbar user={{ role: "USER" }} />);

    expect(screen.getByText("User")).toBeInTheDocument();
  });

  it("displays the user role", () => {
    render(<DashboardTopbar user={defaultUser} />);

    expect(screen.getByText("(ADMIN)")).toBeInTheDocument();
  });

  it("displays USER role correctly", () => {
    render(<DashboardTopbar user={{ name: "Bob", role: "USER" }} />);

    expect(screen.getByText("(USER)")).toBeInTheDocument();
  });

  it("renders a sign out button", () => {
    render(<DashboardTopbar user={defaultUser} />);

    const signOutButton = screen.getByRole("button", { name: "Sign Out" });
    expect(signOutButton).toBeInTheDocument();
    expect(signOutButton).toHaveAttribute("type", "submit");
  });

  it("renders sign out inside a form element", () => {
    render(<DashboardTopbar user={defaultUser} />);

    const form = document.querySelector("form");
    expect(form).toBeInTheDocument();
    const button = form!.querySelector("button");
    expect(button).toBeInTheDocument();
    expect(button!.textContent).toBe("Sign Out");
  });

  it("renders as a header element", () => {
    render(<DashboardTopbar user={defaultUser} />);

    const header = document.querySelector("header");
    expect(header).toBeInTheDocument();
  });

  it("uses CSS custom properties for styling", () => {
    render(<DashboardTopbar user={defaultUser} />);

    const header = document.querySelector("header")!;
    expect(header.className).toContain("border-[var(--color-border)]");
    expect(header.className).toContain("bg-[var(--color-card-bg)]");
  });
});
