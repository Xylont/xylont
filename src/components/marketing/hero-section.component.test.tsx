import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "./hero-section";

describe("HeroSection", () => {
  it("renders the site tagline as an h1 heading", () => {
    render(<HeroSection />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading.textContent).toContain("Explainable AI");
  });

  it("renders the site description", () => {
    render(<HeroSection />);
    expect(screen.getByText(/category-defining/i)).toBeInTheDocument();
  });

  it("renders a Join the Waitlist CTA linking to /waitlist", () => {
    render(<HeroSection />);
    const cta = screen.getByRole("link", { name: "Join the Waitlist" });
    expect(cta).toBeInTheDocument();
    expect(cta).toHaveAttribute("href", "/waitlist");
  });

  it("renders a Learn More CTA linking to /platform", () => {
    render(<HeroSection />);
    const cta = screen.getByRole("link", { name: "Learn More" });
    expect(cta).toBeInTheDocument();
    expect(cta).toHaveAttribute("href", "/platform");
  });

  it("has responsive heading text classes", () => {
    render(<HeroSection />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.className).toContain("text-5xl");
    expect(heading.className).toMatch(/sm:text-6xl/);
  });

  it("uses muted text color for the description", () => {
    render(<HeroSection />);
    const description = document.querySelector("section > p");
    expect(description).toBeInTheDocument();
    expect(description!.className).toContain("text-[var(--color-text-muted)]");
  });

  it("has centered text layout", () => {
    render(<HeroSection />);
    const section = document.querySelector("section");
    expect(section).toBeInTheDocument();
    expect(section!.className).toContain("text-center");
    expect(section!.className).toContain("items-center");
  });

  it("has responsive CTA button layout", () => {
    render(<HeroSection />);
    const ctaContainer = document.querySelector("section > div:last-child");
    expect(ctaContainer).toBeInTheDocument();
    expect(ctaContainer!.className).toContain("flex-col");
    expect(ctaContainer!.className).toMatch(/sm:flex-row/);
  });
});
