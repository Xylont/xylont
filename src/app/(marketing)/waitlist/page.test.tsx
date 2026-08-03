import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import WaitlistPage from "./page";

describe("WaitlistPage", () => {
  it("renders the main heading", () => {
    render(<WaitlistPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Join the Waitlist" })
    ).toBeInTheDocument();
  });

  it("renders the WaitlistForm component", () => {
    render(<WaitlistPage />);
    // WaitlistForm has these labeled fields
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("renders benefits text about early access", () => {
    render(<WaitlistPage />);
    expect(screen.getAllByText(/early access/i).length).toBeGreaterThanOrEqual(1);
  });

  it("renders a privacy note", () => {
    render(<WaitlistPage />);
    expect(screen.getByText(/privacy/i)).toBeInTheDocument();
    expect(screen.getByText(/no spam/i)).toBeInTheDocument();
  });

  it("has a centered narrow layout", () => {
    render(<WaitlistPage />);
    const container = document.querySelector("body > div > div");
    expect(container).toBeInTheDocument();
    expect(container!.className).toContain("mx-auto");
    expect(container!.className).toContain("max-w-");
  });

  it("uses CSS custom properties for text colors", () => {
    render(<WaitlistPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.className).toContain("text-[var(--color-text-primary)]");
  });
});
