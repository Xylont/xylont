import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("renders the site name as a link to home", () => {
    render(<SiteHeader />);
    const homeLink = screen.getByRole("link", { name: "Xylont" });
    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveAttribute("href", "/");
  });

  it("renders all marketing navigation links", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation");
    expect(nav).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Platform" })).toHaveAttribute(
      "href",
      "/platform"
    );
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about"
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact"
    );
  });

  it("hides navigation on mobile", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation");
    expect(nav.className).toContain("hidden");
    expect(nav.className).toMatch(/md:flex/);
  });

  it("renders a Sign In link pointing to /login", () => {
    render(<SiteHeader />);
    const signInLink = screen.getByRole("link", { name: "Sign In" });
    expect(signInLink).toBeInTheDocument();
    expect(signInLink).toHaveAttribute("href", "/login");
  });

  it("renders a Join Waitlist link pointing to /waitlist", () => {
    render(<SiteHeader />);
    const ctaLink = screen.getByRole("link", { name: "Join Waitlist" });
    expect(ctaLink).toBeInTheDocument();
    expect(ctaLink).toHaveAttribute("href", "/waitlist");
  });

  it("has sticky positioning classes on the header", () => {
    render(<SiteHeader />);
    const header = document.querySelector("header");
    expect(header).toBeInTheDocument();
    expect(header!.className).toContain("sticky");
    expect(header!.className).toContain("top-0");
    expect(header!.className).toContain("z-50");
  });

  it("has border and backdrop blur on the header", () => {
    render(<SiteHeader />);
    const header = document.querySelector("header");
    expect(header!.className).toContain("border-b");
    expect(header!.className).toContain("backdrop-blur");
  });
});
