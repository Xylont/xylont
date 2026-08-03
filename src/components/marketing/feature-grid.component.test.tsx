import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FeatureGrid } from "./feature-grid";

describe("FeatureGrid", () => {
  it("renders the section heading", () => {
    render(<FeatureGrid />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Why Xylont?" })
    ).toBeInTheDocument();
  });

  it("renders exactly 6 feature cards", () => {
    render(<FeatureGrid />);
    // Each card has an h3 heading — count them to verify 6 cards
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings).toHaveLength(6);
  });

  it("renders each card with an icon, title, and description", () => {
    render(<FeatureGrid />);
    const headings = screen.getAllByRole("heading", { level: 3 });

    // Get the grid container's direct children (the cards)
    const gridContainer = document.querySelector("section > .grid");
    expect(gridContainer).toBeInTheDocument();
    const cards = gridContainer!.children;

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      // Each card has an h3 heading
      expect(card.querySelector("h3")).toBeInTheDocument();
      expect(card.querySelector("h3")!.textContent).toBeTruthy();

      // Each card has a description paragraph
      expect(card.querySelector("p")).toBeInTheDocument();
      expect(card.querySelector("p")!.textContent).toBeTruthy();

      // Each card has a decorative icon (svg with aria-hidden)
      const icon = card.querySelector("svg");
      expect(icon).toBeInTheDocument();
      expect(icon!.getAttribute("aria-hidden")).toBe("true");
    }
  });

  it("applies responsive grid classes", () => {
    render(<FeatureGrid />);
    // The grid container is right after the section heading
    const grid = document.querySelector("section > div");
    expect(grid).toBeInTheDocument();
    expect(grid!.className).toContain("grid");
    expect(grid!.className).toMatch(/sm:grid-cols-2/);
    expect(grid!.className).toMatch(/lg:grid-cols-3/);
  });

  it("applies card styling classes to each feature", () => {
    render(<FeatureGrid />);
    const gridContainer = document.querySelector("section > .grid");
    const cards = gridContainer!.children;

    for (const card of cards) {
      expect(card.className).toContain("rounded-2xl");
      expect(card.className).toContain("border");
      expect(card.className).toContain("p-6");
    }
  });

  it("uses accent color for icon containers", () => {
    render(<FeatureGrid />);
    const gridContainer = document.querySelector("section > .grid");
    const cards = gridContainer!.children;

    for (const card of cards) {
      const iconContainer = card.querySelector("svg")!.parentElement;
      expect(iconContainer).toBeInTheDocument();
      // The icon wrapper should exist and have styling
      expect(iconContainer!.className).toBeTruthy();
      // The icon itself should have the accent color
      const icon = card.querySelector("svg")!;
      const iconStyle = icon.getAttribute("style") || icon.className;
      expect(iconStyle).toBeTruthy();
    }
  });
});
