import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ContactPage from "./page";

describe("ContactPage", () => {
  it("renders the main heading", () => {
    render(<ContactPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Contact Us" })
    ).toBeInTheDocument();
  });

  it("renders the ContactForm", () => {
    render(<ContactPage />);
    // ContactForm has fields with these labels
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("renders company info with Cambridge, UK location", () => {
    render(<ContactPage />);
    expect(screen.getAllByText(/Cambridge/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/United Kingdom/i)).toBeInTheDocument();
  });

  it("renders a contact email", () => {
    render(<ContactPage />);
    expect(screen.getByText(/hello@xylont\.com/i)).toBeInTheDocument();
  });

  it("has a responsive two-column layout", () => {
    render(<ContactPage />);
    const grid = document.querySelector(".grid");
    expect(grid).toBeInTheDocument();
    expect(grid!.className).toMatch(/md:grid-cols-2/);
  });

  it("uses CSS custom properties for text", () => {
    render(<ContactPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.className).toContain("text-[var(--color-text-primary)]");
  });
});
