import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NAV_LINKS } from "@/lib/constants";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("renders the site name as a link to home", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "Xylont" })).toHaveAttribute("href", "/");
  });

  it("renders all marketing navigation links", () => {
    render(<SiteHeader />);
    expect(NAV_LINKS.marketing.map((link) => link.label)).toEqual([
      "Products",
      "How it works",
      "Blog",
      "Partners",
      "About",
    ]);
    for (const link of NAV_LINKS.marketing) {
      expect(screen.getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
    }
  });

  it("hides the main navigation on mobile and offers a menu button instead", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav.className).toContain("hidden");
    expect(nav.className).toMatch(/md:flex/);
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
  });

  it("does not link to a sign-in page that does not exist", () => {
    render(<SiteHeader />);
    expect(screen.queryByRole("link", { name: /sign in/i })).not.toBeInTheDocument();
  });

  it("renders contact and waitlist links", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: "Join waitlist" })).toHaveAttribute("href", "/waitlist");
  });

  it("is sticky with a border and backdrop blur", () => {
    render(<SiteHeader />);
    const header = document.querySelector("header");
    expect(header!.className).toContain("sticky");
    expect(header!.className).toContain("top-0");
    expect(header!.className).toContain("z-50");
    expect(header!.className).toContain("border-b");
    expect(header!.className).toContain("backdrop-blur");
  });
});
