import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AdminUsersPage from "./page";

describe("AdminUsersPage", () => {
  it("renders the main heading", () => {
    render(<AdminUsersPage />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Users" })
    ).toBeInTheDocument();
  });

  it("shows a coming soon placeholder", () => {
    render(<AdminUsersPage />);

    expect(screen.getByText(/coming soon/i)).toBeInTheDocument();
  });

  it("describes what the page will offer", () => {
    render(<AdminUsersPage />);

    // Both the subtitle and the card body mention "user management"
    const matches = screen.getAllByText(/user management/i);
    expect(matches.length).toBeGreaterThanOrEqual(2);
  });

  it("uses CSS custom properties for text styling", () => {
    render(<AdminUsersPage />);

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.className).toContain("text-[var(--color-text-primary)]");
  });
});
