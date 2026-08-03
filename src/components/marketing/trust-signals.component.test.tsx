import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TrustSignals } from "./trust-signals";

describe("TrustSignals", () => {
  it("renders a section heading", () => {
    render(<TrustSignals />);
    expect(
      screen.getByRole("heading", { level: 2 })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBeTruthy();
  });

  it("renders the Cambridge, UK credential", () => {
    render(<TrustSignals />);
    expect(screen.getByText(/Cambridge/i)).toBeInTheDocument();
    expect(screen.getByText(/United Kingdom/i)).toBeInTheDocument();
  });

  it("renders a team credential", () => {
    render(<TrustSignals />);
    expect(screen.getByText(/Built by AI Researchers/i)).toBeInTheDocument();
  });

  it("renders a security or enterprise badge", () => {
    render(<TrustSignals />);
    expect(screen.getByText(/security|enterprise/i)).toBeInTheDocument();
  });

  it("renders at least 3 partner or technology text badges", () => {
    render(<TrustSignals />);
    // Partner badges are present — at least 3 non-empty text elements in the partner row
    const section = document.querySelector("section");
    expect(section).toBeInTheDocument();
    // The partner badges should be rendered (we check for known placeholder names)
    const partnerNames = ["AWS", "OpenAI", "LangChain"];
    for (const name of partnerNames) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
  });

  it("uses CSS custom properties for text colors", () => {
    render(<TrustSignals />);
    const heading = screen.getByRole("heading", { level: 2 });
    // Heading should use a CSS variable for color
    expect(
      heading.className.includes("text-[var(--color-text-primary)]") ||
        heading.getAttribute("style")?.includes("var(--color-text-primary)")
    ).toBeTruthy();
  });

  it("has responsive layout classes", () => {
    render(<TrustSignals />);
    const section = document.querySelector("section");
    expect(section).toBeInTheDocument();
    expect(section!.className).toContain("mx-auto");
    expect(section!.className).toContain("max-w-");
    expect(section!.className).toContain("text-center");
  });
});
