import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AdminDashboardPage from "./page";

describe("AdminDashboardPage", () => {
  it("renders the main heading", () => {
    render(<AdminDashboardPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Admin Dashboard" })
    ).toBeInTheDocument();
  });

  it("renders a welcome description", () => {
    render(<AdminDashboardPage />);

    expect(
      screen.getByText(/administration panel/i)
    ).toBeInTheDocument();
  });

  it("renders a quick-link card for Waitlist Management", () => {
    render(<AdminDashboardPage />);

    expect(
      screen.getByRole("heading", { name: "Waitlist" })
    ).toBeInTheDocument();
  });

  it("renders a quick-link card for User Management", () => {
    render(<AdminDashboardPage />);

    expect(
      screen.getByRole("heading", { name: "Users" })
    ).toBeInTheDocument();
  });

  it("has a link to the waitlist management page", () => {
    render(<AdminDashboardPage />);

    const waitlistLink = screen.getByRole("link", { name: /waitlist/i });
    expect(waitlistLink).toHaveAttribute("href", "/admin/waitlist");
  });

  it("has a link to the users page", () => {
    render(<AdminDashboardPage />);

    const usersLink = screen.getByRole("link", { name: /users/i });
    expect(usersLink).toHaveAttribute("href", "/admin/users");
  });

  it("uses CSS custom properties for text styling", () => {
    render(<AdminDashboardPage />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.className).toContain("text-[var(--color-text-primary)]");
  });
});
