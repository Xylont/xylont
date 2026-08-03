import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutPage from "./page";

describe("AboutPage", () => {
  it("renders the main heading", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "About Xylont" })
    ).toBeInTheDocument();
  });

  it("renders an Our Mission section with a subheading", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Our Mission" })
    ).toBeInTheDocument();
  });

  it("renders an Our Story section with a subheading", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Our Story" })
    ).toBeInTheDocument();
  });

  it("renders a Team section with a subheading", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("heading", { level: 2, name: "The Team" })
    ).toBeInTheDocument();
  });

  it("mentions Cambridge, UK in the story", () => {
    render(<AboutPage />);
    const cambridgeMentions = screen.getAllByText(/Cambridge/i);
    expect(cambridgeMentions.length).toBeGreaterThanOrEqual(1);
  });

  it("uses CSS custom properties for text", () => {
    render(<AboutPage />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.className).toContain("text-[var(--color-text-primary)]");
  });

  it("has appropriate layout classes", () => {
    render(<AboutPage />);
    // The page root div has layout classes
    const container = document.querySelector("body > div > div");
    expect(container).toBeInTheDocument();
    expect(container!.className).toContain("mx-auto");
    expect(container!.className).toContain("max-w-");
  });
});
