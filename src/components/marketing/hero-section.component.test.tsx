import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "./hero-section";

describe("HeroSection", () => {
  it("renders the headline as the only h1", () => {
    render(<HeroSection />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Observability that explains itself."
    );
  });

  it("explains what the product does", () => {
    render(<HeroSection />);
    expect(screen.getByText(/AI-powered observability systems/i)).toBeInTheDocument();
    expect(screen.getByText(/first product, a visual engineering environment/i)).toBeInTheDocument();
  });

  it("renders both calls to action", () => {
    render(<HeroSection />);
    expect(screen.getByRole("link", { name: "Join the waitlist" })).toHaveAttribute("href", "/waitlist");
    expect(screen.getByRole("link", { name: "See the first product" })).toHaveAttribute("href", "/products");
  });

  it("is honest about stage", () => {
    render(<HeroSection />);
    expect(screen.getByText(/The first product is at MVP stage/)).toBeInTheDocument();
  });

  it("includes the interactive level explorer", () => {
    render(<HeroSection />);
    expect(screen.getByRole("group", { name: "Level of abstraction" })).toBeInTheDocument();
  });
});
