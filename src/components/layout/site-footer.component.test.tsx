import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("renders the copyright text with current year and site name", () => {
    render(<SiteFooter />);
    const currentYear = new Date().getFullYear().toString();
    const footer = document.querySelector("footer");
    expect(footer).toBeInTheDocument();
    expect(footer!.textContent).toContain(currentYear);
    expect(footer!.textContent).toContain("Xylont");
  });

  it("renders the Cambridge, UK location", () => {
    render(<SiteFooter />);
    const footer = document.querySelector("footer");
    expect(footer!.textContent).toContain("Cambridge");
  });

  it("renders the tagline", () => {
    render(<SiteFooter />);
    expect(
      screen.getByText(/Explainable AI/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Multi-Agent Observability/i)
    ).toBeInTheDocument();
  });

  it("has border-t and background styling", () => {
    render(<SiteFooter />);
    const footer = document.querySelector("footer");
    expect(footer!.className).toContain("border-t");
    expect(footer!.className).toContain("bg-[var(--color-bg-secondary)]");
  });

  it("has muted text color", () => {
    render(<SiteFooter />);
    const footer = document.querySelector("footer");
    expect(footer).toBeInTheDocument();
    // Footer text uses muted color — the class is on the inner container
    const inner = footer!.querySelector("div");
    expect(inner).toBeInTheDocument();
    expect(inner!.className).toContain("text-[var(--color-text-muted)]");
  });

  it("has responsive flex layout", () => {
    render(<SiteFooter />);
    const footerInner = document.querySelector("footer > div");
    expect(footerInner).toBeInTheDocument();
    expect(footerInner!.className).toContain("flex-col");
    expect(footerInner!.className).toMatch(/md:flex-row/);
    expect(footerInner!.className).toMatch(/md:justify-between/);
  });
});
