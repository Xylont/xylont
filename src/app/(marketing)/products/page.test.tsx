import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { PRODUCTS, ROADMAP } from "@/content/products";
import ProductsPage from "./page";

describe("ProductsPage", () => {
  it("renders the main heading", () => {
    render(<ProductsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Products" })).toBeInTheDocument();
  });

  it("renders every product with an anchor, its status and its action", () => {
    render(<ProductsPage />);
    for (const product of PRODUCTS) {
      const section = document.getElementById(product.id);
      expect(section).not.toBeNull();
      const scope = within(section as HTMLElement);
      expect(scope.getByRole("heading", { level: 2, name: product.name })).toBeInTheDocument();
      expect(scope.getByText(product.status)).toBeInTheDocument();
      expect(scope.getByRole("link", { name: product.action.label })).toHaveAttribute(
        "href",
        product.action.href
      );
    }
  });

  it("is honest about maturity: one product in development, one planned, one available", () => {
    expect(PRODUCTS.map((product) => product.status)).toEqual([
      "In development",
      "Planned",
      "Available",
    ]);
  });

  it("renders the roadmap in order", () => {
    render(<ProductsPage />);
    const roadmap = document.getElementById("roadmap") as HTMLElement;
    const stages = within(roadmap)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);
    expect(stages).toEqual(ROADMAP.map((phase) => phase.title));
  });
});
