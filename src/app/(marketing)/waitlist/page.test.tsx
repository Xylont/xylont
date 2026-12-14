import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import WaitlistPage from "./page";

describe("WaitlistPage", () => {
  it("renders the main heading", () => {
    render(<WaitlistPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Join the waitlist" })).toBeInTheDocument();
  });

  it("renders the WaitlistForm component", () => {
    render(<WaitlistPage />);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("describes what early access includes", () => {
    render(<WaitlistPage />);
    expect(
      screen.getByRole("heading", { level: 2, name: "What you get with early access" })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("renders a privacy note", () => {
    render(<WaitlistPage />);
    expect(screen.getByText(/privacy/i)).toBeInTheDocument();
    expect(screen.getByText(/no spam/i)).toBeInTheDocument();
  });
});
