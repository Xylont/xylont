import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PlatformPage from "./page";

describe("PlatformPage", () => {
  it("renders the main heading", () => {
    render(<PlatformPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: "The Platform" })
    ).toBeInTheDocument();
  });

  it("renders a platform description", () => {
    render(<PlatformPage />);
    expect(screen.getAllByText(/multi-agent/i).length).toBeGreaterThanOrEqual(1);
  });

  it("renders at least 3 capability sections", () => {
    render(<PlatformPage />);
    const subheadings = screen.getAllByRole("heading", { level: 2 });
    expect(subheadings.length).toBeGreaterThanOrEqual(3);
  });

  it("renders an Observability section", () => {
    render(<PlatformPage />);
    expect(screen.getByText(/Observability/i)).toBeInTheDocument();
  });

  it("renders an Explainability section", () => {
    render(<PlatformPage />);
    expect(
      screen.getByText(/Explainable AI Engine/i)
    ).toBeInTheDocument();
  });

  it("renders a Safety & Compliance section", () => {
    render(<PlatformPage />);
    expect(screen.getByText(/Safety|Compliance/i)).toBeInTheDocument();
  });

  it("renders a waitlist CTA at the bottom", () => {
    render(<PlatformPage />);
    const ctaLink = screen.getByRole("link", { name: /waitlist/i });
    expect(ctaLink).toBeInTheDocument();
    expect(ctaLink).toHaveAttribute("href", "/waitlist");
  });

  it("has responsive layout classes", () => {
    render(<PlatformPage />);
    // The page root div has layout classes
    const container = document.querySelector("body > div > div");
    expect(container).toBeInTheDocument();
    expect(container!.className).toContain("mx-auto");
    expect(container!.className).toContain("max-w-");
  });
});
