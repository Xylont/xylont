import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders the HeroSection with the tagline", () => {
    render(<HomePage />);
    expect(screen.getAllByText(/Explainable AI/i).length).toBeGreaterThanOrEqual(1);
  });

  it("renders the FeatureGrid section", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Why Xylont?" })
    ).toBeInTheDocument();
  });

  it("renders the TrustSignals section", () => {
    render(<HomePage />);
    expect(screen.getByText(/Trusted by AI Teams/i)).toBeInTheDocument();
  });

  it("renders a Waitlist CTA section with heading", () => {
    render(<HomePage />);
    expect(screen.getByText(/Ready to Transform/i)).toBeInTheDocument();
  });

  it("renders a CTA button linking to /waitlist", () => {
    render(<HomePage />);
    const ctaLinks = screen.getAllByRole("link", { name: /waitlist/i });
    expect(ctaLinks.length).toBeGreaterThanOrEqual(2); // Hero + WaitlistCTA
    // The WaitlistCTA link should point to /waitlist
    const waitlistCta = ctaLinks.find(
      (link) => link.getAttribute("href") === "/waitlist"
    );
    expect(waitlistCta).toBeInTheDocument();
  });

  it("renders a Learn More button linking to /platform", () => {
    render(<HomePage />);
    const learnMore = screen.getByRole("link", { name: "Learn More" });
    expect(learnMore).toHaveAttribute("href", "/platform");
  });
});
