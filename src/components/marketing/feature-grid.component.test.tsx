import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FeatureGrid } from "./feature-grid";

describe("FeatureGrid", () => {
  it("renders the section heading", () => {
    render(<FeatureGrid />);
    expect(
      screen.getByRole("heading", { level: 2, name: "The first product: a visual software engineering environment" })
    ).toBeInTheDocument();
  });

  it("renders exactly 6 capabilities, each with a title, description and icon", () => {
    render(<FeatureGrid />);
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings).toHaveLength(6);
    expect(document.querySelectorAll("svg[aria-hidden='true']")).toHaveLength(6);
    for (const heading of headings) {
      expect(heading.nextElementSibling?.textContent?.length).toBeGreaterThan(40);
    }
  });

  it("names the core capabilities", () => {
    render(<FeatureGrid />);
    for (const name of ["Navigate by level", "Review everything as a diff", "See where each fact comes from"]) {
      expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
    }
  });

  it("follows the responsive grid convention", () => {
    render(<FeatureGrid />);
    const grid = document.querySelector(".grid");
    expect(grid!.className).toMatch(/md:grid-cols-2/);
    expect(grid!.className).toMatch(/xl:grid-cols-3/);
  });
});
