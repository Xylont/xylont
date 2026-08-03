import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

// Mock auth config so the server component can call auth()
vi.mock("@/auth/config", () => ({
  auth: vi.fn().mockResolvedValue({
    user: {
      id: "user-1",
      name: "Alice Admin",
      email: "alice@xylont.com",
      role: "ADMIN",
    },
  }),
  signOut: vi.fn(),
}));

import SettingsPage from "./page";

describe("SettingsPage", () => {
  it("renders the main heading", async () => {
    render(await SettingsPage());

    expect(
      screen.getByRole("heading", { level: 2, name: "Settings" })
    ).toBeInTheDocument();
  });

  it("renders a description", async () => {
    render(await SettingsPage());

    expect(
      screen.getByText(/account settings/i)
    ).toBeInTheDocument();
  });

  it("displays the user name", async () => {
    render(await SettingsPage());

    expect(screen.getByText("Alice Admin")).toBeInTheDocument();
  });

  it("displays the user email", async () => {
    render(await SettingsPage());

    expect(screen.getByText("alice@xylont.com")).toBeInTheDocument();
  });

  it("displays the user role", async () => {
    render(await SettingsPage());

    // The role badge shows "ADMIN" — use exact text to avoid
    // matching "Alice Admin" (user name from mock)
    expect(screen.getByText("ADMIN")).toBeInTheDocument();
  });

  it("has a sign out action", async () => {
    render(await SettingsPage());

    expect(
      screen.getByRole("button", { name: /sign out/i })
    ).toBeInTheDocument();
  });

  it("uses CSS custom properties for text styling", async () => {
    render(await SettingsPage());

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.className).toContain("text-[var(--color-text-primary)]");
  });
});
