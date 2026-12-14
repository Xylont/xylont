import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NAV_LINKS } from "@/lib/constants";
import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("renders the copyright text with current year, company and location", () => {
    render(<SiteFooter />);
    const footer = document.querySelector("footer");
    expect(footer!.textContent).toContain(new Date().getFullYear().toString());
    expect(footer!.textContent).toContain("Xylont Ltd.");
    expect(footer!.textContent).toContain("Cambridge");
  });

  it("renders the tagline", () => {
    render(<SiteFooter />);
    expect(screen.getByText("AI-powered explainable observability.")).toBeInTheDocument();
  });

  it("renders every footer link group", () => {
    render(<SiteFooter />);
    for (const group of NAV_LINKS.footer) {
      expect(screen.getByRole("navigation", { name: group.heading })).toBeInTheDocument();
      for (const link of group.links) {
        expect(screen.getByRole("link", { name: link.label })).toHaveAttribute("href", link.href);
      }
    }
  });

  it("renders the contact email", () => {
    render(<SiteFooter />);
    expect(screen.getByRole("link", { name: "info@xylont.com" })).toHaveAttribute(
      "href",
      "mailto:info@xylont.com"
    );
  });

  it("has border-t and background styling", () => {
    render(<SiteFooter />);
    const footer = document.querySelector("footer");
    expect(footer!.className).toContain("border-t");
    expect(footer!.className).toContain("bg-[var(--color-bg-secondary)]");
  });
});
